"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
require("./logic.js");
require("./lean-checker.js");
require("./board-checker.js");
const { puzzles, inspect } = globalThis.Kata;

// Helpers build the same directed graph as the editor, including shared subterms.
function board(build) {
  const nodes = [];
  function add(op, inputs, props = {}) {
    const id = "n" + nodes.length;
    nodes.push({ id, op, inputs, ...props });
    return id;
  }
  function lambda(label, body) {
    const id = add("lambda", [], { label });
    const input = add("variable", [], { bind: id });
    nodes.find(n => n.id === id).inputs = [body(input)];
    return id;
  }
  const ops = Object.fromEntries(["fst", "snd", "pair", "apply"].map(op => [op, (...inputs) => add(op, inputs)]));
  const root = build(lambda, ops);
  return { root, nodes };
}

function lessonVerdict(p, graph) {
  const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  return KataReference(nodes,graph.root,p.type,p.assumptions,p.theory?.reduceAddition??true);
}

function checkModelBoard(p,graph) {
  assert.equal(lessonVerdict(p,graph),"accepted",p.id);
  return inspect(graph,p.type,null,p.assumptions,p.theory);
}

const solutions = [
  (lam, op) => lam("x", x => op.pair(op.snd(x), op.fst(x))),
  lam => lam("x", x => x),
  (lam, op) => lam("x", x => op.pair(x, x)),
  (lam, op) => lam("f", f => lam("g", g => lam("x", x => op.apply(f, op.apply(g, x))))),
  (lam, op) => lam("f", f => lam("x", x => lam("y", y => op.apply(f, op.pair(x, y))))),
  (lam, op) => lam("x", x => op.apply(op.fst(x), op.snd(x)))
];
solutions.forEach((solution, i) => test("constructs " + puzzles[i].name, () => {
  const graph = board(solution);
  graph.nodes.reverse();
  assert.equal(checkModelBoard(puzzles[i],graph).ok, true);
}));

test("prints both projections using their term names", () => {
  assert.equal(inspect(board(solutions[0]), puzzles[0].type).term, "λx. ⟨snd(x), fst(x)⟩");
});

test("accepts a different proof of identity with an unused scratch block", () => {
  const graph = board((lam, op) => lam("x", x => op.fst(op.pair(x, x))));
  graph.nodes.push({ id:"extra", op:"variable", bind:"unused", inputs:[] });
  assert.equal(inspect(graph, puzzles[1].type).ok, true);
});
test("rejects mismatched goals, scope errors, cycles and self-application", () => {
  const identity = board(solutions[1]);
  assert.match(inspect(identity, puzzles[0].type).error, /一致/);
  identity.root = identity.nodes.find(n => n.op === "variable").id;
  assert.match(inspect(identity, puzzles[1].type).error, /スコープ/);
  const cycle = board(solutions[1]);
  cycle.nodes[0].inputs = [cycle.root];
  assert.match(inspect(cycle, puzzles[1].type).error, /循環/);
  const omega = board((lam, op) => lam("x", x => op.apply(x, x)));
  assert.equal(inspect(omega, puzzles[1].type).ok, false);
  assert.match(inspect(omega, {tag:"var",link:null}).error, /自分自身/);
});
test("identifies unfinished holes", () => {
  const partial = board((lam, op) => lam("x", () => op.pair(null, null)));
  const result = inspect(partial, puzzles[0].type);
  assert.equal(result.ok, false);
  assert.equal(result.holes, 2);
});

require("./rooms.js");
const R=globalThis.Rooms;
test("distinguishes the local argument from the captured outer argument",()=>{
  const g=R.starter(6);
  const local=R.localNodes(g,"inner");
  assert.deepEqual(local.map(n=>n.bind),["inner","l"]);
  const inner=g.nodes.find(n=>n.id==="inner");
  const selected=local[1];
  g.nodes.push(selected);inner.inputs[0]=selected.id;
  const proof=inspect(g,puzzles[6].type,"inner");
  assert.equal(proof.term,"λx. λy. x");
  assert.equal(proof.viewTerm,"x");
  assert.equal(inspect(g,puzzles[6].type,"l").viewTerm,"λy. x");
  assert.equal(inspect(g,puzzles[6].type,null).viewTerm,proof.term);
  assert.equal(proof.ok,true);
  assert.equal(Kata.show(proof.returns.get("inner")),"A");
  selected.bind="inner";
  assert.equal(inspect(g,puzzles[6].type).ok,false);
});
test("a partially wired room shows types for disconnected projections and open sockets",()=>{
  const g=R.starter(0),a=inspect(g,puzzles[0].type,"l");
  assert.equal(Kata.show(a.labels.get("p")),"A");
  assert.equal(Kata.show(a.labels.get("q")),"B");
  assert.deepEqual(a.ports.get("c").map(t=>Kata.show(t)),["B","A"]);
  g.nodes.find(n=>n.id==="c").inputs[0]="p";
  const wrong=inspect(g,puzzles[0].type,"l");
  assert.deepEqual(wrong.problems[0].edge,{dest:"c",i:0});
});
test("migration preserves a shared variable across nested legacy scopes and loose work",()=>{
  const legacy=board((lam,op)=>lam("x",x=>op.pair(x,lam("y",()=>x))));
  const x=legacy.nodes.find(n=>n.op==="variable");
  legacy.nodes.push({id:"loose",op:"fst",inputs:[x.id],x:240,y:40});
  const migrated=R.migrate(legacy);
  const goal={tag:"arr",a:"A",b:{tag:"prod",a:"A",b:{tag:"arr",a:"B",b:"A"}}};
  assert.equal(inspect(migrated,goal).ok,true);
  assert.deepEqual(inspect(legacy,goal).term,inspect(migrated,goal).term);
  assert.equal(migrated.nodes.find(n=>n.id==="loose").scope,legacy.root);
  assert.equal(R.migrate(migrated),migrated);
});



require("./shapes.js");
const E=globalThis.Shapes;
const bodySlot=room=>({kind:"body",room});
const cell=(owner,i)=>({kind:"slot",owner,i});
const bench=room=>({kind:"tray",room});

test("legacy wire sharing becomes independent shapes with the same binder",()=>{
  const old=R.starter(0);
  old.nodes.find(n=>n.id==="c").inputs=["q","p"];
  old.nodes.push(R.node("extra","pair",0,0,"l",["v","v"]));
  const g=E.migrate(old),fn=E.get(g,g.root),pair=E.get(g,fn.inputs[0]);
  const [right,left]=pair.inputs.map(id=>E.get(g,id));
  assert.notEqual(right.inputs[0],left.inputs[0]);
  assert.equal(E.get(g,right.inputs[0]).bind,fn.id);
  assert.equal(E.get(g,left.inputs[0]).bind,fn.id);
  assert.equal(E.tray(g,fn.id).length,1);
  assert.equal(inspect(g,puzzles[0].type).term,inspect(old,puzzles[0].type).term);
  const original=JSON.stringify(old);
  E.remove(g,right.inputs[0]);
  assert.ok(E.get(g,left.inputs[0]));assert.equal(JSON.stringify(old),original);
});
test("copying a function copies its body and rebinds its argument",()=>{
  const g=E.blank(),pair=E.place(g,{op:"pair"},bodySlot(null),1);
  const fn=E.place(g,{op:"lambda"},cell(pair,0),1);
  const x=E.place(g,{op:"variable",bind:fn},bodySlot(fn),1);
  const clone=E.place(g,{id:fn,copy:true},cell(pair,1),1);
  const y=E.get(g,clone).inputs[0];
  assert.notEqual(fn,clone);assert.notEqual(x,y);
  assert.equal(E.get(g,y).bind,clone);
  E.remove(g,y);assert.equal(E.get(g,fn).inputs[0],x);
  assert.equal(g.nodes.filter(n=>n.op==="apply").length,0);
});
test("import from ancestor trays preserves captures and excludes the active branch",()=>{
  const g=E.blank(),unit=E.place(g,{op:"unit"},bench(null),1);
  const frame=E.place(g,{op:"pair"},bench(null),1);
  const outer=E.place(g,{op:"lambda"},cell(frame,0),1);
  const sibling=E.place(g,{op:"lambda"},cell(frame,1),1);
  E.place(g,{op:"unit"},bench(sibling),1);
  const arg=E.place(g,{op:"variable",bind:outer},bench(outer),1);
  const inner=E.place(g,{op:"lambda"},bench(outer),1);
  E.place(g,{op:"unit"},bench(inner),1);
  assert.deepEqual(E.outerTrays(g,null),[]);
  assert.deepEqual(E.outerTrays(g,inner).map(({room,items})=>[room,items.map(n=>n.id)]),[
    [outer,[arg]],[null,[unit]]
  ]);
  const copy=E.place(g,{id:arg,copy:true},bench(inner),1);
  assert.equal(E.get(g,copy).bind,outer);
  assert.equal(E.get(g,copy).scope,inner);
  E.remove(g,copy);
  assert.equal(E.get(g,arg).scope,outer);
});
test("moving a value out of its scope or a frame into itself is atomic",()=>{
  const g=E.starter(2),fn=g.root;
  const p=E.place(g,{op:"pair"},bodySlot(fn),2);
  const x=E.place(g,{op:"variable",bind:fn},cell(p,0),2);
  const before=JSON.stringify(g);
  assert.throws(()=>E.place(g,{id:x},bench(null),2),/束縛/);
  assert.throws(()=>E.place(g,{id:p},cell(p,1),2),/自分自身/);
  assert.equal(JSON.stringify(g),before);
  E.place(g,{id:x,copy:true},cell(p,1),2);
  assert.equal(inspect(g,puzzles[2].type).ok,true);
  E.place(g,{id:p},bench(fn),2);assert.equal(E.root(g,fn),null);
  assert.equal(E.tray(g,fn)[0].id,p);
});
test("damaged and future boards reopen at the starter while valid boards retain their edits",()=>{
  const cycle={id:"loop",op:"fst",inputs:["loop"],scope:null};
  for(const saved of [{},{...E.blank(),version:4},{...E.blank(),root:"absent"},
    {...E.blank(),nodes:[cycle]},{...E.blank(),nodes:[{...cycle,scope:"loop"}]}]){
    let recovered=false;
    assert.deepEqual(E.openBoard(saved,1,()=>{recovered=true;}),E.starter(1));
    assert.ok(recovered);
  }
  const g=E.starter(1);
  assert.deepEqual(E.openBoard(g,1,()=>assert.fail("valid save")),g);
  assert.equal(Kata.puzzlesById.size,Kata.lessonOrder.length);
  assert.equal(Kata.puzzlesById.get("identity"),puzzles[1]);
});
test("retired inputs reopen as holes and bound arguments keep their identity",()=>{
  for(const version of [1,2,3]){
    const saved={version,serial:5,root:"fn",view:"fn",viewExplicit:true,nodes:[
      {id:"fn",op:"lambda",scope:null,label:"x",inputs:["pair"]},
      {id:"pair",op:"pair",scope:"fn",inputs:["draft","arg"]},
      {id:"arg",op:"variable",scope:"fn",bind:"fn",inputs:[]},
      {id:"draft",op:"variable",scope:"fn",label:"x",freeId:"old",inputs:[]},
      {id:"loose",op:"variable",scope:null,label:"x",freeId:"old",inputs:[]}
    ]};
    const g=E.openBoard(saved,2),fn=E.get(g,g.root),pair=E.get(g,fn.inputs[0]);
    assert.equal(pair.inputs[0],null);
    assert.equal(E.get(g,pair.inputs[1]).bind,fn.id);
    assert.equal(g.view,fn.id);
    assert.equal(g.nodes.length,3);
    assert.equal(inspect(g,puzzles[2].type).holes,1);
    E.place(g,{op:"variable",bind:fn.id},cell(pair.id,0),2);
    assert.equal(inspect(g,puzzles[2].type).ok,true);
    assert.deepEqual(E.openBoard(g,2),g);
  }
});
test("a retired root reopens empty and new references require a visible argument",()=>{
  const g=E.openBoard({version:3,root:"x",view:null,serial:1,nodes:[
    {id:"x",op:"variable",scope:null,label:"x",inputs:[]}
  ]},1);
  assert.equal(g.root,null);assert.deepEqual(g.nodes,[]);
  assert.throws(()=>E.place(g,{op:"variable"},bodySlot(null),1),/引数/);
  assert.equal(g.nodes.length,0);
});
test("removing an enclosing function leaves an existing room open",()=>{
  const g=E.starter(6),inner=E.get(g,g.root).inputs[0];
  g.view=inner;E.remove(g,inner);assert.equal(g.view,g.root);
});

test("each initial board opens at the proof overview",()=>{
  puzzles.forEach((_,i)=>{
    const g=E.openBoard(null,i);
    assert.equal(g.view,null);
    if(puzzles[i].id==="apply-function"){
      const frame=E.get(g,g.root);
      assert.equal(frame.op,"apply");
      assert.deepEqual(frame.inputs,[null,null]);
      assert.equal(g.nodes.length,1);
    }else if(puzzles[i].id==="swap-pair")assert.deepEqual(g,E.blank());
    else if(puzzles[i].assumptions.length||puzzles[i].type.tag!=="arr")assert.equal(g.root,null);
    else assert.equal(E.get(g,g.root).op,"lambda");
  });
});
test("keep-second follows keep-first with only the outer function supplied",()=>{
  const i=Kata.lessonOrder[Kata.lessonOrder.indexOf(puzzles.findIndex(p=>p?.id==="keep-first"))+1];
  assert.equal(puzzles[i].id,"keep-second");
  const g=E.openBoard(null,i),outer=E.get(g,g.root);
  assert.equal(g.nodes.length,1);
  assert.equal(outer.op,"lambda");
  assert.deepEqual(outer.inputs,[null]);
  const inner=E.place(g,{op:"lambda"},bodySlot(outer.id),i);
  const wrong=E.place(g,{op:"variable",bind:outer.id},bodySlot(inner),i);
  assert.equal(inspect(g,puzzles[i].type).ok,false);
  E.remove(g,wrong);
  E.place(g,{op:"variable",bind:inner},bodySlot(inner),i);
  assert.equal(checkModelBoard(puzzles[i],g).ok,true);
});
test("an existing swap-pair board keeps its workbench and open function",()=>{
  const saved=E.migrate(R.starter(0));
  assert.ok(E.tray(saved,saved.root).length);
  assert.deepEqual(E.openBoard(structuredClone(saved),0),saved);
});
test("corrects an old automatic first visit and keeps explicit or edited rooms",()=>{
  const initial=E.starter(1);
  initial.view=initial.root;
  assert.equal(E.openBoard(structuredClone(initial),1).view,null);
  const visited={...initial,viewExplicit:true};
  assert.equal(E.openBoard(visited,1).view,initial.root);
  E.place(initial,{op:"pair"},bench(initial.root),1);
  assert.equal(E.openBoard(initial,1).view,initial.root);
});

test("introductory sequents use their declared assumptions directly",()=>{
  const [one,pair]=Kata.lessonOrder;
  assert.deepEqual([one,pair].map(i=>Kata.sequent(puzzles[i])),["a : A ⊢ A","a : A, b : B ⊢ A × B"]);
  for(const i of [one,pair]){
    const p=puzzles[i],g=E.starter(i);
    if(i===pair){
      const tuple=E.place(g,{op:"pair"},bodySlot(null),i);
      E.place(g,{op:"given",given:"a"},cell(tuple,0),i);
      E.place(g,{op:"given",given:"b"},cell(tuple,1),i);
    }else E.place(g,{op:"given",given:"a"},bodySlot(null),i);
    assert.equal(inspect(g,p.type,null,p.assumptions).ok,true);
    assert.equal(inspect(g,p.type).ok,false);
    assert.equal(g.nodes.some(n=>n.op==="lambda"),false);
  }
});
test("assumption types come from the sequent and survive copying and nesting",()=>{
  const i=Kata.lessonOrder[1],p=puzzles[i],g=E.starter(i);
  const bad=E.place(g,{op:"given",given:"b"},bodySlot(null),i);
  E.get(g,bad).type="A";
  assert.equal(inspect(g,"A",null,p.assumptions).ok,false);
  assert.equal(inspect(g,"B",null,p.assumptions).ok,true);
  assert.throws(()=>E.place(g,{op:"given",given:"c"},bench(null),i),/変数/);
  E.place(g,{id:bad},bench(null),i);
  const fn=E.place(g,{op:"lambda"},bodySlot(null),i);
  E.place(g,{id:bad,copy:true},bodySlot(fn),i);
  assert.equal(inspect(g,{tag:"arr",a:"A",b:"B"},fn,p.assumptions).ok,true);
});

// Check the new rules independently of the editor. Variables in a fixture
// resolve through its enclosing lambdas first, then the lesson's hypotheses.
function proofTree(term,assumptions){
  const nodes=[];
  function build(t,scope,env){
    if(t===null)return null;
    const id="t"+nodes.length;
    if(typeof t==="string"){
      const bind=env.get(t);
      assert.ok(bind||assumptions.some(h=>h.label===t),"unknown fixture variable "+t);
      nodes.push(bind?{id,op:"variable",scope,bind,inputs:[]}:{id,op:"given",scope,given:t,inputs:[]});
      return id;
    }
    const [op,...children]=t,n={id,op,scope,inputs:[]};nodes.push(n);
    if(op==="lambda"){
      n.label=children[0];n.inputs=[build(children[1],id,new Map(env).set(n.label,id))];
    }else n.inputs=children.map(child=>build(child,scope,env));
    return id;
  }
  return {root:build(term,null,new Map()),nodes};
}
test("prints application with left associativity and groups lambdas by position",()=>{
  const givens=["f","g","a′","b","p"].map(label=>({label,type:"A"}));
  for(const [tree,expected] of [
    [["apply",["apply","f","a′"],"b"],"f a′ b"],
    [["apply","f",["apply","g","b"]],"f (g b)"],
    [["apply",["lambda","x","x"],["lambda","y","y"]],"(λx. x) (λy. y)"],
    [["apply",["fst","p"],["pair","a′","b"]],"fst(p) ⟨a′, b⟩"],
    [["apply",null,["inl",null]],"□ inl(□)"]
  ]){
    assert.equal(inspect(proofTree(tree,givens),null,null,givens).term,expected);
  }
  const g=proofTree(["lambda","x",["apply","f",["apply","g","x"]]],givens);
  const proof=inspect(g,null,g.root,givens);
  assert.equal(proof.term,"λx. f (g x)");
  assert.equal(proof.viewTerm,"f (g x)");
});
test("the focused body range identifies its occurrence, including an empty body",()=>{
  for(const body of [null,["unit"]]){
    const g=proofTree(["pair",["lambda","x",body],["lambda","x",body]],[]);
    const [left,right]=g.nodes.filter(n=>n.op==="lambda");
    const text=body?"⋆":"□",term="⟨λx. "+text+", λx. "+text+"⟩";
    for(const [room,start] of [[left.id,term.indexOf(text)],[right.id,term.lastIndexOf(text)]]){
      const proof=inspect(g,null,room);
      assert.equal(proof.term,term);
      assert.deepEqual(proof.bodyRange,{start,end:start+1});
    }
    assert.equal(inspect(g,null,null).bodyRange,null);
    E.place(g,{id:right.id},bench(null),1);
    const scratch=inspect(g,null,right.id);
    assert.equal(scratch.term,"⟨λx. "+text+", □⟩");
    assert.equal(scratch.bodyRange,null);
    assert.equal(scratch.viewTerm,text);
  }
});
test("focus follows the nested body through application parentheses",()=>{
  const g=proofTree(["apply",["lambda","x",["lambda","y","x"]],["unit"]],[]);
  const [outer,inner]=g.nodes.filter(n=>n.op==="lambda");
  for(const [room,expected] of [[outer.id,"λy. x"],[inner.id,"x"]]){
    const {term,bodyRange}=inspect(g,null,room);
    assert.equal(term,"(λx. λy. x) ⋆");
    assert.equal(term.slice(bodyRange.start,bodyRange.end),expected);
  }
});
const addedProofs=[
  ["fst","p"],
  ["snd","p"],
  ["pair","a","a"],
  ["apply","f","a"],
  ["inl","a"],
  ["inr","b"],
  ["cases","s","f","g"],
  ["cases","s",["lambda","x","x"],["lambda","y","y"]],
  ["cases","s",["lambda","x",["inr","x"]],["lambda","y",["inl","y"]]],
  ["unit"],
  ["pair","a",["unit"]],
  ["absurd","z"],
  ["apply","n","a"],
  ["absurd",["apply","n","a"]],
  ["lambda","x",["apply","x","a"]],
  ["lambda","x",["apply","m",["apply","f","x"]]],
  ["cases",["snd","p"],["lambda","x",["inl",["pair",["fst","p"],"x"]]],["lambda","y",["inr",["pair",["fst","p"],"y"]]]],
  ["lambda","x",["cases","x","n","m"]],
  ["lambda","x",["apply",["apply","f",["fst","x"]],["snd","x"]]],
  ["cases","s",["lambda","x",["pair",["fst","x"],["inl",["snd","x"]]]],["lambda","y",["pair",["fst","y"],["inr",["snd","y"]]]]],
  ["pair",["lambda","x",["apply","f",["inl","x"]]],["lambda","y",["apply","f",["inr","y"]]]],
  ["lambda","x",["pair",["apply",["fst","p"],"x"],["apply",["snd","p"],"x"]]],
  ["cases","s",["lambda","x",["cases","x",["lambda","a",["inl","a"]],["lambda","b",["inr",["inl","b"]]]]],["lambda","c",["inr",["inr","c"]]]],
  ["cases","s",["lambda","x",["lambda","c",["inl",["pair","x","c"]]]],["lambda","y",["lambda","c",["inr",["pair","y","c"]]]]],
  ["lambda","p",["pair",["cases",["fst","p"],"f","g"],["cases",["snd","p"],"f","g"]]],
  ["cases","s",["lambda","a",["absurd",["apply",["fst","p"],"a"]]],["snd","p"]],
  ["pair",["lambda","a",["apply","n",["inl","a"]]],["lambda","b",["apply","n",["inr","b"]]]],
  ["lambda","a",["apply","t",["lambda","n",["apply","n","a"]]]],
  ["lambda","n",["apply","u",["lambda","a",["apply","n",["apply","f","a"]]]]],
  ["lambda","k",["apply","k",["inr",["lambda","a",["apply","k",["inl","a"]]]]]],
  ["cases","d",["lambda","a","a"],["lambda","n",["absurd",["apply","u","n"]]]],
  ["cases","d",["lambda","a",["inr",["lambda","b",["apply","n",["pair","a","b"]]]]],["lambda","n1",["inl","n1"]]],
  ["cases","d",["lambda","a",["cases","e",["lambda","b",["inl",["lambda","x","b"]]],["lambda","m",["inr",["lambda","f",["apply","m",["apply","f","a"]]]]]]],["lambda","n",["inl",["lambda","x",["absurd",["apply","n","x"]]]]]],
  ["lambda","a",["apply",["apply","f","a"],["apply","g","a"]]],
  ["lambda","k",["apply","u",["lambda","v",["apply","v","k"]]]],
  ["lambda","k",["apply","u",["lambda","a",["apply","v",["lambda","b",["apply","k",["pair","a","b"]]]]]]],
  ["unpack","p",["lambda","q",["apply",["snd","q"],["fst","q"]]]],
  ["pack",["pair","a","f"]],
  ["unpack","p",["lambda","q",["pack",["pair",["fst","q"],["lambda","x",["apply","f",["apply",["snd","q"],"x"]]]]]]],
  ["apply",["inst","run"],"f"],
  ["pair",["apply",["inst","run"],"f"],["apply",["inst","run"],"g"]],
  ["apply",["apply",["inst","s"],["lambda","a",["inl","a"]]],["lambda","b",["inr","b"]]],
  ["poly",["lambda","x","x"]],
  ["poly",["poly",["lambda","p",["pair",["snd","p"],["fst","p"]]]]],
  ["poly",["lambda","k",["unpack","p",["lambda","q",["apply",["inst","k"],"q"]]]]],
  ["apply","h","b"],
  ["apply",["apply","h","a"],"p"],
  ["lambda","x",["pair",["apply","h","x"],["apply","g","x"]]],
  ["witness","b","q"],
  ["openWitness","s",["lambda","y",["lambda","p",["witness","y",["apply",["apply","h","y"],"p"]]]]],
  ["lambda","x",["openWitness","s",["lambda","y",["lambda","h",["witness","y",["apply","h","x"]]]]]],
  ["rewrite","e","p"],
  ["apply","h",["succ",["zero"]]],
  ["apply",["apply","step",["succ",["zero"]]],["apply",["apply","step",["zero"]],"base"]],
  ["induction","base","step"],
  ["induction",["pair","p","q"],["lambda","n",["lambda","ih",["pair",["apply",["apply","f","n"],["fst","ih"]],["apply",["apply","g","n"],["snd","ih"]]]]]],
  ["inst","h"],
  ["rewrite","d",["rewrite","e","p"]],
  ["induction","base",["lambda","n",["lambda","ih",["apply",["apply","g","n"],["apply",["apply","f","n"],"ih"]]]]],
  ["poly",["lambda","z",["pair","z","z"]]],
  ["unpack","s",["lambda","z",["pair",["apply",["fst",["snd","z"]],["fst","z"]],["apply",["snd",["snd","z"]],["fst","z"]]]]],
  ["poly",["lambda","u",["lambda","v",["cases","s","u","v"]]]],
  ["poly",["lambda","h",["lambda","z",["apply","f",["apply","h","z"]]]]],
  ["apply",["inst","h"],"f"],
  ["lambda","x",["witness","x",["apply","h","x"]]],
  ["openWitness","s",["lambda","x",["lambda","p",["apply",["apply","k","x"],"p"]]]],
  ["rewrite","e","r"],
  ["lambda","y",["lambda","x",["apply",["apply","h","x"],"y"]]],
  ["lambda","x",["cases",["apply","h","x"],["lambda","p",["witness","a","p"]],["lambda","q",["witness","b","q"]]]],
  ["apply",["apply","step",["zero"]],"base"],
  ["induction",["apply","f","q"],"step"],
  ["induction",["pair","p","q"],["lambda","n",["lambda","ih",["pair",["apply",["apply","g","n"],["snd","ih"]],["apply",["apply","f","n"],["fst","ih"]]]]]],
  ["induction",["pair","p","q"],["lambda","n",["lambda","ih",["pair",["snd","ih"],["apply",["apply",["apply","step","n"],["fst","ih"]],["snd","ih"]]]]]],
  ["lambda","n",["lambda","p",["apply",["apply","step",["succ","n"]],["apply",["apply","step","n"],"p"]]]],
  ["cases","s",["lambda","a",["cases","t",["lambda","n",["absurd",["apply","n","a"]]],["lambda","c",["inr","c"]]]],["lambda","b",["inl","b"]]],
  ["lambda","k",["apply","k",["lambda","a",["absurd",["apply",["apply","h","a"],["lambda","b",["apply","k",["lambda","z","b"]]]]]]]],
  ["apply",["lambda","j",["apply","j",["apply","u",["lambda","a",["apply","k",["apply","j","a"]]]]]],["lambda","a",["pair","a",["apply",["apply","v","a"],["lambda","b",["apply","k",["pair","a","b"]]]]]]],
  ["apply",["inst","run"],["poly",["lambda","z",["pack","z"]]]],
  ["unpack","p",["lambda","u",["unpack","q",["lambda","v",["pack",["pair",["pair",["fst","u"],["fst","v"]],["lambda","z",["pair",["apply",["snd","u"],["fst","z"]],["apply",["snd","v"],["snd","z"]]]]]]]]]],
  ["cases",["inst","h"],["lambda","f",["inl",["poly",["lambda","x",["apply","f",["unit"]]]]]],["lambda","g",["inr",["poly",["lambda","x",["apply","g",["unit"]]]]]]],
  ["lambda","x",["cases",["apply","h","x"],["lambda","p",["absurd",["apply","k",["witness","x","p"]]]],["lambda","q","q"]]],
  ["openWitness",["apply","h","a"],["lambda","y",["lambda","r",["openWitness",["apply","h","y"],["lambda","z",["lambda","t",["witness","y",["witness","z",["pair","r","t"]]]]]]]]],
  ["openWitness","s",["lambda","x",["lambda","p",["openWitness",["apply",["apply","k","x"],"p"],["lambda","y",["lambda","z",["witness","y",["pair",["rewrite",["fst","z"],"p"],["snd","z"]]]]]]]]],
  ["induction","base",["lambda","n",["lambda","ih",["lambda","p",["apply","ih",["apply",["apply","back","n"],"p"]]]]]],
  ["induction","seed",["lambda","n",["lambda","ih",["openWitness","ih",["lambda","x",["lambda","r",["apply",["apply",["apply","step","n"],"x"],"r"]]]]]]],
  ["induction",["induction","o",["apply","h",["zero"]]],["lambda","i",["lambda","row",["induction",["apply",["apply","v","i"],["apply","row",["zero"]]],["apply","h",["succ","i"]]]]]]
];
addedProofs.forEach((term,k)=>test("chapter proof · "+puzzles[k+10].name,()=>{
  const lesson=puzzles[k+10],g=proofTree(term,lesson.assumptions);
  const proof=checkModelBoard(lesson,g);
  assert.equal(proof.ok,true,proof.error);
}));
for(const [id,term] of [
  ["use-variable","a"],
  ["make-pair",["pair","a","b"]],
  ["keep-first",["lambda","a",["lambda","b","a"]]],
  ["make-reversed-pair",["pair","b","a"]],
  ["pair-with-whole-pair",["pair","p","c"]],
  ["make-nested-pair",["pair",["pair","a","b"],"c"]],
  ["project-nested-pair",["snd",["fst","p"]]],
  ["pair-given-and-argument",["lambda","b",["pair","a","b"]]],
  ["pair-successive-arguments",["lambda","a",["lambda","b",["pair","a","b"]]]],
  ["group-three-arguments",["lambda","a",["lambda","b",["lambda","c",["pair",["pair","a","b"],"c"]]]]],
  ["apply-two-arguments",["apply",["apply","f","a"],"b"]],
  ["apply-three-arguments",["apply",["apply",["apply","f","a"],"b"],"c"]],
  ["pass-result-to-function",["apply","g",["apply","f","a"]]],
  ["pass-result-through-three-functions",["apply","h",["apply","g",["apply","f","a"]]]],
  ["decide-from-proof",["inl","a"]],
  ["pass-continuation",["apply","run","k"]],
  ["return-to-continuation",["lambda","k",["apply","k","a"]]],
  ["adapt-continuation",["apply","run",["lambda","a",["apply","k",["apply","f","a"]]]]],
  ["choose-continuation-by-tag",["apply","run",["lambda","s",["cases","s","left","right"]]]],
  ["chain-continuation-steps",["lambda","k",["apply","run",["lambda","a",["apply",["apply","next","a"],"k"]]]]]
]){
  test("chapter proof · "+id,()=>{
    const lesson=Kata.puzzlesById.get(id);
    const proof=checkModelBoard(lesson,proofTree(term,lesson.assumptions));
    assert.equal(proof.ok,true,proof.error);
  });
}
const firstIssue=["apply",["apply","issue","n"],"start"];
const secondIssue=state=>["apply",["apply","issue",["succ","n"]],state];
const parityStep=["lambda","n",["lambda","ih",["cases","ih",
  ["lambda","e",["inr",["apply",["apply","toOdd","n"],"e"]]],
  ["lambda","o",["inl",["apply",["apply","toEven","n"],"o"]]]
]]];
for(const [id,solution,mistake] of [
  ["pass-result-to-function",["apply","g",["apply","f","a"]],["apply",["apply","g","f"],"a"]],
  ["pass-result-through-three-functions",["apply","h",["apply","g",["apply","f","a"]]],["apply","h",["apply","f","a"]]],
  ["apply-two-arguments",["apply",["apply","f","a"],"b"],["apply","f",["apply","a","b"]]],
  ["apply-three-arguments",["apply",["apply",["apply","f","a"],"b"],"c"],["apply",["apply","f","a"],"b"]],
  ["pair-given-and-argument",["lambda","y",["pair","a","y"]],["lambda","y",["pair","y","a"]]],
  ["pair-successive-arguments",["lambda","x",["lambda","y",["pair","x","y"]]],
    ["lambda","x",["lambda","y",["pair","y","y"]]]],
  ["group-three-arguments",["lambda","x",["lambda","y",["lambda","z",["pair",["pair","x","y"],"z"]]]],
    ["lambda","x",["lambda","y",["lambda","z",["pair",["pair","x","z"],"y"]]]]],
  ["make-reversed-pair",["pair","b","a"],["pair","a","b"]],
  ["pair-with-whole-pair",["pair","p","c"],["pair",["fst","p"],"c"]],
  ["make-nested-pair",["pair",["pair","a","b"],"c"],["pair","a",["pair","b","c"]]],
  ["project-nested-pair",["snd",["fst","p"]],["fst",["fst","p"]]],
  ["chain-fallible-step",["cases","s",["lambda","e",["inl","e"]],"f"],"s"],
  ["extract-value-with-continuation",["apply",["inst","run"],["lambda","a","a"]],["inst","run"]],
  ["choose-equal-witness",["lambda","x",["witness","x",["refl","x"]]],["lambda","x",["refl","x"]]],
  ["refute-universal-equal-witness",
    ["lambda","s",["openWitness","s",["lambda","y",["lambda","h",["apply","apart",
      ["rewrite",["apply","h","a"],["apply","h","b"]]]]]]],
    ["lambda","s",["apply","apart",["refl","a"]]]],
  ["thread-ticket-state",["pair",["fst",firstIssue],["fst",secondIssue(["snd",firstIssue])]],
    ["pair",["fst",firstIssue],["fst",secondIssue("start")]]],
  ["alternate-parity-tags",["induction",["inl","evenZero"],parityStep],
    ["induction",["inr","evenZero"],parityStep]]
]){
  test("chapter proof · "+id,()=>{
    const p=Kata.puzzlesById.get(id);
    const check=t=>inspect(proofTree(t,p.assumptions),p.type,null,p.assumptions);
    const proof=checkModelBoard(p,proofTree(solution,p.assumptions));
    assert.equal(proof.ok,true,proof.error);
    assert.equal(check(mistake).ok,false);
  });
}
test("case branch names follow the argument type even on an existing nested proof",()=>{
  const lesson=puzzles[32],term=["cases","s",["lambda","x",["cases","x",
    ["lambda","z",["inl","z"]],["lambda","f",["inr",["inl","f"]]]]],["lambda","y",["inr",["inr","y"]]]];
  const g=proofTree(term,lesson.assumptions),check=()=>inspect(g,lesson.type,null,lesson.assumptions);
  assert.equal(E.nameArguments(g,check().params,lesson.assumptions),true);
  assert.equal(check().term,"case(s, λt. case(t, λa. inl(a), λb. inr(inl(b))), λc. inr(inr(c)))");
  assert.equal(E.nameArguments(g,check().params,lesson.assumptions),false);
  assert.equal(check().ok,true);
});

test("names follow inferred types for ordinary functions and late placement",()=>{
  const level=38,lesson=puzzles[level],g=E.blank();
  const check=()=>inspect(g,lesson.type,null,lesson.assumptions);
  const outer=E.place(g,{op:"lambda"},bench(null),level);
  assert.equal(E.nameArguments(g,check().params,lesson.assumptions),false);
  assert.equal(E.get(g,outer).label,"x");
  E.place(g,{id:outer},bodySlot(null),level);
  E.nameArguments(g,check().params,lesson.assumptions);
  assert.equal(E.get(g,outer).label,"n");
  const sumPair=E.starter(0);
  E.place(sumPair,{op:"lambda"},bodySlot(null),0);
  E.nameArguments(sumPair,inspect(sumPair,puzzles[0].type,null).params,[]);
  assert.equal(E.get(sumPair,sumPair.root).label,"p");
});

test("an unconstrained argument returns to its provisional name and keeps its references",()=>{
  const g=E.blank(),fn=E.place(g,{op:"lambda"},bodySlot(null),1);
  const arg=E.place(g,{op:"variable",bind:fn},bodySlot(fn),1);
  const assumptions=[{label:"x",type:"D"}],goal={tag:"arr",a:"B",b:"B"};
  function rename(){
    const result=inspect(g,goal,null,assumptions);
    return E.nameArguments(g,result.params,assumptions,result.binderNames);
  }
  assert.equal(rename(),true);
  assert.equal(E.get(g,fn).label,"b");
  assert.equal(E.nameArguments(g,new Map(),assumptions),false);
  E.place(g,{id:fn},bench(null),1);
  assert.equal(rename(),true);
  assert.equal(E.get(g,fn).label,"y");
  assert.equal(E.get(g,arg).bind,fn);
  assert.equal(rename(),false);
  E.place(g,{id:fn},bodySlot(null),1);
  assert.equal(rename(),true);
  assert.equal(inspect(g,goal,null,assumptions).term,"λb. b");
});

test("sibling and nested binders have distinct names throughout the board",()=>{
  const g=proofTree(["pair",["lambda","lhs","lhs"],["lambda","rhs",["lambda","inner","rhs"]]],[]);
  const [l,r,inner]=g.nodes.filter(n=>n.op==="lambda");
  const params=new Map([l,r,inner].map(n=>[n.id,"A"]));
  E.nameArguments(g,params,[]);
  assert.deepEqual([l.label,r.label,inner.label],["a","a′","a′′"]);
  assert.equal(inspect(g,null).term,"⟨λa. a, λa′. λa′′. a′⟩");
  E.nameArguments(g,params,[{label:"a",type:"A"}]);
  assert.deepEqual([l.label,r.label,inner.label],["a′","a′′","a′′′"]);
});

test("case binders follow proof order even when the right branch was built first and copied",()=>{
  const level=17,p=puzzles[level],g=E.blank();
  const trayFn=E.place(g,{op:"lambda"},bench(null),level);
  const cases=E.place(g,{op:"cases"},bodySlot(null),level);
  E.place(g,{op:"given",given:"s"},cell(cases,0),level);
  const right=E.place(g,{op:"lambda"},cell(cases,2),level);
  E.place(g,{op:"variable",bind:right},bodySlot(right),level);
  E.place(g,{id:right,copy:true},cell(cases,1),level);
  // A previously inferred workbench name must not take priority over the proof.
  E.get(g,trayFn).label="a";
  const check=()=>inspect(g,p.type,null,p.assumptions);
  assert.ok(E.nameArguments(g,check().params,p.assumptions));
  assert.equal(check().term,"case(s, λa. a, λa′. a′)");
  assert.ok(check().ok);
  assert.equal(E.nameArguments(g,check().params,p.assumptions),false);
  const names=g.nodes.filter(n=>n.op==="lambda").map(n=>n.label);
  assert.equal(new Set(names).size,names.length);
});

test("a workbench function keeps the B inferred from its body while editing it",()=>{
  const g=proofTree(["lambda","x",["apply","m","x"]],[{label:"m"}]);
  const fn=E.get(g,g.root),arg=g.nodes.find(n=>n.bind===fn.id);
  g.root=null;
  const assumptions=[{label:"m",type:{tag:"arr",a:"B",b:"⊥"}}];
  for(const room of [fn.id,null,fn.id]){
    const check=inspect(g,"A",room,assumptions);
    assert.equal(Kata.show(check.params.get(fn.id)),"B");
    assert.equal(Kata.show(check.labels.get(arg.id)),"B");
    E.nameArguments(g,check.params,assumptions);
    assert.equal(fn.label,"b");
    E.nameArguments(g,check.params,[...assumptions,{label:"b",type:"B"}]);
    assert.equal(fn.label,"b′");
  }
});

// Enumerate the source language before running either implementation. In
// particular, JavaScript rejection must never filter out a reference input.
test("independent Lean verdicts agree with JavaScript on small scoped boards",t=>{
  const given=[{label:"a",type:"A"},{label:"f",type:{tag:"arr",a:"A",b:"B"}},
    {label:"p",type:{tag:"prod",a:"A",b:"B"}}];
  const goals=["A","B",given[1].type,given[2].type,{tag:"arr",a:"A",b:"A"},
    {tag:"arr",a:given[1].type,b:"B"}];
  function* terms(size,locals){
    if(size===1){
      yield* given.map(h=>h.label);
      yield* locals;
      return;
    }
    const binder="x"+locals.length;
    for(const body of terms(size-1,[...locals,binder])) yield ["lambda",binder,body];
    for(const operand of terms(size-1,locals)){
      yield ["fst",operand];
      yield ["snd",operand];
    }
    for(let leftSize=1;leftSize<size-1;leftSize++)
      for(const left of terms(leftSize,locals))
        for(const right of terms(size-1-leftSize,locals)){
          yield ["apply",left,right];
          yield ["pair",left,right];
        }
  }
  const counts={accepted:0,rejected:0,undetermined:0};
  for(let size=1;size<=5;size++) for(const term of terms(size,[])){
    const board=proofTree(term,given),nodes=new Map(board.nodes.map(n=>[n.id,n]));
    for(const goal of goals){
      const verdict=KataReference(nodes,board.root,goal,given);
      assert.ok(Object.hasOwn(counts,verdict),verdict);
      counts[verdict]++;
      const js=inspect(board,goal,undefined,given);
      if(verdict!=="undetermined")
        assert.equal(js.ok,verdict==="accepted",JSON.stringify({term,goal,verdict,jsError:js.error}));
    }
  }
  assert.ok(counts.accepted>0 && counts.rejected>0 && counts.undetermined>0);
  t.diagnostic("Independent Lean verdicts: "+JSON.stringify(counts));
});

test("Lean and JavaScript agree on tags, branch domains and branch results",t=>{
  const arr=(a,b)=>({tag:"arr",a,b}), sum=(a,b)=>({tag:"sum",a,b});
  const choice=sum("A","B");
  const given=[{label:"a",type:"A"},{label:"b",type:"B"},{label:"s",type:choice},
    {label:"f",type:arr("A","C")},{label:"g",type:arr("B","C")},{label:"h",type:arr("B","D")}];
  const counts={accepted:0,rejected:0};
  function compare(term,goal,expected){
    const board=proofTree(term,given),nodes=new Map(board.nodes.map(n=>[n.id,n]));
    const message=JSON.stringify({term,goal});
    const ref=KataReference(nodes,board.root,goal,given);
    assert.equal(ref,expected ? "accepted" : "rejected",message);
    assert.equal(inspect(board,goal,null,given).ok,expected,message);
    counts[ref]++;
  }
  for(const tag of ["inl","inr"]) for(const atom of ["a","b"])
    for(const goal of [choice,sum("B","A"),sum("A","A"),"A"]){
      const side=tag==="inl" ? goal.a : goal.b;
      compare([tag,atom],goal,side===atom.toUpperCase());
    }
  const id=["lambda","x","x"];
  for(const left of ["f","g","a",id]) for(const right of ["f","g","h","b",id])
    for(const goal of ["A","B","C","D"]){
      const leftResult=left==="f" ? "C" : left===id ? "A" : undefined;
      const rightResult=right==="g" ? "C" : right==="h" ? "D" : right===id ? "B" : undefined;
      compare(["cases","s",left,right],goal,leftResult===goal && rightResult===goal);
    }
  compare(["cases","a","f","g"],"C",false);
  compare(["cases",["inl","a"],"f","g"],"C",true);
  // The reference cannot decide the self-application in isolation. The other cannot be a function.
  const unknown=["apply",["lambda","x",["apply","x","x"]],id];
  compare(["cases","s",unknown,"b"],"C",false);
  compare(["cases","s","a",unknown],"C",false);
  t.diagnostic("Independent sum verdicts: "+JSON.stringify(counts));
});

test("the independent reference derives unit and checks the premise of empty elimination",t=>{
  const given=[{label:"e",type:"⊥"},{label:"a",type:"A"},
    {label:"f",type:{tag:"arr",a:"A",b:"⊥"}}];
  const goals=["⊤","⊥","A",{tag:"arr",a:"A",b:"A"},{tag:"prod",a:"A",b:"⊤"},
    {tag:"sum",a:"⊥",b:"B"}];
  const counts={accepted:0,rejected:0};
  function compare(term,goal,expected){
    const board=proofTree(term,given),nodes=new Map(board.nodes.map(n=>[n.id,n]));
    const verdict=KataReference(nodes,board.root,goal,given);
    const message=JSON.stringify({term,goal,verdict});
    assert.equal(verdict,expected ? "accepted" : "rejected",message);
    const js=inspect(board,goal,null,given);
    assert.equal(js.ok,expected,message);
    if(expected) assert.equal(KataVerify(nodes,board.root,goal,given,js,true).status,"accepted",message);
    counts[verdict]++;
  }
  for(const goal of goals){
    compare(["unit"],goal,goal==="⊤");
    for(const premise of ["e",["apply","f","a"],["absurd","e"]])
      compare(["absurd",premise],goal,true);
    for(const premise of ["a",["unit"],["lambda","x","x"],["pair","e","e"]])
      compare(["absurd",premise],goal,false);
    // The result of absurd must be inferred as a function taking a unit.
    compare(["apply",["absurd","e"],["unit"]],goal,true);
  }
  compare(["lambda","x",["absurd","x"]],{tag:"arr",a:"⊥",b:"A"},true);
  compare(["lambda","x",["absurd","x"]],{tag:"arr",a:"⊤",b:"A"},false);
  t.diagnostic("Independent unit and Empty verdicts: "+JSON.stringify(counts));
});

test("an empty-elimination input keeps its expected type while editing",()=>{
  for(const premise of [null,["unit"],["absurd","e"]]){
    const given=[{label:"e",type:"⊥"}],board=proofTree(["absurd",premise],given);
    const nodes=new Map(board.nodes.map(n=>[n.id,n])),display=emptyDisplay();
    const errors=KataPreview(nodes,board.root,"A",given,display);
    assert.equal(display.ports.get(board.root)[0],"⊥");
    if(premise===null){
      assert.equal(KataReference(nodes,board.root,"A",given),"incomplete");
      assert.equal(display.labels.has(board.root),false);
      assert.deepEqual(errors,[]);
    }else if(premise[0]==="unit"){
      assert.equal(errors[0].reason,"mismatch");
      assert.deepEqual(errors[0].edge,{dest:board.root,i:0});
    }else{
      assert.equal(display.labels.get(board.root),"A");
      assert.deepEqual(errors,[]);
    }
  }
});

test("a hole, an unsupported rule and an inconclusive reference are distinct from rejection",()=>{
  const goal={tag:"arr",a:"A",b:"A"};
  const check=(term,want)=>{
    const board=proofTree(term,[]);
    return KataReference(new Map(board.nodes.map(n=>[n.id,n])),board.root,want,[]);
  };
  assert.equal(check(["lambda","x","x"],goal),"accepted");
  assert.equal(check(["lambda","x","x"],"A"),"rejected");
  assert.equal(check(["lambda","x",null],goal),"incomplete");
  assert.equal(check(["apply",["lambda","x","x"],["zero"]],goal),"rejected");
  assert.equal(check(["apply",["lambda","x",["inl","x"]],["zero"]],goal),"rejected");
  assert.equal(check(["apply",["lambda","x",["lambda","z","x"]],["zero"]],goal),"unsupported");
  const malformed=new Map([["bad",{op:"lambda",inputs:[null,null]}]]);
  assert.equal(KataReference(malformed,"bad",goal,[]),"invalid");
  const id=["lambda","y","y"];
  assert.equal(check(["apply",["lambda","x","x"],id],goal),"accepted");
  assert.equal(check(["apply",["lambda","x",["apply","x","x"]],id],goal),"undetermined");
});

test("Lean reconstructs higher-order and scoped package solutions without editor annotations",()=>{
  for(const id of ["map-package","select-compatible-pair","combine-hidden-packages"]){
    const slot=puzzles.findIndex(lesson=>lesson?.id===id),lesson=puzzles[slot];
    const board=proofTree(addedProofs[slot-10],lesson.assumptions);
    assert.equal(KataReference(new Map(board.nodes.map(n=>[n.id,n])),board.root,lesson.type,lesson.assumptions),"accepted",id);
  }
});

test("independent universal judgments agree on shared witnesses and binder scope",t=>{
  const x={tag:"bound",id:"outer",name:"X"},y={tag:"bound",id:"inner",name:"X"};
  const arr=(a,b)=>({tag:"arr",a,b}),prod=(a,b)=>({tag:"prod",a,b}),all=(param,body)=>({tag:"forall",param,body});
  const counts={accepted:0,rejected:0};
  function compare(term,goal,given,accepted){
    const board=proofTree(term,given),nodes=new Map(board.nodes.map(n=>[n.id,n]));
    const ref=KataReference(nodes,board.root,goal,given),js=inspect(board,goal,null,given);
    const message=JSON.stringify({term,goal,given,ref,jsError:js.error});
    assert.equal(ref,accepted ? "accepted" : "rejected",message);
    assert.equal(js.ok,accepted,message);
    if(accepted) assert.equal(KataVerify(nodes,board.root,goal,given,js,true).status,"accepted",message);
    counts[ref]++;
  }
  const id=all(x,arr(x,x));
  const given=[{label:"f",type:id},{label:"a",type:"A"},{label:"b",type:"B"}];
  for(const a of ["A","B","⊤"]) for(const b of ["A","B","⊤"]){
    compare(["inst","f"],arr(a,b),given,a===b);
    compare(["apply",["inst","f"],a==="⊤" ? ["unit"] : a.toLowerCase()],b,given,a===b);
  }
  compare(["pair",["apply",["inst","f"],"a"],["apply",["inst","f"],"b"]],prod("A","B"),given,true);
  compare(["poly",["lambda","v","v"]],id,[],true);
  compare(["poly",["lambda","v","a"]],id,given,false);
  compare(["poly","a"],"A",given,false);
  compare(["inst","a"],"A",given,false);
  for(const [family,target,accepted] of [
    ["A","A",true],["A","B",false],
    [all(y,prod(x,y)),all(y,prod("A",y)),true],
    [all(y,x),all(y,y),false]
  ]) compare(["inst","u"],target,[{label:"u",type:all(x,family)}],accepted);
  compare(["poly",["poly",["lambda","v","v"]]],all(x,all(y,arr(x,y))),[],false);
  t.diagnostic("Independent universal verdicts: "+JSON.stringify(counts));
});

test("a specialization supplies the type of a quantified argument or of both case branches",()=>{
  for(const id of ["decode-hidden-package","choose-polymorphic-branch"]){
    const slot=puzzles.findIndex(p=>p?.id===id),lesson=puzzles[slot];
    const board=proofTree(addedProofs[slot-10],lesson.assumptions);
    const nodes=new Map(board.nodes.map(n=>[n.id,n]));
    assert.equal(KataReference(nodes,board.root,lesson.type,lesson.assumptions),"accepted",id);
  }
});

test("independent witness checks agree on repeated, absent, and scoped type variables",t=>{
  const x={tag:"bound",id:1,name:"X"},y={tag:"bound",id:2,name:"Y"};
  const ex=(param,body)=>({tag:"exists",param,body}), arr=(a,b)=>({tag:"arr",a,b}),pair=(a,b)=>({tag:"prod",a,b});
  const families=[x,"A",arr(x,x),arr(x,"A"),pair(x,x),pair(x,"A"),pair("B",x),
    ex(y,pair(x,y)),ex(y,pair(y,x)),ex(y,y)];
  const inputs=["A","B",arr("A","A"),arr("A","B"),arr("B","A"),pair("A","B"),pair("B","B"),
    ex(y,pair("A",y)),ex(y,pair(y,"A")),ex(y,pair(y,y)),ex(y,y)];
  const counts={accepted:0,rejected:0};
  for(const family of families) for(const input of inputs){
    const goal=ex(x,family),given=[{label:"p",type:input}],board=proofTree(["pack","p"],given);
    const ref=KataReference(new Map(board.nodes.map(n=>[n.id,n])),board.root,goal,given);
    assert.ok(Object.hasOwn(counts,ref),ref);
    counts[ref]++;
    const js=inspect(board,goal,undefined,given);
    assert.equal(js.ok,ref==="accepted",JSON.stringify({input,goal,ref,jsError:js.error}));
  }
  const given=[{label:"s",type:ex(x,x)}],open=proofTree(["unpack","s",["lambda","p","p"]],given);
  assert.equal(KataReference(new Map(open.nodes.map(n=>[n.id,n])),open.root,"A",given),"rejected");
  assert.equal(inspect(open,"A",undefined,given).ok,false);
  t.diagnostic("Independent package verdicts: "+JSON.stringify(counts));
});

test("opening packages preserves the distinction between a local payload and an outside result",t=>{
  const x={tag:"bound",id:1,name:"X"};
  const ex=body=>({tag:"exists",param:x,body}), pair=(a,b)=>({tag:"prod",a,b}), arr=(a,b)=>({tag:"arr",a,b});
  const sources=[ex(x),ex("A"),ex(pair(x,"A")),ex(pair("B",x)),ex(arr(x,"A")),"A"];
  const goals=["A","B",pair("B","A"),arr("B","A"),ex(x),ex(pair(x,"A"))];
  const bodies=["p","a",["fst","p"],["snd","p"],["apply","p","a"],["pair","p","a"],
    ["pack","p"],["lambda","z","p"]];
  const counts={accepted:0,rejected:0};
  for(const source of sources) for(const body of bodies){
    const given=[{label:"s",type:source},{label:"a",type:"A"}];
    const board=proofTree(["unpack","s",["lambda","p",body]],given);
    const nodes=new Map(board.nodes.map(n=>[n.id,n]));
    for(const goal of goals){
      const ref=KataReference(nodes,board.root,goal,given);
      assert.ok(Object.hasOwn(counts,ref),JSON.stringify({source,body,goal,ref}));
      counts[ref]++;
      const js=inspect(board,goal,undefined,given);
      assert.equal(js.ok,ref==="accepted",JSON.stringify({source,body,goal,ref,jsError:js.error}));
    }
  }
  t.diagnostic("Independent unpack verdicts: "+JSON.stringify(counts));
});

test("the Lean checker validates proposed annotations for an ambiguous application",()=>{
  const goal={tag:"arr",a:"A",b:"A"};
  const graph=proofTree(["apply",["lambda","x","x"],["lambda","y","y"]],[]);
  const proof=inspect(graph,goal,null,[]);
  assert.equal(KataVerify(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,goal,[],proof,true).status,"accepted");
  assert.equal(proof.ok,true);
});

test("the candidate checker reconstructs the erased sum annotations at the board boundary",()=>{
  const sum={tag:"sum",a:"A",b:"B"},given=[{label:"a",type:"A"},{label:"b",type:"B"},
    {label:"f",type:{tag:"arr",a:"A",b:"C"}},{label:"g",type:{tag:"arr",a:"B",b:"C"}}];
  for(const [tag,x] of [["inl","a"],["inr","b"]]){
    // The subject's missing summand is determined by the two functions.
    const board=proofTree(["cases",[tag,x],"f","g"],given);
    const nodes=new Map(board.nodes.map(n=>[n.id,n])),proof=inspect(board,"C",null,given);
    assert.equal(proof.ok,true);
    assert.equal(KataVerify(nodes,board.root,"C",given,proof,true).status,"accepted");
    const subject=nodes.get(board.root).inputs[0];
    proof.labels.set(subject,{...sum,a:"B",b:"A"});
    assert.equal(KataVerify(nodes,board.root,"C",given,proof,true).status,"rejected");
  }
});

test("dependent judgments compare the individual substituted in each family",t=>{
  const {assumptions}=Kata.puzzlesById.get("apply-predicate");
  const {type:sigma}=Kata.puzzlesById.get("make-dependent-pair");
  const {type:exchange,assumptions:relation}=Kata.puzzlesById.get("exchange-individuals");
  const object=name=>({tag:"object",id:"given/"+name,name});
  const predicate=(name,x)=>({tag:"indexed",name,args:[x]});
  const counts={accepted:0,rejected:0};
  function compare(term,goal,given,valid,reduceAddition=true){
    const board=proofTree(term,given),nodes=new Map(board.nodes.map(n=>[n.id,n]));
    const ref=KataReference(nodes,board.root,goal,given,reduceAddition);
    const js=inspect(board,goal,null,given,{reduceAddition});
    const message=JSON.stringify({term,goal,reduceAddition,ref,error:js.error});
    assert.equal(ref,valid ? "accepted" : "rejected",message);
    assert.equal(js.ok,valid,message);
    if(valid) assert.equal(KataVerify(nodes,board.root,goal,given,js,reduceAddition).status,"accepted",message);
    counts[ref]++;
  }
  for(const actual of ["a","b"]) for(const expected of ["a","b"]){
    const goal=predicate("P",object(expected));
    compare(["apply","h",actual],goal,assumptions,actual===expected);
    compare(["apply","h",["fst",["pair",actual,expected]]],goal,assumptions,actual===expected);
    compare(["witness",actual,["apply","h",expected]],sigma,assumptions,actual===expected);
    for(const name of ["P","Q"])
      compare(["apply","h",actual],predicate(name,object(expected)),assumptions,name==="P" && actual===expected);
  }
  for(const first of ["x","y"]) for(const second of ["x","y"]){
    const term=["lambda","y",["lambda","x",["apply",["apply","h",first],second]]];
    compare(term,exchange,relation,first==="x" && second==="y");
  }
  const pkg=[...assumptions,{label:"s",type:sigma}];
  compare(["openWitness","s",["lambda","x",["lambda","p",["witness","x","p"]]]],sigma,pkg,true);
  compare(["openWitness","s",["lambda","x",["lambda","p","p"]]],predicate("P",object("a")),pkg,false);
  compare(["apply","h",["zero"]],predicate("P",object("a")),assumptions,false);
  const arithmetic=Kata.puzzlesById.get("peano-one-plus-one");
  for(const reduce of [true,false])
    compare(["refl",["succ",["succ",["zero"]]]],arithmetic.type,arithmetic.assumptions,reduce,reduce);
  t.diagnostic("Independent dependent verdicts: "+JSON.stringify(counts));
});

test("immediate lambdas check their abstract body, then substitute the actual dependent index",t=>{
  const {assumptions}=Kata.puzzlesById.get("apply-predicate");
  const object=name=>({tag:"object",id:"given/"+name,name});
  const p=x=>({tag:"indexed",name:"P",args:[x]});
  const app=(f,x)=>["apply",f,x], lam=(x,b)=>["lambda",x,b];
  const args=["a","b"],counts={accepted:0,rejected:0};
  function compare(term,goal,given,ok){
    const board=proofTree(term,given),nodes=new Map(board.nodes.map(n=>[n.id,n]));
    const verdict=KataReference(nodes,board.root,goal,given),js=inspect(board,goal,null,given);
    const message=JSON.stringify({term,goal,verdict,jsError:js.error});
    assert.equal(verdict,ok ? "accepted" : "rejected",message);
    assert.equal(js.ok,ok,message);
    if(ok) assert.equal(KataVerify(nodes,board.root,goal,given,js,true).status,"accepted",message);
    counts[verdict]++;
  }
  for(const x of args) for(const y of args){
    const goal=p(object(y));
    compare(app(lam("z",app("h","z")),x),goal,assumptions,x===y);
    compare(app("h",app(lam("z","z"),x)),goal,assumptions,x===y);
    compare(app(lam("z",app("h",["fst","z"])),["pair",x,y]),goal,assumptions,x===y);
    compare(app(lam("z",app("h",["snd",["fst","z"]])),["pair",["pair",y,x],y]),goal,assumptions,x===y);
    compare(app(lam("e",app("h",["rewrite","e",x])),["refl",y]),goal,assumptions,x===y);
    compare(app(lam("z",app("h",app(lam("w","z"),y))),x),goal,assumptions,x===y);
  }
  const pa={label:"pa",type:p(object("a"))};
  const param={tag:"bound",id:"input",name:"x"};
  const k={label:"k",type:{tag:"pi",param,domain:"D",body:{tag:"arr",a:p(param),b:"D"}}};
  // p(a) is insufficient for an arbitrary z, even when the call later passes a.
  compare(app(lam("z",app(app("k","z"),"pa")),"a"),"D",[...assumptions,pa,k],false);
  compare(app(lam("z","a"),["apply","h",["zero"]]),"D",assumptions,false);
  compare(app(lam("z","a"),["unit"]),"D",assumptions,true);
  const {type,assumptions:relation}=Kata.puzzlesById.get("exchange-individuals");
  for(const ref of ["x","y"])
    compare(lam("y",lam("x",app(lam("z",app(app("h","z"),"y")),ref))),type,relation,ref==="x");
  const lesson=puzzles[74],id=lam("z","z");
  compare(app(id,lam("z",["witness","z",app("h","z")])),lesson.type,lesson.assumptions,true);
  compare(app(id,lam("z",["witness","z",["unit"]])),lesson.type,lesson.assumptions,false);
  t.diagnostic("Independent direct-lambda verdicts: "+JSON.stringify(counts));
});

test("sum and pair results of immediate dependent lambdas retain the abstract payload type",t=>{
  const {assumptions}=Kata.puzzlesById.get("apply-predicate");
  const obj=name=>({tag:"object",id:"given/"+name,name});
  const pred=x=>({tag:"indexed",name:"P",args:[x]});
  const sum=(a,b)=>({tag:"sum",a,b}), prod=(a,b)=>({tag:"prod",a,b});
  const app=(f,x)=>["apply",f,x], lam=(x,b)=>["lambda",x,b];
  const pa=pred(obj("a")),pb=pred(obj("b"));
  const given=[...assumptions,{label:"pa",type:pa}];
  const counts={accepted:0,rejected:0};
  function compare(term,goal,ok,ctx=given){
    const graph=proofTree(term,ctx),nodes=new Map(graph.nodes.map(n=>[n.id,n]));
    const ref=KataReference(nodes,graph.root,goal,ctx),js=inspect(graph,goal,null,ctx);
    const message=JSON.stringify({term,goal,ref,jsError:js.error});
    assert.equal(ref,ok ? "accepted" : "rejected",message);
    assert.equal(js.ok,ok,message);
    if(ok) assert.equal(KataVerify(nodes,graph.root,goal,ctx,js,true).status,"accepted",message);
    counts[ref]++;
  }
  for(const tag of ["inl","inr"]) for(const arg of ["a","b"]) for(const target of ["a","b"]){
    const payload=pred(obj(target)),goal=tag==="inl" ? sum(payload,pb) : sum(pa,payload);
    compare(app(lam("z",[tag,app("h","z")]),arg),goal,arg===target);
    compare(app(lam("z",[tag,"pa"]),arg),goal,target==="a");
  }
  const body=["pair",["inl",app("h","z")],["inr",["inl","pa"]]];
  for(const first of ["a","b"]) for(const last of ["a","b"])
    compare(app(lam("z",body),"b"),prod(sum(pred(obj(first)),pa),sum(pb,sum(pred(obj(last)),pb))),
      first==="b" && last==="a");
  const x={tag:"bound",id:"param",name:"x"};
  const nested={tag:"pi",param:x,domain:"D",body:sum(pred(x),pred(x))};
  compare(lam("x",app(lam("z",["inl",app("h","z")]),"x")),nested,true);
  compare(lam("x",app(lam("z",["inr","pa"]),"x")),nested,false);
  const k={label:"k",type:{tag:"pi",param:x,domain:"D",body:{tag:"arr",a:pred(x),b:"D"}}};
  compare(app(lam("z",["inl",app(app("k","z"),"pa")]),"a"),sum("D",pb),false,[...given,k]);
  compare(app(lam("z",["inr","pa"]),app("h",["zero"])),sum(pb,pa),false);
  const idx=(name,...args)=>({tag:"indexed",name,args});
  const consume={label:"consume",type:{tag:"pi",param:x,domain:sum(pa,pb),body:idx("Q",x)}};
  const tagged=app(lam("z",["inl",app("h","z")]),"a");
  for(const tag of ["inl","inr"])
    compare(app("consume",tagged),idx("Q",idx(tag,idx("apply",obj("h"),obj("a")))),tag==="inl",[...given,consume]);
  t.diagnostic("Independent tagged-result verdicts: "+JSON.stringify(counts));
});

test("dependent boards distinguish holes, bad references and unsupported arguments",()=>{
  const {type,assumptions}=Kata.puzzlesById.get("apply-predicate");
  function ref(board){return KataReference(new Map(board.nodes.map(n=>[n.id,n])),board.root,type,assumptions);}
  const tagged=proofTree(["apply",["lambda","z",["inl",null]],"a"],assumptions);
  assert.equal(ref(tagged),"incomplete");
  const tag=tagged.nodes.find(n=>n.op==="inl");
  tag.inputs[0]=tag.id;
  assert.equal(ref(tagged),"invalid");
  const redex=proofTree(["apply",["lambda","z","z"],null],assumptions);
  assert.equal(ref(redex),"incomplete");
  const fn=redex.nodes.find(n=>n.op==="lambda");
  redex.nodes[0].inputs[1]=fn.inputs[0]; // The bound variable escapes through the argument.
  assert.equal(ref(redex),"invalid");
  fn.inputs[0]=redex.root;
  assert.equal(ref(redex),"invalid");
  const board=proofTree(["apply","h",null],assumptions);
  assert.equal(ref(board),"incomplete");
  board.nodes[0].inputs[1]=board.root;
  assert.equal(ref(board),"invalid");
  assert.equal(ref(proofTree(["apply",["lambda","x","x"],"a"],assumptions)),"rejected");
  assert.equal(ref(proofTree(["apply",["lambda","x",["inl","x"]],"a"],assumptions)),"rejected");
  assert.equal(ref(proofTree(["apply",["lambda","x",["lambda","z","x"]],"a"],assumptions)),"unsupported");
});

test("the curriculum checker independently applies the lesson's addition setting",()=>{
  const {type}=Kata.puzzlesById.get("peano-one-plus-one");
  const graph=proofTree(["refl",["succ",["succ",["zero"]]]],[]);
  const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  const proof=inspect(graph,type,null,[],{reduceAddition:true});
  assert.equal(KataVerify(nodes,graph.root,type,[],proof,true).status,"accepted");
  const strict=KataVerify(nodes,graph.root,type,[],proof,false);
  assert.deepEqual(strict,{status:"rejected",checker:"curriculum"});
});

test("curriculum rules reject incorrect annotations even when the editor proposes a complete proof",()=>{
  const assumptions=[{label:"a",type:"D"},{label:"b",type:"D"}];
  const goal=Kata.puzzlesById.get("individual-reflexivity").type;
  const graph=proofTree(["refl","b"],assumptions);
  const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  const proposed=inspect(graph,goal,null,assumptions);
  proposed.ok=true;
  proposed.labels.set(graph.root,goal);
  const verdict=KataVerify(nodes,graph.root,goal,assumptions,proposed,true);
  assert.deepEqual(verdict,{status:"rejected",checker:"curriculum"});
});

function emptyDisplay() {
  return {labels:new Map(), ports:new Map(), params:new Map(), returns:new Map(), typeArguments:new Map()};
}

test("Lean supplies binder types, the projection error and the opposite hole without JS inference maps",()=>{
  const {type,assumptions}=Kata.puzzlesById.get("reuse-hidden-value");
  const wrong=["apply",["snd",["fst","p"]],["fst","p"]];
  const graph=proofTree(["unpack","s",["lambda","p",["pair",wrong,null]]],assumptions);
  const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  const display=emptyDisplay();
  const problems=KataPreview(nodes,graph.root,type,assumptions,display);
  const id=op=>graph.nodes.find(n=>n.op===op).id;
  assert.deepEqual(problems.map(p=>p.edge),[{dest:id("snd"),i:0}]);
  assert.match(problems[0].message,/型 X/);
  const param=display.params.get(id("lambda"));
  assert.equal(Kata.show(param),"X × ((X → A) × (X → B))");
  assert.equal(display.ports.get(id("pair"))[1],"B");
  assert.equal(Kata.show(display.returns.get(id("lambda"))),"A × B");
  for(const ref of graph.nodes.filter(n=>n.op==="variable")){
    assert.equal(display.labels.get(ref.id).a,param.a);
  }
});

test("observing an application with an unknown argument preserves the body goal",()=>{
  const graph=proofTree(["apply",["lambda","x",["pair",null,null]],null],[]);
  const display=emptyDisplay();
  KataPreview(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,{tag:"prod",a:"A",b:"B"},[],display);
  const fn=graph.nodes.find(n=>n.op==="lambda");
  assert.equal(display.params.has(fn.id),false);
  assert.equal(Kata.show(display.returns.get(fn.id)),"A × B");
  assert.deepEqual(display.ports.get(fn.inputs[0]),["A","B"]);
});

test("Lean determines both branch types even with an error in the first branch",()=>{
  const type={tag:"prod",a:"A",b:"B"}, sum={tag:"sum",a:"A",b:"C"};
  const given=[{label:"s",type:sum}];
  const graph=proofTree(["cases","s",["lambda","v",["pair",["snd","v"],null]],null],given);
  const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  const display=emptyDisplay();
  const errors=KataPreview(nodes,graph.root,type,given,display);
  const pair=graph.nodes.find(n=>n.op==="pair");
  assert.deepEqual(display.ports.get(graph.root).slice(1),[{tag:"arr",a:"A",b:type},{tag:"arr",a:"C",b:type}]);
  assert.equal(display.params.get(graph.nodes.find(n=>n.op==="lambda").id),"A");
  assert.equal(display.ports.get(pair.id)[1],"B");
  assert.deepEqual(errors.map(p=>p.edge),[{dest:pair.inputs[0],i:0}]);
});

test("Lean recovers a missing case input from both branches before and after a result-type error",()=>{
  const {assumptions,type}=Kata.puzzlesById.get("merge-branches");
  const sum=assumptions.find(a=>a.label==="s").type;
  const graph=proofTree(["cases",null,"f","g"],assumptions);
  const nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  for(const goal of [type,null]){
    const display=emptyDisplay();
    assert.deepEqual(KataPreview(nodes,graph.root,goal,assumptions,display),[]);
    assert.deepEqual(display.ports.get(graph.root)[0],sum);
    assert.equal(display.labels.has(graph.root),false);
  }
  const changed=assumptions.map(a=>a.label==="g"?{...a,type:{...a.type,b:"D"}}:a);
  const display=emptyDisplay(), errors=KataPreview(nodes,graph.root,type,changed,display);
  assert.deepEqual(display.ports.get(graph.root)[0],sum);
  assert.deepEqual(errors.map(e=>[e.reason,e.edge]),[["mismatch",{dest:graph.root,i:2}]]);
  const game=inspect(graph,type,undefined,changed);
  assert.equal(Kata.show(game.ports.get(graph.root)[0]),Kata.show(display.ports.get(graph.root)[0]));
  assert.deepEqual(game.problems.map(p=>[p.node,p.edge]),errors.map(p=>[p.node,p.edge]));
  const loose=emptyDisplay();
  const conflict=KataPreview(nodes,graph.root,null,changed,loose);
  assert.deepEqual(loose.ports.get(graph.root)[0],sum);
  assert.deepEqual(conflict.map(e=>[e.reason,e.node,e.edge]),[["branchResults",nodes.get(graph.root).inputs[2],{dest:graph.root,i:2}]]);
  assert.match(conflict[0].message,/左の枝は C、右の枝は D/);
  graph.nodes.push({id:"answer",op:"given",given:"s",scope:null,inputs:[]});
  graph.root="answer";
  const scratch=inspect(graph,sum,null,changed);
  assert.equal(scratch.ok,true);
  assert.deepEqual(scratch.scratchProblems.map(p=>[p.node,p.edge]),conflict.map(p=>[p.node,p.edge]));
  assert.equal(Kata.show(scratch.ports.get(conflict[0].edge.dest)[0]),Kata.show(sum));
  assert.match(scratch.scratchProblems[0].message,/左の枝は C、右の枝は D/);
});

test("Lean takes case domains from projections and leaves an undetermined sum open",()=>{
  const given=[{label:"p",type:{tag:"prod",a:{tag:"arr",a:"A",b:"C"},b:{tag:"arr",a:"B",b:"C"}}}];
  for(const [right,target,reasons] of [
    [["snd","p"],"A ⊕ B",[]],
    [null,"A ⊕ ?",[]],
    ["p","A ⊕ ?",["expectedFunction"]]
  ]){
    const graph=proofTree(["cases",null,["fst","p"],right],given);
    const display=emptyDisplay();
    const errors=KataPreview(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,"C",given,display);
    assert.equal(Kata.show(display.ports.get(graph.root)[0]),target);
    assert.deepEqual(errors.map(e=>e.reason),reasons);
    if(errors.length) assert.deepEqual(errors[0].edge,{dest:graph.root,i:2});
  }
});

test("a missing case input retains exactly the available branch domains in Lean",()=>{
  const {assumptions,type}=Kata.puzzlesById.get("merge-branches");
  for(const [left,right,expected] of [
    [null,null,"? ⊕ ?"], ["f",null,"A ⊕ ?"], [null,"g","? ⊕ B"], ["f","g","A ⊕ B"]
  ]){
    const graph=proofTree(["cases",null,left,right],assumptions);
    const display=emptyDisplay();
    const errors=KataPreview(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,type,assumptions,display);
    assert.deepEqual(errors,[]);
    const input=display.ports.get(graph.root)[0];
    assert.equal(Kata.show(input),expected);
    assert.equal(display.labels.has(graph.root),false);
    if(!left && !right) assert.notEqual(input.a,input.b);
  }
});

test("Lean infers a branch domain from a call in its body and updates the missing sum input",()=>{
  const {assumptions,type}=Kata.puzzlesById.get("merge-branches");
  const graph=proofTree(["cases",null,"f",["lambda","v",["apply","g","v"]]],assumptions);
  const display=emptyDisplay();
  KataPreview(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,type,assumptions,display);
  assert.equal(Kata.show(display.ports.get(graph.root)[0]),"A ⊕ B");
  const fn=graph.nodes.find(n=>n.op==="lambda");
  assert.equal(display.params.get(fn.id),"B");
  assert.equal(Kata.show(display.labels.get(fn.id)),"B → C");
  const proof=inspect(graph,type,null,assumptions);
  assert.equal(Kata.show(proof.ports.get(graph.root)[0]),"A ⊕ B");
  assert.equal(proof.ok,false);
});

test("an existing binder hint wins and conflicting uses identify the offending argument",()=>{
  const given=["A","B"].map((a,i)=>({label:i?"g":"f",type:{tag:"arr",a,b:"C"}}));
  const graph=proofTree(["lambda","x",["pair",["apply","f","x"],["apply","g","x"]]],given);
  const nodes=new Map(graph.nodes.map(n=>[n.id,n])), calls=graph.nodes.filter(n=>n.op==="apply");
  for(const [goal,expected,bad] of [
    [null,"A",calls[1]],
    [{tag:"arr",a:"B",b:{tag:"prod",a:"C",b:"C"}},"B",calls[0]]
  ]){
    const display=emptyDisplay(), errors=KataPreview(nodes,graph.root,goal,given,display);
    assert.equal(display.params.get(graph.root),expected);
    assert.deepEqual(errors.map(e=>[e.reason,e.node,e.edge]),[["mismatch",bad.inputs[1],{dest:bad.id,i:1}]]);
    for(const n of graph.nodes.filter(n=>n.op==="variable")) assert.equal(display.labels.get(n.id),expected);
  }
});

test("binder inference distinguishes shadows from captures under a nested lambda",()=>{
  const given=[{label:"g",type:{tag:"arr",a:"B",b:"C"}}];
  for(const [inner,outerType,innerType] of [["x",undefined,"B"],["y","B",undefined]]){
    const graph=proofTree(["lambda","x",["lambda",inner,["apply","g","x"]]],given);
    const display=emptyDisplay();
    assert.deepEqual(KataPreview(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,null,given,display),[]);
    const [outerFn,innerFn]=graph.nodes.filter(n=>n.op==="lambda");
    assert.equal(display.params.get(outerFn.id),outerType);
    assert.equal(display.params.get(innerFn.id),innerType);
  }
});

test("only an outer type can constrain a lambda argument from inside an opened package",()=>{
  const param={tag:"bound",name:"X",id:1};
  for(const [domain,outside] of [[param,undefined],["A","A"]]){
    const given=[{label:"s",type:{tag:"exists",param,body:{tag:"arr",a:domain,b:"C"}}}];
    const graph=proofTree(["lambda","x",["unpack","s",["lambda","p",["apply","p","x"]]]],given);
    const display=emptyDisplay();
    KataPreview(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,null,given,display);
    assert.equal(display.params.get(graph.root),outside);
    const call=graph.nodes.find(n=>n.op==="apply");
    assert.equal(Kata.show(display.ports.get(call.id)[1]),outside??"X");
  }
});

test("shared constraints infer both sum domains through nested lambda applications",()=>{
  const {assumptions,type}=Kata.puzzlesById.get("merge-branches");
  const body=["apply",["lambda","y",["apply","g","y"]],"v"];
  const graph=proofTree(["cases",null,"f",["lambda","v",body]],assumptions);
  const display=emptyDisplay();
  KataPreview(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,type,assumptions,display);
  assert.equal(Kata.show(display.ports.get(graph.root)[0]),"A ⊕ B");
  assert.equal(Kata.show(inspect(graph,type,null,assumptions).ports.get(graph.root)[0]),"A ⊕ B");
});

test("Lean propagates nested sum goals through both tags and scopes branch arguments separately",()=>{
  const sum=(a,b)=>({tag:"sum",a,b});
  const given=[{label:"s",type:sum("A","B")}], goal=sum(sum("B","C"),"A");
  const board=proofTree(["cases","s",["lambda","x",["inr","x"]],["lambda","x",["inl",["inl",null]]]],given);
  const display=emptyDisplay(), nodes=new Map(board.nodes.map(n=>[n.id,n]));
  assert.deepEqual(KataPreview(nodes,board.root,goal,given,display),[]);
  const [left,right]=board.nodes.filter(n=>n.op==="lambda");
  assert.equal(display.params.get(left.id),"A");
  assert.equal(display.params.get(right.id),"B");
  assert.deepEqual(display.labels.get(left.inputs[0]),goal);
  const inner=nodes.get(right.inputs[0]).inputs[0];
  assert.deepEqual(display.ports.get(inner),["B"]);
  nodes.get(inner).op="inr";
  KataPreview(nodes,board.root,goal,given,display);
  assert.deepEqual(display.ports.get(inner),["C"]);
});

test("Lean locates sum shape errors and preserves a branch result when its binder is unknown",()=>{
  const given=[{label:"a",type:"A"}], display=emptyDisplay();
  const board=proofTree(["cases","a",["lambda","x",["inl",null]],["lambda","y",null]],given);
  const nodes=new Map(board.nodes.map(n=>[n.id,n]));
  const errors=KataPreview(nodes,board.root,"R",given,display);
  const [left,right]=board.nodes.filter(n=>n.op==="lambda");
  assert.deepEqual(errors.map(e=>[e.reason,e.edge]),[
    ["expectedSum",{dest:board.root,i:0}],["expectedSum",{dest:left.id,i:0}]
  ]);
  assert.equal(display.params.has(right.id),false);
  assert.deepEqual(display.ports.get(right.id),["R"]);
});

test("separate failures on the workbench stay local to the workbench",()=>{
  const givens=[{label:"a",type:"A"}], graph=proofTree(["pair",["fst","a"],["snd","a"]],givens);
  graph.nodes.push({id:"answer",op:"given",given:"a",scope:null,inputs:[]});
  graph.root="answer";
  const proof=inspect(graph,"A",null,givens);
  assert.equal(proof.ok,true);
  assert.deepEqual(proof.problems,[]);
  const slots=graph.nodes.filter(n=>["fst","snd"].includes(n.op)).map(n=>({dest:n.id,i:0}));
  assert.deepEqual(proof.scratchProblems.map(p=>p.edge),slots);
  assert.ok(proof.scratchProblems.every(p=>p.message.includes("型 A")));
});

test("an invalid projection in an unpack handler preserves the type supplied by the package",()=>{
  const {type,assumptions}=Kata.puzzlesById.get("reuse-hidden-value");
  function edit(body){
    const graph=proofTree(["unpack","s",["lambda","p",body]],assumptions);
    const fn=graph.nodes.find(n=>n.op==="lambda");
    return {graph,fn,proof:inspect(graph,type,fn.id,assumptions)};
  }
  const empty=edit(null);
  const expected=Kata.show(empty.proof.params.get(empty.fn.id));
  assert.equal(expected,"X × ((X → A) × (X → B))");
  const wrong=["apply",["snd",["fst","p"]],["fst","p"]];
  const {graph,fn,proof}=edit(["pair",wrong,null]);
  const projection=graph.nodes.find(n=>n.op==="snd");
  const reference=KataVerify(new Map(graph.nodes.map(n=>[n.id,n])),graph.root,type,assumptions,proof,true);
  assert.equal(reference.reason,"expectedPair");
  assert.deepEqual(reference.edge,{dest:projection.id,i:0});
  assert.equal(Kata.show(proof.params.get(fn.id)),expected);
  for(const ref of graph.nodes.filter(n=>n.op==="variable")){
    assert.equal(Kata.show(proof.labels.get(ref.id)),expected);
  }
  assert.equal(proof.ok,false);
  assert.equal(proof.holes,1);
  assert.deepEqual(proof.problems.map(p=>p.edge),[{dest:projection.id,i:0}]);
  const use=op=>["apply",[op,["snd","p"]],["fst","p"]];
  assert.ok(edit(["pair",use("fst"),use("snd")]).proof.ok);
});
test("unpacking requires a package and a result independent of its hidden type",()=>{
  const {assumptions,type}=puzzles[46];
  const check=(tree,goal=null)=>inspect(proofTree(tree,assumptions),goal,null,assumptions);
  const open=(pkg,name,body)=>["unpack",pkg,["lambda",name,body]];
  assert.match(check(open(["unit"],"q",["unit"])).error,/存在型/);
  assert.match(check(open("p","q",["fst","q"])).error,/外に出て/);
  assert.match(check(open("p","q",["lambda","x",["fst","q"]])).error,/外に出て/);
  const captured=["lambda","f",open("p","q",["apply","f",["fst","q"]])];
  assert.match(check(captured).error,/外に出て/);
  const mixed=open("p","q",open("p","r",["apply",["snd","q"],["fst","r"]]));
  assert.equal(check(mixed,type).ok,false);
  const deferred=["apply",["lambda","z",open("z","q",["apply",["snd","q"],["fst","q"]])],"p"];
  assert.equal(check(deferred,type).ok,true);
  const partial=check(["unpack","p",null],type);
  assert.equal(partial.ok,false);assert.equal(partial.holes,1);
  assert.equal(Kata.show(partial.ports.get("t0")[1]),"(X × (X → A)) → A");
  assert.equal(Kata.sequent(puzzles[46],true),"∃ X : Prop, X ∧ (X → A) ⊢ A");
});
test("an unfinished expression defers unresolved quantifiers but reports known mismatches",()=>{
  const {type,assumptions}=puzzles[50];
  const check=left=>inspect(proofTree(["pair",left,null],assumptions),type,null,assumptions);
  const partial=check(["apply",["inst",null],"f"]);
  assert.equal(partial.ok,false);assert.equal(partial.holes,2);
  assert.deepEqual(partial.problems,[]);
  assert.match(check(["inst","f"]).error,/全称型が必要/);
  assert.deepEqual(check(["apply",["inst","run"],"f"]).problems,[]);

  const graph=proofTree(["lambda","x",["inst","x"]],[]);
  assert.match(inspect(graph,null).error,/全称型がまだ決まっていません/);
});
test("the workbench defers unknown quantified types but flags known mismatches",()=>{
  const g=E.blank();
  E.place(g,{op:"pair"},bodySlot(null),50);
  const bad=E.place(g,{op:"inst"},bench(null),50);
  E.place(g,{op:"given",given:"f"},cell(bad,0),50);
  const fn=E.place(g,{op:"lambda"},bench(null),50);
  const inst=E.place(g,{op:"inst"},bodySlot(fn),50);
  E.place(g,{op:"variable",bind:fn},cell(inst,0),50);
  const {type,assumptions}=puzzles[50],proof=inspect(g,type,null,assumptions);
  assert.equal(proof.holes,2);
  assert.deepEqual(proof.problems,[]);
  assert.deepEqual(proof.scratchProblems.map(p=>p.node),[bad]);
  assert.match(proof.scratchProblems[0].message,/全称型が必要/);
});
test("a dependent pair on the workbench waits for the destination type",()=>{
  const level=58,{type,assumptions}=puzzles[level],g=E.blank();
  const pair=E.place(g,{op:"witness"},bench(null),level);
  E.place(g,{op:"given",given:"b"},cell(pair,0),level);
  E.place(g,{op:"given",given:"q"},cell(pair,1),level);
  const check=()=>inspect(g,type,null,assumptions);
  const preview=check();
  assert.deepEqual(preview.scratchProblems,[]);
  assert.equal(Kata.show(preview.labels.get(pair)),"?");
  E.place(g,{id:pair},bodySlot(null),level);
  assert.equal(check().ok,true);
});
test("packing and specialization infer independent witnesses and print them",()=>{
  const check=(id,tree)=>{const p=puzzles[id];return inspect(proofTree(tree,p.assumptions),p.type,null,p.assumptions);};
  assert.equal(check(47,["pack",["pair","a","f"]]).term,"pack[A](⟨a, f⟩)");
  const pair=["pair",["apply",["inst","run"],"f"],["apply",["inst","run"],"g"]];
  assert.equal(check(50,pair).term,"⟨inst[B](run) f, inst[C](run) g⟩");
  assert.equal(check(47,["pack",["pair","f","f"]]).ok,false);
  assert.match(check(49,["inst","f"]).error,/全称型/);
  const any={tag:"exists",param:puzzles[47].type.param,body:puzzles[47].type.param};
  const packed=inspect(proofTree(["pack",["lambda","x","x"]],[]),any);
  assert.equal(packed.ok,true);assert.equal(packed.term,"pack[Unit → Unit](λx. x)");
});
test("universal introduction keeps its type arbitrary and scoped",()=>{
  const goal=puzzles[52].type,assumptions=[{label:"a",type:"A"}];
  const check=tree=>inspect(proofTree(tree,assumptions),goal,null,assumptions);
  assert.equal(check(["poly",["lambda","x","x"]]).term,"ΛX. λx. x");
  assert.equal(check(["poly",["lambda","x","a"]]).ok,false);
  assert.equal(check(["lambda","x","x"]).ok,false);
  const arbitrary={...goal,body:goal.param};
  const bad=["lambda","outer",["poly","outer"]];
  assert.match(inspect(proofTree(bad,[]),{tag:"arr",a:{tag:"var",link:null},b:arbitrary}).error,/外に出て/);
  assert.equal(Kata.sequent(puzzles[49],true),"∀ X : Prop, (A → X) → X, A → B ⊢ B");
});
test("Lean keeps both binders of a polymorphic swap distinct through a wrong projection and a hole",()=>{
  const {type}=Kata.puzzlesById.get("polymorphic-swap");
  const tree=proofTree(["poly",["poly",["lambda","p",["pair",["fst","p"],null]]]],[]);
  const nodes=new Map(tree.nodes.map(n=>[n.id,n])), display=emptyDisplay();
  const errors=KataPreview(nodes,tree.root,type,[],display);
  const [outer,inner]=tree.nodes.filter(n=>n.op==="poly");
  const x=display.typeArguments.get(outer.id), y=display.typeArguments.get(inner.id);
  assert.equal(x.name,"X");
  assert.equal(y.name,"Y");
  assert.notEqual(x.id,y.id);
  const fn=tree.nodes.find(n=>n.op==="lambda"), pair=tree.nodes.find(n=>n.op==="pair");
  assert.deepEqual(display.params.get(fn.id),{tag:"prod",a:x,b:y});
  assert.deepEqual(display.ports.get(pair.id),[y,x]);
  assert.deepEqual(errors.map(e=>[e.reason,e.edge]),[["mismatch",{dest:pair.id,i:0}]]);
});

test("the argument of an instantiated function determines the witness on the workbench",()=>{
  const {assumptions}=Kata.puzzlesById.get("specialize-result");
  for(const [argument,goal,witness,result] of [
    ["f",null,"B","B"], [["lambda","a","a"],null,"A","A"],
    [null,"B","B","B"], [null,null,undefined,undefined], ["f","C","C","C"]
  ]){
    const board=proofTree(["apply",["inst","run"],argument],assumptions);
    const nodes=new Map(board.nodes.map(n=>[n.id,n])), display=emptyDisplay();
    const errors=KataPreview(nodes,board.root,goal,assumptions,display);
    const inst=nodes.get(board.root).inputs[0];
    assert.equal(display.typeArguments.get(inst),witness);
    assert.equal(display.labels.get(board.root),result);
    if(witness){
      const domain={tag:"arr",a:"A",b:witness};
      assert.deepEqual(display.labels.get(inst),{tag:"arr",a:domain,b:witness});
      if(goal) assert.deepEqual(display.ports.get(board.root)[1],domain);
    }
    if(Array.isArray(argument)) assert.equal(display.params.get(nodes.get(board.root).inputs[1]),"A");
    assert.deepEqual(errors.map(e=>[e.reason,e.edge]),goal==="C"?[["mismatch",{dest:board.root,i:1}]]:[]);
  }
});

test("one application jointly determines the type arguments of two independent instances",()=>{
  const x={tag:"bound",id:1,name:"X"}, y={tag:"bound",id:2,name:"Y"};
  const all=(param,body)=>({tag:"forall",param,body}), pair=(a,b)=>({tag:"prod",a,b}), arr=(a,b)=>({tag:"arr",a,b});
  for(const [left,right,witnesses,result] of [
    [pair(x,"A"),pair("B",y),["B","A"],"B"],
    [pair("A",x),pair(y,"C"),["C","A"],"C"],
    [x,y,[undefined,undefined],undefined],
    [pair(x,x),pair(y,arr(y,"A")),[undefined,undefined],undefined],
  ]){
    const given=[{label:"f",type:all(x,arr(left,x))},{label:"p",type:all(y,right)}];
    const board=proofTree(["apply",["inst","f"],["inst","p"]],given);
    const nodes=new Map(board.nodes.map(n=>[n.id,n])), display=emptyDisplay();
    KataPreview(nodes,board.root,null,given,display);
    const [fn,arg]=nodes.get(board.root).inputs;
    assert.deepEqual([display.typeArguments.get(fn),display.typeArguments.get(arg)],witnesses);
    assert.equal(display.labels.get(board.root),result);
    if(result) assert.deepEqual(display.labels.get(fn).a,display.labels.get(arg));
  }
});

test("both projections constrain the same unknown binder on the workbench",()=>{
  const arr=(a,b)=>({tag:"arr",a,b}), pair=(a,b)=>({tag:"prod",a,b});
  const given=[{label:"f",type:arr("A","R")},{label:"g",type:arr("B","S")}];
  const term=["lambda","p",["pair",["apply","f",["fst","p"]],["apply","g",["snd","p"]]]];
  const board=proofTree(term,given), nodes=new Map(board.nodes.map(n=>[n.id,n]));
  const preview=()=>{
    const display=emptyDisplay();
    assert.deepEqual(KataPreview(nodes,board.root,null,given,display),[]);
    return display;
  };
  const typed=preview();
  assert.deepEqual(typed.params.get(board.root),pair("A","B"));
  assert.deepEqual(typed.labels.get(board.root),arr(pair("A","B"),pair("R","S")));
  const pairNode=nodes.get(nodes.get(board.root).inputs[0]);
  pairNode.inputs[1]=null;
  assert.equal(preview().params.get(board.root),undefined);
});

test("a failed product match contributes no type argument in either implementation",()=>{
  const x={tag:"bound",id:1,name:"X"}, pair=(a,b)=>({tag:"prod",a,b});
  for(const [right,goal,want,valid] of [["C",null,"?",false],["A",null,"B",true],["C","B","B",false]]){
    const given=[{label:"f",type:{tag:"forall",param:x,body:{tag:"arr",a:pair(x,"A"),b:x}}},
      {label:"p",type:pair("B",right)}];
    const board=proofTree(["apply",["inst","f"],"p"],given), nodes=new Map(board.nodes.map(n=>[n.id,n]));
    const inst=nodes.get(board.root).inputs[0], independent=emptyDisplay();
    const errors=KataPreview(nodes,board.root,goal,given,independent);
    assert.equal(independent.typeArguments.get(inst),want==="?"?undefined:want);
    assert.equal(independent.labels.get(board.root),want==="?"?undefined:want);
    assert.equal(errors.length,valid?0:1);
    if(!valid) assert.deepEqual(errors[0].edge,{dest:board.root,i:1});
    const game=inspect(board,goal,undefined,given);
    assert.equal(game.problems.length===0,valid);
    assert.equal(Kata.show(game.typeArguments.get(inst)),want);
    assert.equal(Kata.show(game.labels.get(board.root)),want);
  }
});

test("a partial call reports an impossible input while independent instantiations keep their witnesses",()=>{
  const x={tag:"bound",id:42,name:"X"}, pair=(a,b)=>({tag:"prod",a,b});
  const given=[{label:"h",type:{tag:"forall",param:x,body:{tag:"arr",a:pair(x,x),b:x}}},
    ...["A","B"].map(label=>({label,type:label}))];
  function preview(term){
    const board=proofTree(term,given), display=emptyDisplay();
    const errors=KataPreview(new Map(board.nodes.map(n=>[n.id,n])),board.root,null,given,display);
    return {board,display,errors};
  }
  const call=(l,r)=>["apply",["inst","h"],["pair",l,r]];
  const bad=preview(call("A","B"));
  assert.deepEqual(bad.errors.map(e=>[e.reason,e.edge]),[["noInstance",{dest:bad.board.root,i:1}]]);
  assert.equal(bad.display.typeArguments.size,0);
  const valid=preview(["pair",call("A","A"),call("B","B")]);
  assert.deepEqual(valid.errors,[]);
  assert.deepEqual([...valid.display.typeArguments.values()],["A","B"]);
  assert.deepEqual(valid.display.labels.get(valid.board.root),pair("A","B"));
});

test("a bare quantified variable can specialize to the whole arrow when both ends are known",()=>{
  const x={tag:"bound",id:1,name:"X"}, given=[{label:"h",type:{tag:"forall",param:x,body:x}},{label:"a",type:"A"}];
  const board=proofTree(["apply",["inst","h"],"a"],given);
  for(const goal of ["B",null]){
    const display=emptyDisplay(), nodes=new Map(board.nodes.map(n=>[n.id,n]));
    assert.deepEqual(KataPreview(nodes,board.root,goal,given,display),[]);
    assert.deepEqual(display.typeArguments.get(nodes.get(board.root).inputs[0]),goal?{tag:"arr",a:"A",b:goal}:undefined);
    assert.equal(display.labels.get(board.root),goal??undefined);
  }
});

test("a polymorphic pair cannot become a function even on an empty workbench",()=>{
  const x={tag:"bound",id:1,name:"X"};
  const given=[{label:"p",type:{tag:"forall",param:x,body:{tag:"prod",a:x,b:x}}}];
  const board=proofTree(["apply",["inst","p"],null],given),display=emptyDisplay();
  const nodes=new Map(board.nodes.map(n=>[n.id,n]));
  const errors=KataPreview(nodes,board.root,null,given,display);
  assert.deepEqual(errors.map(e=>[e.reason,e.node,e.edge]),
    [["noFunctionInstance",nodes.get(board.root).inputs[0],{dest:board.root,i:0}]]);
  assert.equal(display.typeArguments.size,0);
});

test("later calls resolve one shared instance and revisit earlier holes",()=>{
  const x={tag:"bound",id:1,name:"X"}, arr=(a,b)=>({tag:"arr",a,b});
  const given=[{label:"h",type:{tag:"forall",param:x,body:arr(x,arr("B",arr(x,x)))}},
    {label:"a",type:"A"},{label:"b",type:"B"}];
  for(const [first,last,goal,witness,bad] of [
    [null,"a",null,"A",[]], [null,"b",null,"B",[]], [null,null,null,undefined,[]],
    ["a","b",null,"A",["last"]], ["a","b","C","C",["first","last"]]
  ]){
    const board=proofTree(["apply",["apply",["apply",["inst","h"],first],"b"],last],given);
    const nodes=new Map(board.nodes.map(n=>[n.id,n])), display=emptyDisplay();
    const errors=KataPreview(nodes,board.root,goal,given,display);
    const mid=nodes.get(board.root).inputs[0], start=nodes.get(mid).inputs[0];
    assert.equal(display.typeArguments.get(nodes.get(start).inputs[0]),witness);
    assert.equal(display.labels.get(board.root),witness);
    if(witness) assert.deepEqual(display.ports.get(start)[1],witness);
    assert.deepEqual(display.ports.get(mid)[1],"B");
    assert.deepEqual(errors.map(e=>[e.reason,e.edge]),bad.map(site=>
      ["mismatch",{dest:site==="first"?start:board.root,i:1}]));
  }
});

test("chained instances use a later lambda binder, an arrow result, or a local conflict",()=>{
  const x={tag:"bound",id:1,name:"X"}, arr=(a,b)=>({tag:"arr",a,b}), pair=(a,b)=>({tag:"prod",a,b});
  function run(body,first,last,goal=null){
    const given=[{label:"h",type:{tag:"forall",param:x,body}},{label:"a",type:"A"},{label:"b",type:"B"}];
    const board=proofTree(["apply",["apply",["inst","h"],first],last],given),display=emptyDisplay();
    const nodes=new Map(board.nodes.map(n=>[n.id,n])), errors=KataPreview(nodes,board.root,goal,given,display);
    const start=nodes.get(board.root).inputs[0];
    return {display,errors,root:board.root,start,witness:display.typeArguments.get(nodes.get(start).inputs[0])};
  }
  const lambda=run(arr(x,arr(arr("A",x),x)),null,["lambda","z","z"]);
  assert.deepEqual(lambda.errors,[]);
  assert.equal(lambda.witness,"A");
  assert.equal(lambda.display.ports.get(lambda.start)[1],"A");
  const arrow=run(arr("A",x),"a","b","C");
  assert.deepEqual(arrow.errors,[]);
  assert.deepEqual(arrow.witness,arr("B","C"));
  assert.equal(arrow.display.labels.get(arrow.root),"C");
  assert.equal(run(arr("A",x),"a","b").witness,undefined);
  const bad=run(arr("A",arr(pair(x,x),x)),"a",["pair","a","b"]);
  assert.equal(bad.witness,undefined);
  assert.deepEqual(bad.errors.map(e=>[e.reason,e.edge]),[["noInstance",{dest:bad.root,i:1}]]);
  const notFn=run(arr("A",pair(x,x)),"a",null);
  assert.deepEqual(notFn.errors.map(e=>[e.reason,e.edge]),[["noFunctionInstance",{dest:notFn.root,i:0}]]);
});

test("Lean specializes under another binder without capturing it",()=>{
  const x={tag:"bound",name:"X",id:1},y={tag:"bound",name:"X",id:2},z={tag:"bound",name:"Z",id:3};
  const all=(param,body)=>({tag:"forall",param,body}), pair=(a,b)=>({tag:"prod",a,b});
  const given=[{label:"h",type:all(x,all(y,pair(x,y)))}];
  const graph=proofTree(["inst","h"],given), nodes=new Map(graph.nodes.map(n=>[n.id,n]));
  for(const [target,valid] of [[all(z,pair("A",z)),true],[all(z,pair(z,z)),false]]){
    const display=emptyDisplay(), errors=KataPreview(nodes,graph.root,target,given,display);
    assert.equal(display.typeArguments.get(graph.root),valid?"A":undefined);
    assert.deepEqual(errors.map(e=>e.reason),valid?[]:["noInstance"]);
  }
});

test("an instance can use the surrounding poly binder as its own type argument",()=>{
  const {type}=Kata.puzzlesById.get("polymorphic-identity"),given=[{label:"h",type}];
  const board=proofTree(["poly",["inst","h"]],given), display=emptyDisplay();
  assert.deepEqual(KataPreview(new Map(board.nodes.map(n=>[n.id,n])),board.root,type,given,display),[]);
  const inner=board.nodes.find(n=>n.op==="inst");
  assert.equal(display.typeArguments.get(inner.id),display.typeArguments.get(board.root));
  assert.equal(Kata.show(display.labels.get(board.root)),Kata.show(type));
});

test("Lean distinguishes repeated, unused and unknown type arguments",()=>{
  const x={tag:"bound",name:"X",id:1},pair=(a,b)=>({tag:"prod",a,b});
  for(const [body,goal,arg,label,problem] of [
    [pair(x,x),pair("B","B"),"B","B × B",null],
    [pair(x,x),pair("A","B"),undefined,null,"noInstance"],
    ["C","C",undefined,"C",null], ["C","D",undefined,null,"noInstance"],
    ["C",null,undefined,"C",null], [x,null,undefined,null,null]
  ]){
    const given=[{label:"h",type:{tag:"forall",param:x,body}}];
    const board=proofTree(["inst","h"],given),display=emptyDisplay();
    const errors=KataPreview(new Map(board.nodes.map(n=>[n.id,n])),board.root,goal,given,display);
    assert.deepEqual(errors.map(e=>[e.reason,e.node]),problem?[[problem,board.root]]:[]);
    assert.equal(display.typeArguments.get(board.root),arg);
    assert.equal(display.labels.has(board.root)?Kata.show(display.labels.get(board.root)):null,label);
  }
});

test("independent type binders can share their printed name",()=>{
  const identity=puzzles[52].type,tree=["poly",["lambda","v","v"]];
  const g=proofTree(["pair",tree,tree],[]);
  const proof=inspect(g,{tag:"prod",a:identity,b:identity});
  assert.equal(proof.term,"⟨ΛX. λv. v, ΛX. λv. v⟩");
  assert.equal(proof.ok,true);
});
test("case analysis requires a sum and two handlers with the same conclusion",()=>{
  const lesson=puzzles[16],check=term=>inspect(proofTree(term,lesson.assumptions),lesson.type,null,lesson.assumptions);
  assert.equal(check(["cases","s","g","f"]).ok,false);
  assert.equal(check(["cases","f","f","g"]).ok,false);
  assert.equal(check(["cases","s","f",["lambda","x","x"]]).ok,false);
  const partial=check(["cases","s","f",null]);
  assert.equal(partial.ok,false);assert.equal(partial.holes,1);
});
test("sum sides, truth and falsehood retain distinct types",()=>{
  const lesson=puzzles[14];
  assert.equal(inspect(proofTree(["inr","a"],lesson.assumptions),lesson.type,null,lesson.assumptions).ok,false);
  assert.equal(inspect(proofTree(["unit"],[]),"⊥").ok,false);
  assert.equal(inspect(proofTree(["absurd",["unit"]],[]),"A").ok,false);
  assert.equal(inspect(proofTree(["inl",["unit"]],[]),"⊤").ok,false);
});
test("dependent application checks the individual, including computed arguments",()=>{
  const p=puzzles[55],check=t=>inspect(proofTree(t,p.assumptions),p.type,null,p.assumptions);
  assert.match(check(["apply","h","a"]).error,/P a.*P b/);
  assert.equal(check(["apply","h",["apply",["lambda","x","x"],"b"]]).ok,true);
  assert.equal(check(["apply","h",["snd",["pair","a","b"]]]).ok,true);
  const projected=["fst",["pair",["lambda","x","x"],"a"]];
  assert.equal(check(["apply","h",["apply",projected,"b"]]).ok,true);
  const chosen=["cases",["inl","b"],["lambda","x","x"],["lambda","y","a"]];
  assert.equal(check(["apply","h",chosen]).ok,true);
  assert.equal(check(["apply",["lambda","x",["apply","h","x"]],"b"]).ok,true);
  const generic={...puzzles[52].type,body:p.assumptions[2].type};
  const mixed=[...p.assumptions,{label:"k",type:generic}];
  const specialized=proofTree(["apply",["inst","k"],"b"],mixed);
  assert.equal(inspect(specialized,p.type,null,mixed).ok,true);
  const partial=check(["apply","h",null]);
  assert.equal(partial.holes,1);assert.equal(partial.error,undefined);
  assert.equal(Kata.sequent(p),"a : D, b : D, h : (x : D) → P x ⊢ P b");
  assert.equal(Kata.sequent(p,true),"a : D, b : D, ∀ x : D, P x ⊢ P b");
  const dep=p.assumptions[2].type;
  assert.equal(Kata.show({tag:"arr",a:dep,b:dep}),"((x : D) → P x) → ((x : D) → P x)");
  assert.equal(Kata.show(puzzles[52].type),"∀X. (X → X)");
});
test("dependent pairs show the witness on the board and the quantifier in logic",()=>{
  const p=puzzles[58];
  assert.equal(Kata.show(p.type),"(x : D) × P x");
  assert.equal(Kata.show(p.type,0,true),"∃ x : D, P x");
  assert.equal(Kata.sequent(puzzles[60]),"s : (y : D) × ((x : D) → R x y) ⊢ (x : D) → ((y : D) × R x y)");
  assert.equal(Kata.sequent(puzzles[60],true),"∃ y : D, ∀ x : D, R x y ⊢ ∀ x : D, ∃ y : D, R x y");
});
test("dependent lambda names follow the pair and goal binders on placement and reopening",()=>{
  const p=puzzles[60];
  const tree=["openWitness","s",["lambda","x",["lambda","f",["lambda","y",["witness","x",["apply","f","y"]]]]]];
  const g=proofTree(tree,p.assumptions);
  const [outer,,inner]=g.nodes.filter(n=>n.op==="lambda");
  const check=()=>inspect(g,p.type,inner.id,p.assumptions);
  const name=proof=>E.nameArguments(g,proof.params,p.assumptions,proof.binderNames);
  const body=inner.inputs[0];
  inner.inputs[0]=null;
  assert.equal(name(check()),true);
  assert.equal(outer.label,"y");
  assert.equal(inner.label,"x");
  assert.equal(Kata.show(check().returns.get(inner.id)),"(y : D) × R x y");
  inner.inputs[0]=body;
  assert.equal(name(check()),false);
  assert.equal(check().term,"open(s, λy. λf. λx. witness(y, f x))");
  assert.equal(check().ok,true);
});
test("a dependent binder keeps its base name when the name is already in scope",()=>{
  const p=puzzles[55],t=p.assumptions[2].type;
  const assumptions=[{label:"x",type:"D"},{label:"x′",type:"D"}];
  const g=proofTree(["lambda","y",null],assumptions);
  const proof=inspect(g,t,null,assumptions);
  E.nameArguments(g,proof.params,assumptions,proof.binderNames);
  assert.equal(E.get(g,g.root).label,"x′′");
  assert.equal(Kata.show(inspect(g,t,null,assumptions).returns.get(g.root)),"P x′′");
});
test("opening a dependent pair prints the local individual free under the next binder",()=>{
  const p=puzzles[60],g=proofTree(["openWitness","s",["lambda","x",null]],p.assumptions);
  const fn=g.nodes.find(n=>n.op==="lambda");
  const proof=inspect(g,p.type,fn.id,p.assumptions),goal=proof.returns.get(fn.id);
  assert.equal(proof.error,undefined);
  assert.equal(Kata.show(goal),"((x′ : D) → R x′ x) → ((x : D) → ((y : D) × R x y))");
  assert.equal(Kata.show(goal.a,0,true),"∀ x′ : D, R x′ x");
  assert.equal(Kata.show(p.type),"(x : D) → ((y : D) × R x y)");
});
test("printing a binder respects existing primes and genuine repeated indices",()=>{
  const p=Kata.puzzles[60].assumptions[0].type.body;
  const local=name=>({tag:"object",id:"local/"+name,name});
  const withArgs=(...args)=>({...p,body:{...p.body,args}});
  assert.equal(Kata.show(withArgs(p.param,local("x"),local("x′"))),"(x′′ : D) → R x′′ x x′");
  assert.equal(Kata.show(withArgs(p.param,p.param)),"(x : D) → R x x");
});
test("a dependent pair handler can receive its signature from a later argument",()=>{
  const p=Kata.puzzlesById.get("chain-dependent-choices");
  const check=body=>{
    const handler=["lambda","z",body];
    const use=["lambda","x",["witness","y",["openWitness","x",handler]]];
    const tree=["openWitness",["apply","h","a"],["lambda","y",["lambda","p",["apply",use,["apply","h","y"]]]]];
    const graph=proofTree(tree,p.assumptions);
    const z=graph.nodes.find(n=>n.label==="z").id;
    return {proof:inspect(graph,p.type,z,p.assumptions),z};
  };
  const {proof,z}=check(null);
  assert.equal(proof.error,undefined);
  assert.equal(proof.holes,1);
  assert.equal(Kata.show(proof.params.get(z)),"D");
  assert.equal(Kata.show(proof.returns.get(z)),"R y z → ((z : D) × (R a y × R y z))");
  const fill=q=>["lambda","q",["witness","z",["pair","p",q]]];
  assert.equal(check(fill("q")).proof.ok,true);
  assert.match(check(fill("p")).proof.error,/R a y.*R y z|R y z.*R a y/);
});
test("witnesses and equality must refer to the right individuals",()=>{
  const check=(id,t)=>{const p=puzzles[id];return inspect(proofTree(t,p.assumptions),p.type,null,p.assumptions);};
  assert.equal(check(58,["witness","a","q"]).ok,false);
  assert.equal(check(61,"p").ok,false);
  assert.equal(check(61,["rewrite","p","p"]).ok,false);
  const p=puzzles[59],tree=["openWitness","s",["lambda","y",["lambda","q","q"]]];
  // A witness selected inside elimination cannot become a fixed external individual.
  assert.equal(inspect(proofTree(tree,p.assumptions),puzzles[55].type,null,p.assumptions).ok,false);
});
test("induction checks zero and the successor of the same individual",()=>{
  const p=puzzles[64],check=t=>{
    const graph=proofTree(t,p.assumptions),js=inspect(graph,p.type,null,p.assumptions);
    assert.equal(lessonVerdict(p,graph),js.holes ? "incomplete" : "rejected");
    return js;
  };
  assert.equal(check(["induction","base",["lambda","n",["lambda","ih","ih"]]]).ok,false);
  assert.equal(check(["induction",["apply",["apply","step",["zero"]],"base"],"step"]).ok,false);
  const part=check(["induction",null,"step"]);
  assert.equal(part.holes,1);assert.equal(part.error,undefined);
  assert.equal(Kata.show(part.ports.get("t0")[0]),"P 0");
  assert.equal(Kata.show(part.ports.get("t0")[1]),"(n : ℕ) → (P n → P (S n))");
});
test("indexed applications preserve grouping in board and logical notation",()=>{
  const idx=(name,...args)=>({tag:"indexed",name,args});
  const call=idx("apply",idx("apply","f","x"),idx("apply","g","y"));
  const type=idx("R",call,idx("add","n","m"));
  assert.equal(Kata.show(call),"f x (g y)");
  assert.equal(Kata.show(type),"R (f x (g y)) (n + m)");
  assert.equal(Kata.show(type,0,true),"R (f x (g y)) (n + m)");
  assert.equal(Kata.show(puzzles[64].assumptions[1].type,0,true),"∀ n : Nat, P n → P (Nat.succ n)");
  const nested={tag:"prod",a:{tag:"prod",a:"A",b:"B"},b:"C"};
  assert.equal(Kata.show(nested,0,true),"(A ∧ B) ∧ C");
});
test("type operands show their grouping on either side of each binary operator",()=>{
  const operators={arr:" → ",prod:" × ",sum:" ⊕ "};
  for(const [outer,op] of Object.entries(operators)){
    for(const [inner,nestedOp] of Object.entries(operators)){
      const left={tag:inner,a:"A",b:"B"},right={tag:inner,a:"B",b:"C"};
      assert.equal(Kata.show({tag:outer,a:left,b:"C"}),"(A"+nestedOp+"B)"+op+"C");
      assert.equal(Kata.show({tag:outer,a:"A",b:right}),"A"+op+"(B"+nestedOp+"C)");
    }
  }
  const equality={tag:"indexed",name:"=",args:["x","y"]};
  assert.equal(Kata.show({tag:"arr",a:equality,b:"A"}),"(x = y) → A");
});

test("individual equality introduces reflexivity before substitution",()=>{
  const p=puzzles[97],order=Kata.lessonOrder;
  assert.equal(order[order.indexOf(97)+1],61);
  assert.equal(Kata.sequent(p),"a : D ⊢ a = a");
  const check=(term,goal=p.type)=>inspect(proofTree(term,p.assumptions),goal,null,p.assumptions);
  const proof=checkModelBoard(p,proofTree(["refl","a"],p.assumptions));
  assert.equal(proof.term,"refl(a)");assert.equal(proof.ok,true);
  for(const [goal,sort] of [[p.type,"D"],[puzzles[96].type,"ℕ"]]){
    const partial=check(["refl",null],goal);
    assert.equal(partial.error,undefined);assert.equal(partial.holes,1);
    assert.equal(Kata.show(partial.ports.get("t0")[0]),sort);
  }
  assert.equal(check(["refl",["zero"]]).ok,false);
  assert.equal(check(["refl","a"],puzzles[61].assumptions[2].type).ok,false);
  const t=check(["refl",["unit"]],null);
  assert.match(t.error,/個体 D または自然数/);
  const {assumptions}=puzzles[61];
  const carried=inspect(proofTree(["rewrite",["refl","a"],"p"],assumptions),assumptions.find(h=>h.label==="p").type,null,assumptions);
  assert.equal(carried.ok,true,carried.error);
});

test("addition and reflexivity compare values while preserving the puzzle equation",()=>{
  const goal=puzzles[96].type;
  const check=(term,type=goal,assumptions=[])=>inspect(proofTree(term,assumptions),type,null,assumptions);
  const zero=["zero"],one=["succ",zero],two=["succ",one];
  assert.equal(Kata.show(goal),"1 + 1 = 2");
  for(const [number,printed] of [[two,"2"],[["add",one,one],"1 + 1"]]){
    const proof=check(["refl",number]);
    assert.equal(proof.ok,true,proof.error);
    assert.equal(proof.term,"refl("+printed+")");
  }
  assert.equal(check(["refl",one]).ok,false);
  const wrong={...goal,args:[goal.args[0],{tag:"indexed",name:"S",args:[goal.args[1]]}]};
  assert.equal(check(["refl",two],wrong).ok,false);
  const p=check(["refl",["add",one,null]]);
  assert.equal(p.holes,1);assert.equal(p.error,undefined);
  assert.equal(check(["refl",["unit"]]).ok,false);
  assert.equal(check(["refl",["add",["unit"],two]]).ok,false);
});
test("one plus one uses the two Peano addition axioms explicitly",()=>{
  const lesson=puzzles[96],{type,assumptions,theory}=lesson;
  const check=(term,goal=type)=>inspect(proofTree(term,assumptions),goal,null,assumptions,theory);
  const zero=["zero"],one=["succ",zero],two=["succ",one];
  const base=["apply","addZero",one],step=["apply",["apply","addSucc",one],zero];
  assert.equal(Kata.show(check(step,null).labels.get("t0")),"1 + 1 = S (1 + 0)");
  assert.equal(Kata.show(check(base,null).labels.get("t0")),"1 + 0 = 1");
  const proof=checkModelBoard(lesson,proofTree(["rewrite",base,step],assumptions));
  assert.equal(proof.ok,true,proof.error);
  assert.equal(proof.term,"subst(addZero 1, addSucc 1 0)");
  for(const term of [base,step,["refl",two],["refl",["add",one,one]],["rewrite",["apply","addZero",zero],step]]){
    assert.equal(check(term).ok,false);
  }
  const partial=check(["rewrite",null,step]);
  assert.equal(partial.holes,1);
  assert.equal(partial.error,undefined);
});

function checkArithmeticLesson(slot,term){
  const p=puzzles[slot],graph=proofTree(term,p.assumptions);
  const verdict=lessonVerdict(p,graph),js=inspect(graph,p.type,null,p.assumptions,p.theory);
  assert.equal(verdict,js.holes ? "incomplete" : js.ok ? "accepted" : "rejected",p.id);
  return js;
}

test("zero on the left uses induction on the right addend",()=>{
  const zero=["zero"],base=["apply","addZero",zero];
  const successor=["apply",["apply","addSucc",zero],"n"];
  const step=body=>["lambda","n",["lambda","ih",body]];
  const check=term=>checkArithmeticLesson(98,term);
  const proof=check(["induction",base,step(["rewrite","ih",successor])]);
  assert.equal(proof.ok,true,proof.error);
  assert.equal(check(["induction",base,step(successor)]).ok,false);
  assert.equal(check(["lambda","n",["refl","n"]]).ok,false);
  const empty=check(["induction",null,null]);
  assert.deepEqual(empty.ports.get("t0").map(t=>Kata.show(t)),[
    "0 + 0 = 0","(n : ℕ) → ((0 + n = n) → (0 + S n = S n))"
  ]);
});

test("right cancellation strips successors before using the induction hypothesis",()=>{
  const base=["lambda","e",["rewrite",["apply","addZero","b"],["rewrite",["apply","addZero","a"],"e"]]];
  const successor=x=>["apply",["apply","addSucc",x],"n"];
  const expanded=["rewrite",successor("b"),["rewrite",successor("a"),"e"]];
  const injective=["apply",["apply","succInj",["add","a","n"]],["add","b","n"]];
  const smaller=["apply",injective,expanded];
  const step=body=>["lambda","n",["lambda","ih",["lambda","e",body]]];
  const check=term=>checkArithmeticLesson(99,term);
  const proof=check(["induction",base,step(["apply","ih",smaller])]);
  assert.equal(proof.ok,true,proof.error);
  assert.equal(check(["induction",base,step(["apply","ih",expanded])]).ok,false);
  assert.equal(check(["induction",base,step(smaller)]).ok,false);
  assert.equal(check(["induction",["lambda","e","e"],step(["apply","ih",smaller])]).ok,false);
});

test("addition recurses on the right argument, including under a binder",()=>{
  const n=puzzles[64].type.param,zero=puzzles[96].type.args[0].args[0].args[0];
  const add=(a,b)=>({tag:"indexed",name:"add",args:[a,b]});
  const check=left=>{
    const type={...puzzles[64].type,body:{...puzzles[96].type,args:[left,n]}};
    return inspect(proofTree(["lambda","n",["refl","n"]],[]),type).ok;
  };
  assert.equal(check(add(n,zero)),true);
  assert.equal(check(add(zero,n)),false);
});

test("chapter membership and logic reading cover the curriculum",()=>{
  const [propositional,secondOrder,predicate,arithmetic]=Kata.parts;
  assert.equal(predicate.name,"述語論理");
  assert.equal(arithmetic.name,"自然数論");
  assert.equal(propositional.name,"命題論理");
  assert.equal(secondOrder.name,"二階命題論理");
  function usesQuantifier(t){
    return typeof t==="object"&&(t.tag==="exists"||t.tag==="forall"||usesQuantifier(t.a)||usesQuantifier(t.b));
  }
  for(const part of [propositional,secondOrder]){
    for(const {lessons} of part.chapters){
      for(const id of lessons){
        const {type,assumptions}=puzzles[id];
        const quantified=[type,...assumptions.map(h=>h.type)].some(usesQuantifier);
        assert.equal(quantified,part===secondOrder,puzzles[id].name);
      }
    }
  }
  assert.deepEqual([...Kata.lessonOrder].sort((a,b)=>a-b),Object.keys(puzzles).map(Number));
  const ids=Kata.lessonOrder.map(i=>puzzles[i].id);
  assert.ok(ids.every(id=>typeof id==="string"&&id.length));
  assert.equal(new Set(ids).size,ids.length);
  assert.equal(Kata.sequent(puzzles[22]),"a : A, n : A → Empty ⊢ Empty");
  assert.equal(Kata.sequent(puzzles[22],true),"A, ¬ A ⊢ False");
  assert.equal(Kata.sequent(puzzles[24]),"a : A ⊢ (A → Empty) → Empty");
  assert.equal(Kata.sequent(puzzles[24],true),"A ⊢ ¬ ¬ A");
  assert.equal(Kata.sequent(puzzles[20]),"a : A ⊢ A × Unit");
  assert.equal(Kata.sequent(puzzles[20],true),"A ⊢ A ∧ True");
  assert.equal(Kata.sequent(puzzles[27],true),"¬ A, ¬ B ⊢ ¬ (A ∨ B)");
  assert.equal(Kata.sequent(puzzles[26],true),"A ∧ (B ∨ C) ⊢ A ∧ B ∨ A ∧ C");
});

test("rewriting one occurrence proves symmetry and successor congruence",()=>{
  const p=puzzles[61],eq=p.assumptions.find(h=>h.label==="e").type;
  const [a,b]=eq.args;
  const s=n=>({tag:"indexed",name:"S",args:[n]});
  for(const [value,goal,occurrence,context] of [
    ["a",{...eq,args:[b,a]},1,p.assumptions],
    [["succ","a"],{...eq,domain:"ℕ",args:[s(a),s(b)]},2,[
      {label:"a",type:"ℕ"},{label:"b",type:"ℕ"},{label:"e",type:{...eq,domain:"ℕ"}}]]
  ]){
    const g=proofTree(["rewrite","e",["refl",value]],context);
    const node=E.get(g,g.root);
    const check=()=>{
      const verdict=KataReference(new Map(g.nodes.map(n=>[n.id,n])),g.root,goal,context);
      const js=inspect(g,goal,null,context);
      assert.equal(verdict,js.ok ? "accepted" : "rejected",String(node.occurrence));
      return js;
    };
    assert.equal(check().ok,false);
    node.occurrence=occurrence;
    const proof=check();
    assert.ok(proof.ok,proof.error);
    assert.equal(proof.rewriteCounts.get(node.id),2);
    assert.ok(proof.term.startsWith("subst["+occurrence+"]("));
    g.serial=0;
    const copy=E.place(g,{id:node.id,copy:true},bench(null),61);
    assert.equal(E.get(g,copy).occurrence,occurrence);
    node.occurrence=3;
    assert.equal(check().ok,false);
    node.occurrence=0;
    assert.equal(KataReference(new Map(g.nodes.map(n=>[n.id,n])),g.root,goal,context),"invalid");
    assert.equal(inspect(g,goal,null,context).ok,false);
  }
});
test("dependent lambda signatures flow through identity and projection",()=>{
  const p=puzzles[74];
  const check=t=>inspect(proofTree(t,p.assumptions),p.type,null,p.assumptions);
  const term=["lambda","x",["witness","x",["apply","h","x"]]];
  const identity=["lambda","f","f"];
  assert.ok(check(["apply",identity,term]).ok);
  assert.ok(check(["fst",["pair",term,["unit"]]]).ok);
  assert.equal(check(["apply",identity,["lambda","x",["witness","x",["unit"]]]]).ok,false);
});
test("transport along reflexivity preserves the index and still checks its operands",()=>{
  const p=puzzles[62],one=["succ",["zero"]];
  const check=(proof,value)=>inspect(proofTree(["apply","h",["rewrite",proof,value]],p.assumptions),p.type,null,p.assumptions);
  assert.ok(check(["refl",one],one).ok);
  assert.ok(check(["apply",["lambda","x","x"],["refl",one]],one).ok);
  assert.equal(check(["refl",one],["zero"]).ok,false);
  assert.equal(check(["refl",["unit"]],one).ok,false);
  assert.equal(check(["refl",null],one).ok,false);
});

require("./progress.js");
function testStorage(){
  const data=new Map();
  return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
}
// Each update models one atomic IndexedDB read/write transaction.
function progressDatabase(){
  const data=new Map();
  return {
    all:()=>structuredClone([...data.values()]),
    update(id,change){
      const next=change(structuredClone(data.get(id)));
      if(next)data.set(id,structuredClone(next));
      return structuredClone(data.get(id));
    }
  };
}
test("legacy progress resumes by historical ID and an edited lesson survives reopening",async()=>{
  const ids=Kata.lessonOrder.map(i=>puzzles[i].id);
  const board=E.starter(60);
  for(const version of [1,2,3]){
    const storage=testStorage(),db=progressDatabase(),open=()=>Kata.openProgress(storage,ids,()=>db);
    storage.setItem("kata-orbit:"+version,JSON.stringify({
      current:8,sequentLessons:version===3,boards:{7:E.blank(),8:E.blank(),60:board},solved:[7,8,65]
    }));
    const progress=await open();
    assert.equal(progress.current,"make-pair");
    assert.deepEqual(progress.board("share-witness"),board);
    assert.ok(progress.solved("paired-induction"));
    assert.equal(progress.solved("make-pair"),false);
    await progress.save("make-pair",E.blank(),true);
    const reopened=await open();
    assert.equal(reopened.current,"make-pair");
    assert.ok(reopened.solved("make-pair"));
    assert.deepEqual(reopened.board("share-witness"),board);
  }
});
test("v4 drafts override partially migrated legacy records and follow stable lesson IDs",async()=>{
  const storage=testStorage(),db=progressDatabase();
  const draft={...E.blank(),serial:5};
  storage.setItem("kata-orbit:3",JSON.stringify({current:9,boards:{7:E.blank(),9:E.blank()},solved:[7]}));
  storage.setItem("kata-orbit:4:lesson:use-variable",JSON.stringify({board:draft,solved:true}));
  const open=ids=>Kata.openProgress(storage,ids,()=>db);
  const first=await open(["use-variable","make-pair"]);
  assert.deepEqual(first.board("use-variable"),draft);
  assert.ok(first.solved("use-variable"));
  await first.visit("use-variable",{view:null,viewExplicit:true});
  assert.deepEqual((await open(["make-pair","use-variable"])).board("use-variable"),draft);
  assert.equal((await open(["new","make-pair"])).current,"new");
  storage.setItem("kata-orbit:4",JSON.stringify({version:4,current:"make-pair"}));
  assert.equal((await Kata.openProgress(storage,["make-pair"],()=>progressDatabase())).current,"make-pair");
});
test("a stale room visit cannot replace a proof or give the stale editor a new revision",async()=>{
  const db=progressDatabase(),open=()=>Kata.openProgress(testStorage(),["first","second"],()=>db);
  const a=await open(),b=await open(),complete=E.starter(1),other=E.blank();
  await a.save("first",complete,true);
  await b.visit("first",{view:null,viewExplicit:true});
  assert.deepEqual((await open()).board("first"),complete);
  await b.save("first",other,false);
  assert.equal(b.conflict,"first");
  assert.deepEqual(b.board("first"),other);
  await b.visit("second");
  const advanced=await open();
  assert.equal(advanced.current,"second");
  assert.ok(advanced.solved("first"));
  assert.deepEqual(advanced.board("first"),complete);
  await b.resolve("first",false);
  assert.deepEqual(b.board("first"),complete);
  assert.equal(b.unsaved,false);
});
test("completion survives choosing the other board after solving a conflicting draft",async()=>{
  const db=progressDatabase(),open=()=>Kata.openProgress(testStorage(),["a"],()=>db);
  const a=await open(),b=await open();
  const saved={...E.blank(),serial:4};
  await a.save("a",saved,false);
  await b.save("a",E.blank(),false);
  assert.equal(b.conflict,"a");
  await b.save("a",E.starter(1),true);
  await b.resolve("a",false);
  const reopened=await open();
  assert.ok(reopened.solved("a"));
  assert.deepEqual(reopened.board("a"),saved);
});
test("overwriting a conflict checks again if a third edit arrived",async()=>{
  const db=progressDatabase(),open=()=>Kata.openProgress(testStorage(),["a"],()=>db);
  const first=await open(),second=await open();
  const one={...E.blank(),serial:1},two={...E.blank(),serial:2},three={...E.blank(),serial:3};
  await Promise.all([first.save("a",one,true),second.save("a",two,false)]);
  assert.equal(second.conflict,"a");
  await first.save("a",three,false);
  await second.resolve("a",true);
  assert.equal(second.conflict,"a");
  assert.deepEqual((await open()).board("a"),three);
  await second.resolve("a",true);
  const reopened=await open();
  assert.deepEqual(reopened.board("a"),two);
  assert.ok(reopened.solved("a"));
});
test("failed writes retain independent lesson drafts, completion and the latest room for retry",async()=>{
  const db=progressDatabase();
  let full=true;
  const partial={all:db.all,update(id,change){if(full)throw Error("quota");return db.update(id,change);}};
  const open=()=>Kata.openProgress(testStorage(),["a","b"],()=>partial);
  const p=await open(),draft=E.starter(1),location={view:draft.root,viewExplicit:true};
  await p.save("a",draft,true);
  assert.ok(p.failed);
  await p.visit("a",location);
  await p.save("b",E.blank(),false);
  assert.ok(p.unsaved);
  assert.deepEqual(p.board("a"),draft);
  full=false;
  await p.retry();
  assert.equal(p.failed,false);
  assert.equal(p.unsaved,false);
  const reopened=await open();
  assert.equal(reopened.current,"b");
  assert.ok(reopened.solved("a"));
  assert.deepEqual(reopened.board("a"),draft);
  assert.deepEqual(reopened.location("a"),location);
});
