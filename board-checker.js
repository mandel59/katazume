"use strict";

// Browser boundary for the pinned Lean compiler. Constructors with fields use
// [tag, ...fields]. Indexed Ty and Term constructors also carry their binder depth.
(function (host) {
  const syntax = new Map([
    ["lambda", [1, 1]], ["apply", [2, 2]], ["pair", [3, 2]], ["fst", [4, 1]],
    ["snd", [5, 1]], ["pack", [6, 1]], ["unpack", [7, 2]],
    ["inl", [9, 1]], ["inr", [10, 1]], ["cases", [11, 3]], ["unit", [12, 0]], ["absurd", [13, 1]],
    ["poly", [14, 1]], ["inst", [15, 1]]
  ]);
  const issueNames = ["unbound", "needType", "expectedFunction", "expectedPair", "expectedPackage",
    "atInput", "inUnpackHandler", "mismatch", "expectedSum", "branchResults", "expectedForall", "noInstance", "noFunctionInstance"];
  const outside = Symbol("outside the Lean fragment");
  const invalid = Symbol("invalid board");
  const limit = Symbol("traversal limit");


  function rewriteOccurrence(n) {
    if (n.occurrence == null) return 0; // Lean uses zero for every occurrence.
    if (!Number.isSafeInteger(n.occurrence) || n.occurrence < 1) throw invalid;
    return n.occurrence;
  }

  const unitAtom = [0, "type:⊤"];

  // Declarations and candidate annotations share the same de Bruijn encoding.
  function curriculumTypes(assumptions, tick, allowUnknown) {
    const sym = name => [0, name], bound = i => [1, i], app = (f,x) => [2, f, x], abs = x => [3, x];
    const bin = (name,a,b) => app(app(sym(name),a),b);


    function expr(t, scope, quoteDepth=0) {
      tick();
      if (typeof t === "string") return sym("type:" + t);
      if (!t) throw invalid;
      const recur = child => expr(child, scope, quoteDepth);
      if (t.tag === "var") {
        if (t.link) return recur(t.link);
        if (allowUnknown) return unitAtom;
        throw outside;
      }
      if (t.tag === "arr") return bin("pi", recur(t.a), abs(expr(t.b, [null, ...scope], quoteDepth)));
      if (t.tag === "prod" || t.tag === "sum") return bin(t.tag, recur(t.a), recur(t.b));
      if (["pi", "sigma", "exists", "forall"].includes(t.tag)) {
        const family = abs(expr(t.body, [t.param, ...scope], quoteDepth));
        return t.domain ? bin(t.tag, recur(t.domain), family) : app(sym(t.tag), family);
      }
      if (t.tag === "indexed") {
        if (t.name === "λ") {
          const param = {tag:"object",id:"index/" + quoteDepth};
          return abs(expr(t.args[0], [param, ...scope], quoteDepth+1));
        }
        const op = t.name === "S" ? "succ" : t.name === "add" ? "add" : "predicate:" + t.name;
        const head = t.name === "=" ? app(sym("eq"), recur(t.domain)) : sym(op);
        return t.args.reduce((f, x) => app(f, recur(x)), head);
      }
      if (t.tag === "object" && t.id === "nat/zero") return sym("zero");
      if (t.tag === "object" && String(t.id).startsWith("given/")) {
        const index = assumptions.findLastIndex(a => "given/" + a.label === t.id);
        if (index < 0 && !allowUnknown) throw invalid;
        return index < 0 ? sym(t.id) : [4, index];
      }
      const pos = scope.findIndex(v => v && v.tag === t.tag && v.id === t.id);
      if (pos < 0) throw invalid;
      return bound(pos);
    }
    return expr;
  }

  // The curriculum checker uses a common, locally nameless notation for type
  // families and individual indices. All arrows are constant-family Pi types.
  function verifyCurriculum(nodes, root, goal, assumptions, proof, reduceAddition, tick) {
    if (!goal) return {status:"unsupported"};
    if (!proof.ok) return {status:proof.holes || !root ? "incomplete" : "undetermined"};
    const expr = curriculumTypes(assumptions, tick, true);

    function tree(id, scope) {
      tick();
      const n = nodes.get(id);
      if (!n) throw invalid;
      const op = host.KataLean.ops.indexOf(n.op);
      if (op < 0 || n.inputs.length > 3) throw invalid;
      const claim = expr(proof.labels.get(id), scope);
      let index = 0, argument = unitAtom;
      if (n.op === "given") index = assumptions.findLastIndex(a => a.label === n.given);
      if (n.op === "variable") index = scope.findIndex(v => v.tag === "object" && v.id === "lambda/" + n.bind);
      if (n.op === "rewrite") index = rewriteOccurrence(n);
      if (!Number.isSafeInteger(index) || index < 0) throw invalid;
      if (n.op === "inst" || n.op === "pack") argument = expr(proof.typeArguments.get(id), scope);
      const children = n.inputs.map((child, slot) => {
        let inner = scope;
        if (n.op === "lambda") inner = [{tag:"object", id:"lambda/" + id}, ...scope];
        if (n.op === "poly" || (n.op === "unpack" && slot === 1)) inner = [proof.typeArguments.get(id), ...scope];
        return tree(child, inner);
      });
      // Step's three pointer fields precede the scalar Op in compiled Lean IR.
      return [children.length, [0, claim, index, argument, op], ...children];
    }

    const ctx = assumptions.reduceRight((tail,a) => [1, expr(a.type, []), tail], 0);
    const accepted = host.KataLean.checkPuzzle(Number(reduceAddition), ctx, expr(goal, []), tree(root, []));
    return {status:accepted ? "accepted" : "rejected", checker:"curriculum"};
  }

  function coreCodec(nodes, assumptions, proof, preview = false) {
    const path = new Set();
    let holes = 0;
    let visits = 0;
    const tick = () => { if (++visits > 160000) throw limit; };

    function type(t, scope, annotation = false) {
      tick();
      if (typeof t === "string") return [0, scope.length, t];
      if (!t) throw outside;
      if (t.tag === "var") {
        if (t.link) return type(t.link, scope, annotation);
        // A closed proof may admit many annotations. Test a concrete choice.
        if (annotation) return [0, scope.length, "⊤"];
        throw outside;
      }
      if (t.tag === "bound" || t.tag === "hidden") {
        const index = scope.findIndex(v => v && v.tag === t.tag && v.id === t.id);
        if (index < 0) throw invalid;
        return [1, scope.length, index];
      }
      if (t.tag === "forall") return [6, scope.length, type(t.body, [t.param, ...scope], annotation)];
      if (t.tag === "exists") return [4, scope.length, type(t.body, [t.param, ...scope], annotation)];
      const tag = t.tag === "arr" ? 2 : t.tag === "prod" ? 3 : t.tag === "sum" ? 5 : null;
      if (tag === null) throw outside;
      return [tag, scope.length, type(t.a, scope, annotation), type(t.b, scope, annotation)];
    }

    function encode(id, locals, scope, explicit) {
      tick();
      if (id == null) {
        if (explicit) throw invalid;
        return [8, holes++];
      }
      const n = nodes.get(id);
      if (!n || path.has(id)) throw invalid;
      const depth = scope.length;
      if (n.op === "given" || n.op === "variable") {
        if (!Array.isArray(n.inputs) || n.inputs.length !== 0) throw invalid;
        const index = n.op === "variable" ? locals.indexOf(n.bind) :
          assumptions.findLastIndex(a => a.label === n.given);
        if (index < 0) {
          if (preview) return [8, holes++];
          throw invalid;
        }
        const position = n.op === "given" ? locals.length + index : index;
        return explicit ? [0, depth, position] : [0, position];
      }
      const spec = syntax.get(n.op);
      if (!spec) {
        if (preview) return [8, holes++];
        throw outside;
      }
      const [tag, arity] = spec;
      if (!Array.isArray(n.inputs) || n.inputs.length !== arity) throw invalid;
      path.add(id);
      const children = [];
      for (let i = 0; i < arity; i++) {
        const opens = explicit && (n.op === "poly" || (n.op === "unpack" && i === 1));
        children.push(encode(n.inputs[i], n.op === "lambda" ? [id, ...locals] : locals,
          opens ? [proof.typeArguments.get(id), ...scope] : scope, explicit));
      }
      path.delete(id);
      if (!explicit) return arity === 0 ? tag : [tag, ...children];
      // Explicit terms omit Draft's hole constructor before the sum rules.
      const fields = [tag >= 9 ? tag - 1 : tag, depth];
      if (n.op === "inl" || n.op === "inr") {
        const sum = type(proof.labels.get(id), scope, true);
        if (sum[0] !== 5) throw invalid;
        fields.push(sum[n.op === "inl" ? 3 : 2]);
      }
      if (n.op === "inst") fields.push(type(proof.typeArguments.get(id), scope, true));
      if (n.op === "lambda") fields.push(type(proof.params.get(id), scope, true));
      if (n.op === "unpack" || n.op === "absurd") fields.push(type(proof.labels.get(id), scope, true));
      if (n.op === "pack") {
        const packageType = type(proof.labels.get(id), scope, true);
        if (packageType[0] !== 4) throw invalid;
        fields.push(packageType[2], type(proof.typeArguments.get(id), scope, true));
      }
      return fields.concat(children);
    }

    return {type, encode, tick, get holes() { return holes; }};
  }

  function locate(nodes, id, issue, edge = null) {
    while (Array.isArray(issue) && (issue[0] === 5 || issue[0] === 6)) {
      const i = issue[0] === 6 ? 1 : issue[1];
      edge = {dest:id, i};
      id = nodes.get(id)?.inputs[i];
      issue = issue[issue.length - 1];
    }
    return {kind:Array.isArray(issue) ? issue[0] : issue, node:id, edge, issue};
  }

  const depUnary = new Map([["succ",0], ["fst",1], ["snd",2], ["refl",3]]);
  const depBinary = new Map([["apply",0], ["pair",1], ["add",2]]);
  // The result mode traverses introductions, then synthesizes each payload in the binder scope.
  const depIntroductions = new Set(["pair", "inl", "inr"]);
  const depBodies = new Map([
    ["pair",[2,["check","check"]]], ["witness",[3,["infer","check"]]], ["openWitness",[4,["infer","check"]]],
    ["induction",[5,["check","check"]]], ["cases",[6,["infer","check","check"]]], ["inl",[7,["check"]]],
    ["inr",[8,["check"]]], ["absurd",[9,["check"]]], ["apply",[10,["infer","check"]]]
  ]);
  const incomplete = Symbol("incomplete board");

  function referenceDependent(nodes, root, goal, assumptions, reduceAddition, tick) {
    if (!goal) throw outside;
    const expr = curriculumTypes(assumptions, tick, false);
    const path = new Set();
    function encode(id, locals, mode) {
      const checking = mode === "check";
      tick();
      if (id == null) throw incomplete;
      const n = nodes.get(id);
      if (!n || path.has(id) || !Array.isArray(n.inputs)) throw invalid;
      path.add(id);
      const arity = count => { if (n.inputs.length !== count) throw invalid; };
      const child = (i, childMode = "infer", scope = locals) => encode(n.inputs[i], scope, childMode);
      let result;
      const fnId = n.op === "apply" ? n.inputs[0] : null;
      const fn = fnId != null ? nodes.get(fnId) : null;
      if (fn?.op === "lambda") {
        arity(2);
        if (path.has(fnId) || !Array.isArray(fn.inputs) || fn.inputs.length !== 1) throw invalid;
        path.add(fnId);
        const value = nodes.get(fn.inputs[0]);
        const intro = checking && depIntroductions.has(value?.op);
        const body = encode(fn.inputs[0], [fnId, ...locals], intro ? "result" : "infer");
        path.delete(fnId);
        if (checking && value.op === "variable" && value.bind === fnId) {
          result = [11, child(1, "check")];
        } else if (intro) {
          result = [12, body, child(1)];
        } else {
          const term = [6, body, child(1)];
          result = mode === "infer" ? term : [0, term];
        }
      } else if (checking && n.op === "lambda") {
        arity(1);
        result = [1, child(0, "check", [id, ...locals])];
      } else if ((checking && depBodies.has(n.op)) || (mode === "result" && depIntroductions.has(n.op))) {
        const [tag, modes] = depBodies.get(n.op);
        arity(modes.length);
        result = [tag, ...modes.map((childMode,i) => child(i, mode === "result" ? "result" : childMode))];
      } else {
        let term;
        if (n.op === "given" || n.op === "variable") {
          arity(0);
          const i = n.op === "given" ? assumptions.findLastIndex(a => a.label === n.given) : locals.indexOf(n.bind);
          if (i < 0) throw invalid;
          term = [n.op === "given" ? 0 : 1, i];
        } else if (n.op === "zero" || n.op === "unit") {
          arity(0);
          term = n.op === "zero" ? 2 : 7;
        } else if (n.op === "rewrite") {
          arity(2);
          term = [5, rewriteOccurrence(n), child(0), child(1)];
        } else if (depUnary.has(n.op)) {
          arity(1);
          term = [3, child(0), depUnary.get(n.op)];
        } else if (depBinary.has(n.op)) {
          arity(2);
          term = [4, child(0), child(1), depBinary.get(n.op)];
        } else throw outside;
        result = mode === "infer" ? term : [0, term];
      }
      path.delete(id);
      return result;
    }
    const ctx = assumptions.reduceRight((tail,a) => [1, expr(a.type, []), tail], 0);
    return host.KataLean.checkDependent(Number(reduceAddition), ctx, expr(goal, []), encode(root, [], "check"))
      ? "accepted" : "rejected";
  }

  // This entry point takes only the source board, declarations and goal.
  // An inconclusive Lean check provides no evidence against the JavaScript verdict.
  function reference(nodes, root, goal, assumptions, reduceAddition = true) {
    if (!root) return "incomplete";
    const codec = coreCodec(nodes, assumptions);
    try {
      try {
        const target = codec.type(goal, []);
        const ctx = assumptions.reduceRight((tail, a) => [1, codec.type(a.type, []), tail], 0);
        const board = codec.encode(root, [], [], false);
        if (codec.holes) return "incomplete";
        const verdict = host.KataLean.reference(0, ctx, board, target);
        return verdict === 0 ? "undetermined" : verdict[1] ? "accepted" : "rejected";
      } catch (err) {
        if (err !== outside) throw err;
        return referenceDependent(nodes, root, goal, assumptions, reduceAddition, codec.tick);
      }
    } catch (err) {
      if (err === outside) return "unsupported";
      if (err === incomplete) return "incomplete";
      if (err === invalid) return "invalid";
      if (err === limit || err instanceof RangeError) return "limit";
      throw err;
    }
  }

  function verify(nodes, root, goal, assumptions, proof, reduceAddition) {
    const codec = coreCodec(nodes, assumptions, proof);
    const {encode, type, tick} = codec;

    function checkFragment() {
      const expected = type(goal, []);
      const ctx = assumptions.reduceRight((tail, a) => [1, type(a.type, []), tail], 0);
      const draft = encode(root, [], [], false);
      const answer = host.KataLean.elaborate(0, ctx, draft, [1, expected]);
      if (answer[0] === 0) {
        const issue = locate(nodes, root, answer[1]);
        // Only this diagnostic has a proof excluding every well-typed filling.
        if (issue.kind === 3) return {status:"rejected", reason:"expectedPair", node:issue.node, edge:issue.edge};
      } else {
        const view = answer[1], term = view[2];
        if (term !== 0) {
          return {status:host.KataLean.checkCandidate(ctx, draft, term[1], expected) ? "accepted" : "rejected"};
        }
      }
      if (codec.holes) return {status:"incomplete"};
      // Inference for unannotated drafts is partial. Check the editor's proposed
      // annotations against the exact same draft and goal before awarding credit.
      if (!proof.ok) return {status:"undetermined"};
      const term = encode(root, [], [], true);
      return {status:host.KataLean.checkCandidate(ctx, draft, term, expected) ? "accepted" : "rejected"};
    }
    try {
      try { return checkFragment(); }
      catch (err) { if (err !== outside) throw err; }
      return verifyCurriculum(nodes, root, goal, assumptions, proof, reduceAddition, tick);
    } catch (err) {
      if (err === invalid) return {status:"rejected"};
      if (err === limit || err instanceof RangeError) return {status:"limit"};
      throw err;
    }
  }

  // Decode display facts only. Keep each opened existential's identity when a
  // type crosses from Lean's de Bruijn scope back into the editor's named one.
  function preview(nodes, root, goal, assumptions, proof, locals = [], scope = [], protectedNodes) {
    if (!root) return [];
    const codec = coreCodec(nodes, assumptions, proof, true);
    const facts = [], diagnostics = [];
    const boundaries = new Set();
    let nextBinder = 0;

    function optional(t, binders) {
      try { return t == null ? 0 : [1, codec.type(t, binders)]; }
      catch (err) { if (err === outside || err === invalid) return 0; throw err; }
    }

    function decode(t, binders, model) {
      codec.tick();
      while (model?.tag === "var" && model.link) model = model.link;
      switch (t[0]) {
        case 0: return t[2];
        case 1: {
          const binder = binders[t[2]];
          if (!binder) throw invalid;
          return binder;
        }
        case 2:
        case 3:
        case 5: return {tag:t[0] === 2 ? "arr" : t[0] === 3 ? "prod" : "sum", a:decode(t[2], binders, model?.a),
          b:decode(t[3], binders, model?.b)};
        case 4:
        case 6: {
          const tag = t[0] === 4 ? "exists" : "forall";
          const param = model?.tag === tag ? model.param :
            {tag:"bound", id:"preview/" + root + "/" + nextBinder++, name:"X"};
          return {tag, param, body:decode(t[2], [param, ...binders], model?.body)};
        }
        default: throw invalid;
      }
    }

    function decodeExpected(hint, binders, model) {
      if (hint[0] === 1) return decode(hint[1], binders, model);
      if (hint[0] !== 2) throw invalid;
      while (model?.tag === "var" && model.link) {
        codec.tick();
        model = model.link;
      }
      // A side unknown to Lean may already be constrained by an editor rule.
      const sum = model?.tag === "sum" ? model : null;
      const side = (known, prior) => known ? decode(known[1], binders, prior) :
        prior ?? {tag:"var", link:null};
      return {tag:"sum", a:side(hint[1], sum?.a), b:side(hint[2], sum?.b)};
    }

    function collect(tree, id, edge, binders, bindings, model) {
      codec.tick();
      if (id != null && protectedNodes?.has(id)) return;
      const [, , actual, expected, domain, problem, children, typeArgument] = tree;
      const n = nodes.get(id);
      const prior = (edge && proof.ports.get(edge.dest)?.[edge.i]) ?? model;
      const port = expected ? decodeExpected(expected, binders, prior) : null;
      if (edge && port) {
        facts.push([proof.ports, edge.dest, port, edge.i]);
        if (nodes.get(edge.dest)?.op === "lambda") facts.push([proof.returns, edge.dest, port]);
      }
      if (!n) return;
      const label = actual ? decode(actual[1], binders, proof.labels.get(id) ?? port) : null;
      if (label) facts.push([proof.labels, id, label]);
      if (typeArgument) facts.push([proof.typeArguments, id,
        decode(typeArgument[1], binders, proof.typeArguments.get(id))]);
      const param = domain ? decode(domain[1], binders, proof.params.get(id)) : proof.params.get(id);
      if (domain) facts.push([proof.params, id, param]);
      if (problem) {
        const {kind, node, edge:at, issue} = locate(nodes, id, problem[1], edge);
        const show = ty => host.Kata.show(decode(ty, binders));
        let message;
        if (kind === 3) message = "ここには対の型が必要です。型 " + show(issue[2]) + " は対ではありません。";
        if (kind === 2) message = "ここには関数の型が必要です。";
        if (kind === 4) message = "ここには存在型が必要です。";
        if (kind === 11) {
          if (n.op === "apply") message = at !== edge ?
            "どの型引数を選んでも、この関数は " + show(issue[3]) + " を受け取れません。" :
            "どの型引数を選んでも、この適用の結果は " + show(issue[3]) + " になりません。";
          else message = "型 " + show(issue[2]) + " は、どの型を選んでも " + show(issue[3]) + " にはなりません。";
        }
        if (kind === 12) message = "型 " + show(issue[2]) + " は、どの型を選んでも関数になりません。";
        if (kind === 10) message = "ここには全称型が必要です。見つかった型は " + show(issue[2]) + " です。";
        if (kind === 9) message = "場合分けの左の枝は " + show(issue[2]) + "、右の枝は " +
          show(issue[3]) + " を返します。両方の枝で同じ型を返してください。";
        if (kind === 8) message = "ここには直和の型が必要です。見つかった型は " + show(issue[2]) + " です。";
        if (kind === 7) message = "型 " + show(issue[3]) + " と " + show(issue[2]) + " が一致しません。";
        if (message) diagnostics.push({node, edge:(kind === 10 || kind === 11) && problem[1] === issue ? null : at, message, reason:issueNames[kind]});
      }
      // A curriculum operator can contain simple subterms. Its input types
      // come from the curriculum editor; Lean resumes at each such boundary.
      if (!syntax.has(n.op) && n.op !== "variable" && n.op !== "given") {
        if (!boundaries.has(id) && Array.isArray(n.inputs)) {
          boundaries.add(id);
          n.inputs.forEach((child,i) => {
            if (!child) return;
            inspectRegion(child, proof.ports.get(id)?.[i], bindings, binders, {dest:id, i});
          });
        }
        return;
      }
      let slot = 0;
      for (let list = children; list !== 0; list = list[2], slot++) {
        let inner = binders;
        let childModel;
        if (n.op === "poly" || (n.op === "unpack" && slot === 1)) {
          const universal = port?.tag === "forall" ? port : label;
          if (n.op === "poly") childModel = universal?.body;
          let witness = proof.typeArguments.get(id);
          if (!witness) {
            let name = (n.op === "poly" && universal?.param?.name) || "X";
            while (binders.some(b => b?.name === name)) name += "′";
            witness = {tag:"hidden", id:"preview/open/" + id, name};
            facts.push([proof.typeArguments, id, witness]);
          }
          inner = [witness, ...binders];
        }
        const nextBindings = n.op === "lambda" ? [{id, type:param}, ...bindings] : bindings;
        collect(list[1], n.inputs[slot], {dest:id, i:slot}, inner, nextBindings, childModel);
      }
    }

    function inspectRegion(id, want, bindings, binders, edge) {
      const types = [...bindings.map(b => b.type), ...assumptions.map(a => a.type)];
      const ctx = types.reduceRight((rest,t) => [1, optional(t, binders), rest], 0);
      const draft = codec.encode(id, bindings.map(b => b.id), binders, false);
      const report = host.KataLean.observe(binders.length, ctx, draft, optional(want, binders), 0, 0);
      collect(report[2], id, edge, binders, bindings, want);
    }
    try {
      inspectRegion(root, goal, locals.map(id => ({id, type:proof.params.get(id)})), scope, null);
    } catch (err) {
      if (err === invalid || err === limit || err instanceof RangeError) return [];
      throw err;
    }
    // Publish only after decoding the entire tree. Unknown facts leave the
    // existing editor's inferred types available, including on opaque nodes.
    for (const [map, id, value, slot] of facts) {
      if (slot === undefined) map.set(id, value);
      else {
        const ports = (map.get(id) ?? []).slice();
        ports[slot] = value;
        map.set(id, ports);
      }
    }
    return diagnostics;
  }

  host.KataPreview = preview;
  host.KataVerify = verify;
  host.KataReference = reference;
})(globalThis);
