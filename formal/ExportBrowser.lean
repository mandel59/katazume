import Lean.Elab.Command
import Lean.Compiler.IR.EmitUtil
import Katazume.Browser
import Katazume.Reference
import Katazume.Dependent
import Katazume.ConstraintPreview

open Lean IR Elab Command
namespace Katazume.Export

private partial def reachable (env : Environment) (todo : List Name) (seen : NameSet := {})
    (out : Array IR.Decl := #[]) : Except String (Array IR.Decl) := do
  match todo with
  | [] => return out
  | name :: rest =>
    if seen.contains name then return ← reachable env rest seen out
    let some d := findEnvDecl env name | throw s!"No compiler IR for {name}"
    let calls := collectUsedDecls env [d]
    reachable env (calls.toList ++ rest) (seen.insert name) (out.push d)

private def arg : Arg → String
  | .var x => toString x
  | .erased => "0"

private def args (xs : Array Arg) := String.intercalate ", " (xs.toList.map arg)
private def params (xs : Array Param) := String.intercalate ", " (xs.toList.map (toString ·.x))
private def quoted (n : Name) := (Json.str n.toString).compress
private def fn (n : Name) := "code[" ++ quoted n ++ "]"

private def ctor (i : CtorInfo) (xs : Array Arg) : Except String String := do
  if i.usize != 0 || i.size != xs.size then throw s!"Unsupported layout: {i.name}"
  if xs.isEmpty then
    return if i.ssize == 0 then toString i.cidx else s!"[{i.cidx}]"
  return s!"[{i.cidx}, {args xs}]"

private def expr : IR.Expr → Except String String
  | .ctor i xs | .reuse _ i _ xs => ctor i xs
  -- Keep scalar fields after the object fields, indexed by their IR byte offset.
  | .sproj i offset x => pure s!"{x}[{i+offset+1}]"
  | .proj i x => pure s!"{x}[{i+1}]"
  | .fap f xs => pure s!"{fn f}({args xs})"
  | .pap f xs => pure s!"partial({fn f}, [{args xs}])"
  | .ap x xs => pure s!"{x}({args xs})"
  | .box _ x | .unbox x => pure (toString x)
  | .lit (.num n) => pure (toString n)
  | .lit (.str s) => pure (Json.str s).compress
  | .isShared _ => pure "1" -- Retain immutable JS inputs on every reference-count branch.
  | .reset .. => pure "0" -- reuse always allocates a fresh constructor above.
  | _ => throw "Unsupported Lean IR expression"

private partial def body (b : FnBody) (indent : String) : Except String String := do
  let line := fun (s : String) => indent ++ s ++ "\n"
  match b with
  | .vdecl x _ e rest => return line s!"const {x} = {← expr e};" ++ (← body rest indent)
  | .jdecl j xs jump rest =>
    return line ("function " ++ toString j ++ "(" ++ params xs ++ ") {") ++
      (← body jump (indent ++ "  ")) ++ line "}" ++ (← body rest indent)
  | .jmp j xs => return line s!"return {j}({args xs});"
  | .ret x => return line s!"return {arg x};"
  | .inc (b := rest) .. | .dec (b := rest) .. | .del _ rest => body rest indent
  | .set x i y rest => return line s!"{x}[{i+1}] = {arg y};" ++ (← body rest indent)
  | .sset x i offset y _ rest => return line s!"{x}[{i+offset+1}] = {y};" ++ (← body rest indent)
  | .setTag x i rest => return line s!"{x}[0] = {i};" ++ (← body rest indent)
  | .case _ x _ alts =>
    let mut code := line ("switch (tag(" ++ toString x ++ ")) {")
    for alt in alts do
      let label := match alt with
        | .ctor i _ => s!"case {i.cidx}:"
        | .default _ => "default:"
      code := code ++ line (label ++ " {") ++ (← body alt.body (indent ++ "  ")) ++ line "}"
    return code ++ line "}" ++ line "throw Error('Invalid constructor');"
  | .unreachable => return line "throw Error('Unreachable Lean IR');"
  | _ => throw "Unsupported Lean IR instruction"

private def native (n : Name) : Except String String := do
  match n with
  | `Nat.decEq | `String.decEq => return "(a, b) => Number(a === b)"
  | `Nat.decLt => return "(a, b) => Number(a < b)"
  | `Nat.decLe => return "(a, b) => Number(a <= b)"
  | `Nat.add => return "(a, b) => a + b"
  | `Nat.sub => return "(a, b) => Math.max(0, a - b)"
  | `Nat.mod => return "(a, b) => b === 0 ? a : a % b"
  | _ => throw s!"Unsupported external function: {n}"

private def emit (env : Environment) : Except String String := do
  let decls ← reachable env [`Katazume.Reference.verdict, `Katazume.elaborate, `Katazume.checkCandidate, `Katazume.Puzzle.accepts, `Katazume.Dependent.check, `Katazume.ConstraintPreview.observe]
  let mut js := "// Generated from Lean compiler IR by formal/ExportBrowser.lean.\n\"use strict\";\n(() => {\nconst code = Object.create(null);\nconst tag = x => Array.isArray(x) ? x[0] : x;\n"
  js := js ++ "function partial(fn, captured) {\n  return (...args) => {\n    const all = captured.concat(args);\n    if (all.length < fn.length) return partial(fn, all);\n    const value = fn(...all.slice(0, fn.length));\n    return all.length === fn.length ? value : value(...all.slice(fn.length));\n  };\n}\n"
  for d in decls do
    match d with
    | .fdecl n xs _ b info =>
      if info.sorryDep?.isSome then throw s!"Incomplete definition: {n}"
      js := js ++ fn n ++ " = function(" ++ params xs ++ ") {\n" ++ (← body b "  ") ++ "};\n"
    | .extern n .. => js := js ++ fn n ++ " = " ++ (← native n) ++ ";\n"
  let some (.inductInfo ops) := env.find? `Katazume.Puzzle.Op | throw "Missing Op declaration"
  let names := toJson (ops.ctors.map Name.getString!)
  return js ++ "globalThis.KataLean = Object.freeze({ops: Object.freeze(" ++ names.compress ++ "), reference: code['Katazume.Reference.verdict'], observe: code['Katazume.ConstraintPreview.observe'], elaborate: code['Katazume.elaborate'], checkCandidate: code['Katazume.checkCandidate'], checkDependent: code['Katazume.Dependent.check'], checkPuzzle: code['Katazume.Puzzle.accepts']});\n})();\n"

run_cmd
  match emit (← getEnv) with
  | .error msg => throwError msg
  | .ok js => IO.FS.writeFile "../lean-checker.js" js

end Katazume.Export
