import Katazume.Editor

namespace Katazume

/-- A snapshot follows the slots of the draft. Each node carries its own type-binder depth. -/
inductive DisplayTree where
  | node (actual expected domain : Option (Ty n)) (issue : Option Issue) (inputs : List DisplayTree)

structure Observation (n : Nat) where
  actual : Option (Ty n)
  tree : DisplayTree

private def observed (expected actual : Option (Ty n)) (inputs : List DisplayTree := [])
    (issue : Option Issue := none) (domain : Option (Ty n) := none)
    (compareResult := true) : Observation n :=
  let mismatch := do
    let want ← expected
    let got ← actual
    if want = got then none else some (Issue.mismatch want got)
  ⟨actual, .node actual expected domain (issue <|> (if compareResult then mismatch else none)) inputs⟩

private def arrowDomain : Ty n → Option (Ty n)
  | .arr a _ => some a
  | _ => none

private def arrowResult : Ty n → Option (Ty n)
  | .arr _ b => some b
  | _ => none

-- Unknown bindings keep their place so outer variables still resolve correctly.
-- A missing premise leaves an observation unknown. Siblings are always visited.
def observe (ctx : List (Option (Ty n))) (draft : Draft) (expected : Option (Ty n))
    (binderHint resultHint : Option (Ty n) := none) : Observation n :=
  match draft with
  | .hole _ => observed expected none
  | .var i => observed expected (ctx[i]?.join)
  | .pair l r =>
    let left := observe ctx l (expected.bind leftType)
    let right := observe ctx r (expected.bind rightType)
    let actual := Ty.prod <$> left.actual <*> right.actual
    let issue := expected.bind fun t => if (leftType t).isNone then some (.expectedPair t) else none
    observed expected actual [left.tree, right.tree] issue (compareResult := false)
  | .lam body =>
    let domain := expected.bind arrowDomain <|> binderHint
    let bodyGoal := expected.bind arrowResult <|> resultHint
    let result := observe (domain :: ctx) body bodyGoal
    let actual := Ty.arr <$> domain <*> result.actual
    let issue := expected.bind fun t => if (arrowDomain t).isNone then some (.expectedFunction t) else none
    observed expected actual [result.tree] issue domain (compareResult := false)
  | .fst p | .snd p =>
    let arg := observe ctx p none
    let actual := arg.actual.bind (match draft with | .fst _ => leftType | _ => rightType)
    let issue := arg.actual.bind fun t =>
      if (leftType t).isNone then some (.atInput 0 (.expectedPair t)) else none
    observed expected actual [arg.tree] issue
  | .app (.lam body) arg =>
    let x := observe ctx arg none
    let fnGoal := Ty.arr <$> x.actual <*> expected
    let fn := observe ctx (.lam body) fnGoal x.actual expected
    observed expected (fn.actual.bind arrowResult) [fn.tree, x.tree] (compareResult := false)
  | .app (.hole _) arg =>
    let x := observe ctx arg none
    let f := observed (Ty.arr <$> x.actual <*> expected) none
    observed expected none [f.tree, x.tree]
  | .app fn arg =>
    let f := observe ctx fn none
    let x := observe ctx arg (f.actual.bind arrowDomain)
    let issue := f.actual.bind fun t =>
      if (arrowDomain t).isNone then some (.atInput 0 (.expectedFunction t)) else none
    observed expected (f.actual.bind arrowResult) [f.tree, x.tree] issue
  | .unpack pkg handler =>
    let s := observe ctx pkg none
    let payload := s.actual.bind fun t => match t with | .ex p => some p | _ => none
    let inner := ctx.map (Option.map Ty.weaken)
    let want := Ty.arr <$> payload <*> (expected.map Ty.weaken)
    let k := observe inner handler want payload (expected.map Ty.weaken)
    let issue := s.actual.bind fun t =>
      if payload.isNone then some (.atInput 0 (.expectedPackage t)) else none
    observed expected none [s.tree, k.tree] issue
  | .pack value =>
    let v := observe ctx value none
    let issue := expected.bind fun t => match t with | .ex _ => none | _ => some (.expectedPackage t)
    observed expected none [v.tree] issue

/-- A failed or unknown left input cannot affect the observations of the right input. -/
theorem observe_pair_inputs (ctx : List (Option (Ty n))) (left right : Draft) (a b : Ty n) :
    ∃ actual issue, (observe ctx (.pair left right) (some (.prod a b))).tree =
      .node actual (some (.prod a b)) none issue
        [(observe ctx left (some a)).tree, (observe ctx right (some b)).tree] := by
  rw [observe]
  exact ⟨_, _, rfl⟩

/-- Opening a known package fixes the lambda parameter even if its body has errors. -/
theorem observe_unpack_binder (ctx : List (Option (Ty n))) (pkg body : Draft) (p : Ty (n+1))
    (goal : Ty n) (known : (observe ctx pkg none).actual = some (.ex p)) :
    ∃ actual issue contents, (observe ctx (.unpack pkg (.lam body)) (some goal)).tree =
      .node none (some goal) none none [(observe ctx pkg none).tree,
        .node actual (some (.arr p goal.weaken)) (some p) issue contents] := by
  rw [observe]
  simp only [known, Option.bind_some, Option.map_some, Option.isNone_some, Bool.false_eq_true, ↓reduceIte]
  exact ⟨_, _, _, rfl⟩

end Katazume
