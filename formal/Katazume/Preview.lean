import Katazume.Editor

namespace Katazume

/-- The editable language includes operations outside the core elaborator. -/
inductive EditingTerm where
  | var (index : Nat)
  | lam (body : EditingTerm)
  | app (fn arg : EditingTerm)
  | pair (left right : EditingTerm)
  | fst (pair : EditingTerm)
  | snd (pair : EditingTerm)
  | pack (value : EditingTerm)
  | unpack (pkg handler : EditingTerm)
  | hole (id : Nat)
  | inl (value : EditingTerm)
  | inr (value : EditingTerm)
  | cases (scrutinee left right : EditingTerm)

def Draft.toEditingTerm : Draft → EditingTerm
  | .var i => .var i
  | .lam b => .lam b.toEditingTerm
  | .app f x => .app f.toEditingTerm x.toEditingTerm
  | .pair l r => .pair l.toEditingTerm r.toEditingTerm
  | .fst p => .fst p.toEditingTerm
  | .snd p => .snd p.toEditingTerm
  | .pack v => .pack v.toEditingTerm
  | .unpack s k => .unpack s.toEditingTerm k.toEditingTerm
  | .hole i => .hole i

/-- Display-only expectations can describe an incomplete sum without adding
    unknowns to the types used by the checker. -/
inductive ExpectedType (n : Nat) where
  | unknown
  | known (type : Ty n)
  | sum (left right : Option (Ty n))

def ExpectedType.ofOption : Option (Ty n) → ExpectedType n
  | none => .unknown
  | some t => .known t

def ExpectedType.ofSum : Option (Ty n) → Option (Ty n) → ExpectedType n
  | some a, some b => .known (.sum a b)
  | l, r => .sum l r

def ExpectedType.Fits : ExpectedType n → Ty n → Prop
  | .unknown, _ => True
  | .known want, t => t = want
  | .sum l r, .sum a b => (l = none ∨ l = some a) ∧ (r = none ∨ r = some b)
  | .sum _ _, _ => False

/-- Each known side constrains that side alone. Every choice for an unknown
    side is compatible, and every compatible type is a sum. -/
theorem ExpectedType.ofSum_fits_iff (l r : Option (Ty n)) (t : Ty n) :
    (ofSum l r).Fits t ↔ ∃ a b, t = .sum a b ∧
      (l = none ∨ l = some a) ∧ (r = none ∨ r = some b) := by
  cases l <;> cases r <;> cases t <;> simp [ofSum, Fits, eq_comm]

/-- A snapshot follows the slots of the draft. Each node carries its own type-binder depth. -/
inductive DisplayTree where
  | node (actual : Option (Ty n)) (expected : ExpectedType n) (domain : Option (Ty n)) (issue : Option Issue) (inputs : List DisplayTree)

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
  ⟨actual, .node actual (.ofOption expected) domain (issue <|> (if compareResult then mismatch else none)) inputs⟩

private def arrowDomain : Ty n → Option (Ty n)
  | .arr a _ => some a
  | _ => none

private def arrowResult : Ty n → Option (Ty n)
  | .arr _ b => some b
  | _ => none

private def sumParts : Ty n → Option (Ty n × Ty n)
  | .sum a b => some (a, b)
  | _ => none

private def sumIssue (t : Ty n) : Option Issue :=
  if (sumParts t).isNone then some (.expectedSum t) else none

private def DisplayTree.withIssue (tree : DisplayTree) (extra : Issue) : DisplayTree :=
  match tree with
  | .node actual expected domain issue inputs =>
    .node actual expected domain (issue <|> some extra) inputs

-- Without a scrutinee, a branch can still have a declared function type.
-- Its domain constrains the missing sum even when its result conflicts with the goal.
private def branchForHole (branch : Observation n) (goal : Option (Ty n)) : DisplayTree :=
  match branch.actual with
  | none => branch.tree
  | some (.arr a b) =>
    match goal with
    | some c => if b = c then branch.tree else branch.tree.withIssue (.mismatch (.arr a c) (.arr a b))
    | none => branch.tree
  | some t => branch.tree.withIssue (.expectedFunction t)

-- On the workbench there may be no outer goal to arbitrate between results.
private def branchConflict (goal left right : Option (Ty n)) : Option Issue := do
  if goal.isSome then none else
    let cl ← left.bind arrowResult
    let cr ← right.bind arrowResult
    if cl = cr then none else some (.atInput 2 (.branchResults cl cr))

private def EditingTerm.isHole : EditingTerm → Bool
  | .hole _ => true
  | _ => false

-- Unknown bindings keep their place so outer variables still resolve correctly.
-- A missing premise leaves an observation unknown. Siblings are always visited.
def observe (ctx : List (Option (Ty n))) (draft : EditingTerm) (expected : Option (Ty n))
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
  | .inl value | .inr value =>
    let sides := expected.bind sumParts
    let payloadGoal := sides.map (match draft with | .inl _ => Prod.fst | _ => Prod.snd)
    let v := observe ctx value payloadGoal
    let actual := do
      let (a, b) ← sides
      let payload ← v.actual
      return match draft with | .inl _ => Ty.sum payload b | _ => Ty.sum a payload
    observed expected actual [v.tree] (expected.bind sumIssue) (compareResult := false)
  | .cases scrutinee left right =>
    let s := observe ctx scrutinee none
    let sides := s.actual.bind sumParts
    let a := sides.map Prod.fst
    let b := sides.map Prod.snd
    let l := observe ctx left (Ty.arr <$> a <*> expected) a expected
    let r := observe ctx right (Ty.arr <$> b <*> expected) b expected
    let actual := do
      let (da, db) ← sides
      let .arr la lr ← l.actual | none
      let .arr ra rr ← r.actual | none
      if da = la && db = ra && lr = rr then some lr else none
    if s.actual.isNone && scrutinee.isHole then
      let conflict := branchConflict expected l.actual r.actual
      let target := ExpectedType.ofSum (l.actual.bind arrowDomain) (r.actual.bind arrowDomain)
      let hole := DisplayTree.node none target none none []
      observed expected none [hole, branchForHole l expected, branchForHole r expected] conflict
        (compareResult := false)
    else
      let issue := (s.actual.bind sumIssue).map (.atInput 0)
      observed expected actual [s.tree, l.tree, r.tree] issue (compareResult := false)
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
theorem observe_pair_inputs (ctx : List (Option (Ty n))) (left right : EditingTerm) (a b : Ty n) :
    ∃ actual issue, (observe ctx (.pair left right) (some (.prod a b))).tree =
      .node actual (.known (.prod a b)) none issue
        [(observe ctx left (some a)).tree, (observe ctx right (some b)).tree] := by
  rw [observe]
  exact ⟨_, _, rfl⟩

def DisplayTree.problem : DisplayTree → Option Issue
  | .node _ _ _ issue _ => issue

/-- A tag reports a shape error exactly when no choice of its two summands
    could give it the requested type. This holds for every payload, including holes. -/
theorem observe_injection_expectedSum_iff (ctx : List (Option (Ty n))) (v : EditingTerm)
    (goal : Ty n) (left : Bool) :
    (observe ctx (if left then .inl v else .inr v) (some goal)).tree.problem =
      some (.expectedSum goal) ↔ ¬ ∃ a b, goal = .sum a b := by
  cases left <;> cases goal <;> simp [observe, observed, DisplayTree.problem, sumIssue, sumParts]

/-- For a known sum and goal, each branch sees its own function type regardless of
    the holes or errors in the other branch. -/
theorem observe_cases_inputs (ctx : List (Option (Ty n))) (s l r : EditingTerm)
    (a b c : Ty n) (known : (observe ctx s none).actual = some (.sum a b)) :
    ∃ actual, (observe ctx (.cases s l r) (some c)).tree =
      .node actual (.known c) none none [(observe ctx s none).tree,
        (observe ctx l (some (.arr a c)) (some a) (some c)).tree,
        (observe ctx r (some (.arr b c)) (some b) (some c)).tree] := by
  rw [observe]
  simp only [known, Option.isNone_some, Bool.false_and, Bool.false_eq_true, ↓reduceIte,
    Option.bind_some, sumParts, Option.map_some]
  exact ⟨_, rfl⟩

/-- The displayed input uses all available branch domains, including just one
    or neither. It has no actual type while the input is empty. -/
theorem observe_cases_hole_expectation (ctx : List (Option (Ty n))) (id : Nat)
    (l r : EditingTerm) (goal : Option (Ty n)) :
    let left := (observe ctx l none none goal).actual.bind arrowDomain
    let right := (observe ctx r none none goal).actual.bind arrowDomain
    ∃ issue lt rt, (observe ctx (.cases (.hole id) l r) goal).tree =
      .node none (.ofOption goal) none issue [.node none (.ofSum left right) none none [], lt, rt] := by
  exact ⟨_, _, _, rfl⟩

/-- Both branch domains determine the missing input, even if their result types
    disagree. The input remains a hole and the case has no synthesized result. -/
theorem observe_cases_hole (ctx : List (Option (Ty n))) (id : Nat) (l r : EditingTerm)
    (a b cl cr : Ty n) (goal : Option (Ty n))
    (left : (observe ctx l none none goal).actual = some (.arr a cl))
    (right : (observe ctx r none none goal).actual = some (.arr b cr)) :
    ∃ lt rt, (observe ctx (.cases (.hole id) l r) goal).tree =
      .node (n := n) none (.ofOption goal) none
        (if goal.isNone && cl != cr then some (.atInput 2 (.branchResults cl cr)) else none)
        [.node none (.known (.sum a b)) none none [], lt, rt] := by
  change ∃ lt rt, (observed goal none [
    .node none (.ofSum ((observe ctx l none none goal).actual.bind arrowDomain)
      ((observe ctx r none none goal).actual.bind arrowDomain)) none none [],
    branchForHole (observe ctx l none none goal) goal,
    branchForHole (observe ctx r none none goal) goal]
    (branchConflict goal (observe ctx l none none goal).actual (observe ctx r none none goal).actual)
    (compareResult := false)).tree = _
  rw [left, right]
  refine ⟨branchForHole (observe ctx l none none goal) goal,
    branchForHole (observe ctx r none none goal) goal, ?_⟩
  cases goal <;> by_cases h : cl = cr <;>
    simp [branchConflict, arrowResult, arrowDomain, observed, h] <;> rfl

/-- Opening a known package fixes the lambda parameter even if its body has errors. -/
theorem observe_unpack_binder (ctx : List (Option (Ty n))) (pkg body : EditingTerm) (p : Ty (n+1))
    (goal : Ty n) (known : (observe ctx pkg none).actual = some (.ex p)) :
    ∃ actual issue contents, (observe ctx (.unpack pkg (.lam body)) (some goal)).tree =
      .node none (.known goal) none none [(observe ctx pkg none).tree,
        .node actual (.known (.arr p goal.weaken)) (some p) issue contents] := by
  rw [observe]
  simp only [known, Option.bind_some, Option.map_some, Option.isNone_some, Bool.false_eq_true, ↓reduceIte]
  exact ⟨_, _, _, rfl⟩

end Katazume
