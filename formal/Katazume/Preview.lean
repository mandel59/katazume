import Katazume.Editor
import Katazume.Instantiation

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
  | unit
  | absurd (value : EditingTerm)
  | poly (body : EditingTerm)
  | inst (value : EditingTerm)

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
  | .unit => .unit
  | .absurd x => .absurd x.toEditingTerm
  | .inl x => .inl x.toEditingTerm
  | .inr x => .inr x.toEditingTerm
  | .cases s l r => .cases s.toEditingTerm l.toEditingTerm r.toEditingTerm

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
      (typeArgument : Option (Ty n) := none)

structure Observation (n : Nat) where
  actual : Option (Ty n)
  tree : DisplayTree
  /-- First expected type at an occurrence of the tracked term variable. -/
  use : Option (Ty n) := none
  /-- Remaining result family of a call whose type argument is still unknown. -/
  residual : Option (Ty (n+1)) := none

private def observed (expected actual : Option (Ty n)) (inputs : List DisplayTree := [])
    (issue : Option Issue := none) (domain : Option (Ty n) := none)
    (compareResult := true) (use : Option (Ty n) := none)
    (typeArgument : Option (Ty n) := none) (residual : Option (Ty (n+1)) := none) : Observation n :=
  let mismatch := do
    let want ← expected
    let got ← actual
    if want = got then none else some (Issue.mismatch want got)
  ⟨actual, .node actual (.ofOption expected) domain (issue <|> (if compareResult then mismatch else none)) inputs typeArgument, use, residual⟩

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
  | .node actual expected domain issue inputs arg =>
    .node actual expected domain (issue <|> some extra) inputs arg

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

private def observeInstance (v : Observation n) (expected : Option (Ty n)) : Observation n :=
  match v.actual with
  | none => observed expected none [v.tree] (use := v.use)
  | some (.all b) =>
    match expected with
    | none => observed none b.unweaken? [v.tree] (use := v.use)
    | some goal =>
      match b.matchInstance goal with
      | .fixed w => observed expected (some goal) [v.tree] (use := v.use) (typeArgument := w)
      | .arbitrary => observed expected (some goal) [v.tree] (use := v.use)
      | .mismatch => observed expected none [v.tree] (some (.noInstance (.all b) goal)) (use := v.use)
  | some t => observed expected none [v.tree] (some (.expectedForall t)) (use := v.use)

private def fixedWitness : Ty.InstanceResult n → Option (Ty n)
  | .fixed w => some w
  | _ => none

-- The result goal can determine the input goal before visiting the argument.
-- If it does not, the argument can still determine the witness and the result.
private def observeInstanceCall (v : Observation n) (goal : Option (Ty n))
    (checkArg : Option (Ty n) → Option (Ty n) → Option (Ty n) → Observation n) : Observation n :=
  match v.actual with
  | some (.all (.arr d c)) =>
    let fromResult := goal.map c.matchInstance
    let resultWitness := fromResult.bind fixedWitness
    let want := resultWitness.map d.instantiate <|> d.unweaken?
    -- A function argument can have a known binder or body goal even while
    -- its whole type still mentions the open type variable.
    let x := checkArg want ((arrowDomain d).bind Ty.unweaken?) ((arrowResult d).bind Ty.unweaken?)
    let fromInput := x.actual.map d.matchInstance
    let witness := resultWitness <|> fromInput.bind fixedWitness
    let fnType := witness.map (Ty.arr d c).instantiate <|> (Ty.arr d c).unweaken?
    let result := fnType.bind arrowResult <|> c.unweaken?
    let fnGoal := (Ty.arr <$> (want <|> x.actual) <*> goal) <|> fnType
    let fn := observed fnGoal fnType [v.tree]
      (compareResult := false) (typeArgument := witness)
    let issue := match fromInput, want, x.actual with
      | some .mismatch, none, some t => some (.atInput 1 (.noInstance (.all d) t))
      | _, _, _ => match fromResult, result, goal with
        | some .mismatch, none, some t => some (.noInstance (.all c) t)
        | _, _, _ => none
    observed goal result [fn.tree, x.tree] issue (use := v.use <|> x.use)
      (residual := if witness.isNone then some c else none)
  | _ =>
    -- For ∀X. X the argument and result together specify an arrow witness.
    let x := checkArg none none none
    let issue := v.actual.bind fun t => match t with
      | .all b => if b.admitsArrow then none else some (.atInput 0 (.noFunctionInstance t))
      | _ => none
    let fn := observeInstance v (if issue.isSome then none else Ty.arr <$> x.actual <*> goal)
    observed goal (fn.actual.bind arrowResult) [fn.tree, x.tree] issue (use := v.use <|> x.use)

private def EditingTerm.isHole : EditingTerm → Bool
  | .hole _ => true
  | _ => false

private def EditingTerm.hasInstanceHead : EditingTerm → Bool
  | .inst _ => true
  | .app fn _ => fn.hasInstanceHead
  | _ => false

private def applyObserved (f : Observation n) (expected : Option (Ty n))
    (checkArg : Option (Ty n) → Option (Ty n) → Option (Ty n) → Observation n) : Observation n :=
  let domain := f.residual.bind arrowDomain
  let want := f.actual.bind arrowDomain <|> domain.bind Ty.unweaken?
  let x := checkArg want ((domain.bind arrowDomain).bind Ty.unweaken?) ((domain.bind arrowResult).bind Ty.unweaken?)
  let residual := f.residual.bind arrowResult
  let result := f.actual.bind arrowResult <|> residual.bind Ty.unweaken?
  let issue := (f.actual.bind fun t =>
    if (arrowDomain t).isNone then some (.atInput 0 (.expectedFunction t)) else none) <|> (do
      let family ← f.residual
      if family.admitsArrow then none else some (.atInput 0 (.noFunctionInstance (.all family)))) <|> (do
      let d ← domain
      let t ← x.actual
      if want.isNone && (d.matchInstance t matches .mismatch) then some (.atInput 1 (.noInstance (.all d) t)) else none) <|> (do
      let c ← residual
      let t ← expected
      if result.isNone && (c.matchInstance t matches .mismatch) then some (.noInstance (.all c) t) else none)
  observed expected result [f.tree, x.tree] issue (use := f.use <|> x.use) (residual := residual)

private abbrev InputProbe (n : Nat) := Option (Ty n) → Option (Ty n) → Option (Ty n) → Option (Ty n)

private def probeInputs (family : Option (Ty (n+1))) : List (InputProbe n) → List (Option (Ty n))
  | [] => []
  | probe :: rest =>
    let domain := family.bind arrowDomain
    let actual := probe (domain.bind Ty.unweaken?) ((domain.bind arrowDomain).bind Ty.unweaken?)
      ((domain.bind arrowResult).bind Ty.unweaken?)
    actual :: probeInputs (family.bind arrowResult) rest

-- Unknown bindings keep their place so outer variables still resolve correctly.
-- A missing premise leaves an observation unknown. Siblings are always visited.
private def observeTracking (scan : Bool) (track : Option Nat) (ctx : List (Option (Ty n))) (draft : EditingTerm) (expected : Option (Ty n))
    (binderHint resultHint : Option (Ty n) := none) (later : List (InputProbe n) := [])
    (finalGoal : Option (Ty n) := none) : Observation n :=
  match draft with
  | .unit => observed expected (some .unitTy)
  | .absurd x =>
    let v := observeTracking scan track ctx x (some .emptyTy)
    let actual := if v.actual = some .emptyTy then expected else none
    observed expected actual [v.tree] (use := v.use)
  | .hole _ => observed expected none
  | .var i => observed expected (ctx[i]?.join) (use := if track = some i then expected else none)
  | .pair l r =>
    let left := observeTracking scan track ctx l (expected.bind leftType)
    let right := observeTracking scan track ctx r (expected.bind rightType)
    let actual := Ty.prod <$> left.actual <*> right.actual
    let issue := expected.bind fun t => if (leftType t).isNone then some (.expectedPair t) else none
    observed expected actual [left.tree, right.tree] issue (compareResult := false) (use := left.use <|> right.use)
  | .lam body =>
    let bodyGoal := expected.bind arrowResult <|> resultHint
    let domain := expected.bind arrowDomain <|> binderHint <|> (do
      -- A search tracks one binder. Nested lambdas start their own searches
      -- only on the display pass, so searches never recursively spawn searches.
      if track.isSome then none
      else (observeTracking scan (some 0) (none :: ctx) body bodyGoal).use)
    let result := observeTracking scan (track.map Nat.succ) (domain :: ctx) body bodyGoal
    let actual := Ty.arr <$> domain <*> result.actual
    let issue := expected.bind fun t => if (arrowDomain t).isNone then some (.expectedFunction t) else none
    observed expected actual [result.tree] issue domain (compareResult := false) (use := result.use)
  | .fst p | .snd p =>
    let arg := observeTracking scan track ctx p none
    let actual := arg.actual.bind (match draft with | .fst _ => leftType | _ => rightType)
    let issue := arg.actual.bind fun t =>
      if (leftType t).isNone then some (.atInput 0 (.expectedPair t)) else none
    observed expected actual [arg.tree] issue (use := arg.use)
  | .app (.lam body) arg =>
    let x := observeTracking scan track ctx arg none
    let fnGoal := Ty.arr <$> x.actual <*> expected
    let fn := observeTracking scan track ctx (.lam body) fnGoal x.actual expected
    observed expected (fn.actual.bind arrowResult) [fn.tree, x.tree] (compareResult := false) (use := fn.use <|> x.use)
  | .app (.hole _) arg =>
    let x := observeTracking scan track ctx arg none
    let f := observed (Ty.arr <$> x.actual <*> expected) none
    observed expected none [f.tree, x.tree] (use := x.use)
  | .app (.inst value) arg =>
    let v := observeTracking scan track ctx value none
    let callGoal := if later.isEmpty then expected else do
      let .all family ← v.actual | none
      let first : InputProbe _ := fun want binder result =>
        (observeTracking false none ctx arg want binder result).actual
      let w ← family.callWitness (probeInputs (some family) (first :: later)) finalGoal
      arrowResult (family.instantiate w)
    observeInstanceCall v callGoal (fun want binder result => observeTracking scan track ctx arg want binder result)
  | .app (.app head first) arg =>
    let fn := EditingTerm.app head first
    let f := if scan && (!later.isEmpty || head.hasInstanceHead) then
      -- Probes never start another lookahead. The final pass uses the inferred
      -- domain to check this argument, including any holes or lambda binders.
      let hint : InputProbe _ := fun want binder result =>
        (observeTracking false none ctx arg want binder result).actual
      observeTracking true track ctx fn none (later := hint :: later)
        (finalGoal := if later.isEmpty then expected else finalGoal)
    else observeTracking scan track ctx fn none
    applyObserved f expected (fun want binder result => observeTracking scan track ctx arg want binder result)
  | .app fn arg =>
    let f := observeTracking scan track ctx fn none
    applyObserved f expected (fun want binder result => observeTracking scan track ctx arg want binder result)
  | .inl value | .inr value =>
    let sides := expected.bind sumParts
    let payloadGoal := sides.map (match draft with | .inl _ => Prod.fst | _ => Prod.snd)
    let v := observeTracking scan track ctx value payloadGoal
    let actual := do
      let (a, b) ← sides
      let payload ← v.actual
      return match draft with | .inl _ => Ty.sum payload b | _ => Ty.sum a payload
    observed expected actual [v.tree] (expected.bind sumIssue) (compareResult := false) (use := v.use)
  | .cases scrutinee left right =>
    let s := observeTracking scan track ctx scrutinee none
    let sides := s.actual.bind sumParts
    let a := sides.map Prod.fst
    let b := sides.map Prod.snd
    let l := observeTracking scan track ctx left (Ty.arr <$> a <*> expected) a expected
    let r := observeTracking scan track ctx right (Ty.arr <$> b <*> expected) b expected
    let actual := do
      let (da, db) ← sides
      let .arr la lr ← l.actual | none
      let .arr ra rr ← r.actual | none
      if da = la && db = ra && lr = rr then some lr else none
    let use := s.use <|> l.use <|> r.use
    if s.actual.isNone && scrutinee.isHole then
      let conflict := branchConflict expected l.actual r.actual
      let target := ExpectedType.ofSum (l.actual.bind arrowDomain) (r.actual.bind arrowDomain)
      let hole := DisplayTree.node none target none none []
      observed expected none [hole, branchForHole l expected, branchForHole r expected] conflict
        (compareResult := false) (use := use)
    else
      let issue := (s.actual.bind sumIssue).map (.atInput 0)
      observed expected actual [s.tree, l.tree, r.tree] issue (compareResult := false) (use := use)
  | .unpack pkg handler =>
    let s := observeTracking scan track ctx pkg none
    let payload := s.actual.bind fun t => match t with | .ex p => some p | _ => none
    let inner := ctx.map (Option.map Ty.weaken)
    let want := Ty.arr <$> payload <*> (expected.map Ty.weaken)
    let k := observeTracking scan track inner handler want payload (expected.map Ty.weaken)
    let issue := s.actual.bind fun t =>
      if payload.isNone then some (.atInput 0 (.expectedPackage t)) else none
    observed expected none [s.tree, k.tree] issue (use := s.use <|> k.use.bind Ty.unweaken?)
  | .poly body =>
    let goal := expected.bind fun t => match t with | .all b => some b | _ => none
    let inner := observeTracking scan track (ctx.map (Option.map Ty.weaken)) body goal
    let issue := expected.bind fun t => if goal.isNone then some (.expectedForall t) else none
    observed expected (inner.actual.map Ty.all) [inner.tree] issue (compareResult := false)
      (use := inner.use.bind Ty.unweaken?)
  | .inst value => observeInstance (observeTracking scan track ctx value none) expected
  | .pack value =>
    let v := observeTracking scan track ctx value none
    let issue := expected.bind fun t => match t with | .ex _ => none | _ => some (.expectedPackage t)
    observed expected none [v.tree] issue (use := v.use)

def observe (ctx : List (Option (Ty n))) (draft : EditingTerm) (expected : Option (Ty n))
    (binderHint resultHint : Option (Ty n) := none) : Observation n :=
  observeTracking true none ctx draft expected binderHint resultHint

/-- A declared argument fixes the displayed result on the workbench without
    an outer result goal or an annotation supplied by the editor. -/
theorem observe_inst_call_from_input (ctx : List (Option (Ty n))) (value : EditingTerm)
    (i : Nat) (d c : Ty (n+1)) (input w : Ty n)
    (poly : (observe ctx value none).actual = some (.all (.arr d c)))
    (arg : ctx[i]? = some (some input)) (fixed : d.matchInstance input = .fixed w) :
    (observe ctx (.app (.inst value) (.var i)) none).actual = some (c.instantiate w) := by
  unfold observe at poly ⊢
  rw [observeTracking]
  simp [observeInstanceCall, poly, observeTracking, observed, arg, fixedWitness, fixed,
    arrowResult, Ty.instantiate, Ty.subst]

/-- Without a supplied domain, the use in g x fixes the type of λx. g x. -/
theorem observe_lambda_call (ctx : List (Option (Ty n))) (i : Nat) (a b : Ty n)
    (goal : Option (Ty n)) (known : ctx[i]? = some (some (.arr a b))) :
    (observe ctx (.lam (.app (.var (i+1)) (.var 0))) none none goal).actual =
      some (.arr a b) := by
  simp [observe, observeTracking, observed, known, arrowDomain] <;> rfl

/-- For this draft, the inferred domain is the unique annotation admitted
    by the core's declarative typing rules. -/
theorem lambda_call_hasType_iff (ctx : Ctx n) (i : Nat) (a b domain result : Ty n)
    (known : ctx[i]? = some (.arr a b)) :
    HasType ctx (.lam domain (.app (.var (i+1)) (.var 0))) result ↔
      domain = a ∧ result = .arr a b := by
  rw [← infer_iff]
  by_cases h : domain = a
  · subst domain
    simp [infer, known, appResult, eq_comm]
  · simp [infer, known, appResult, h]

/-- No annotation for x can make ⟨f x, g x⟩ well typed if the declared
    domains of f and g differ. Their result types may be unrelated. -/
theorem conflicting_call_domains_exclude_typing (ctx : Ctx n) (i j : Nat) (a b c d : Ty n)
    (f : ctx[i]? = some (.arr a c)) (g : ctx[j]? = some (.arr b d)) (conflict : a ≠ b)
    (param result : Ty n) :
    ¬ HasType ctx (.lam param (.pair (.app (.var (i+1)) (.var 0))
      (.app (.var (j+1)) (.var 0)))) result := by
  intro typed
  have inferred := infer_complete typed
  by_cases h : param = a
  · subst param
    simp [infer, appResult, f, g, conflict] at inferred
  · simp [infer, appResult, f, h] at inferred

/-- Type abstraction checks the body at the next binder depth with the
    universal's body as its goal, even when the term has holes or errors. -/
theorem observe_poly_body (ctx : List (Option (Ty n))) (term : EditingTerm) (b : Ty (n+1)) :
    ∃ actual, (observe ctx (.poly term) (some (.all b))).tree =
      .node actual (.known (.all b)) none none
        [(observe (ctx.map (Option.map Ty.weaken)) term (some b)).tree] := by
  exact ⟨_, rfl⟩

/-- A supplied arrow domain survives every edit to the body. -/
theorem observe_lambda_known_domain (ctx : List (Option (Ty n))) (body : EditingTerm) (a b : Ty n) :
    ∃ actual issue children, (observe ctx (.lam body) (some (.arr a b))).tree =
      .node actual (.known (.arr a b)) (some a) issue children := by
  exact ⟨_, _, _, rfl⟩

/-- A failed or unknown left input cannot affect the observations of the right input. -/
theorem observe_pair_inputs (ctx : List (Option (Ty n))) (left right : EditingTerm) (a b : Ty n) :
    ∃ actual issue, (observe ctx (.pair left right) (some (.prod a b))).tree =
      .node actual (.known (.prod a b)) none issue
        [(observe ctx left (some a)).tree, (observe ctx right (some b)).tree] := by
  rw [observe]
  exact ⟨_, _, rfl⟩

def DisplayTree.problem : DisplayTree → Option Issue
  | .node _ _ _ issue _ _ => issue

/-- The editor reports an impossible specialization exactly when no type
    argument gives the requested result. -/
theorem observe_inst_noInstance_iff (ctx : List (Option (Ty n))) (value : EditingTerm)
    (body : Ty (n+1)) (target : Ty n) (known : (observe ctx value none).actual = some (.all body)) :
    (observe ctx (.inst value) (some target)).tree.problem = some (.noInstance (.all body) target) ↔
      ¬ ∃ w, body.instantiate w = target := by
  rw [← Ty.matchInstance_mismatch_iff]
  unfold observe at known ⊢
  rw [observeTracking]
  simp only [observeInstance, known]
  cases body.matchInstance target <;> simp [observed, DisplayTree.problem]

/-- A tag reports a shape error exactly when no choice of its two summands
    could give it the requested type. This holds for every payload, including holes. -/
theorem observe_injection_expectedSum_iff (ctx : List (Option (Ty n))) (v : EditingTerm)
    (goal : Ty n) (left : Bool) :
    (observe ctx (if left then .inl v else .inr v) (some goal)).tree.problem =
      some (.expectedSum goal) ↔ ¬ ∃ a b, goal = .sum a b := by
  cases left <;> cases goal <;> simp [observe, observeTracking, observed, DisplayTree.problem, sumIssue, sumParts]

/-- For a known sum and goal, each branch sees its own function type regardless of
    the holes or errors in the other branch. -/
theorem observe_cases_inputs (ctx : List (Option (Ty n))) (s l r : EditingTerm)
    (a b c : Ty n) (known : (observe ctx s none).actual = some (.sum a b)) :
    ∃ actual, (observe ctx (.cases s l r) (some c)).tree =
      .node actual (.known c) none none [(observe ctx s none).tree,
        (observe ctx l (some (.arr a c)) (some a) (some c)).tree,
        (observe ctx r (some (.arr b c)) (some b) (some c)).tree] := by
  unfold observe at known ⊢
  rw [observeTracking]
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
  unfold observe at known ⊢
  rw [observeTracking]
  simp only [known, Option.bind_some, Option.map_some, Option.isNone_some, Bool.false_eq_true, ↓reduceIte]
  exact ⟨_, _, _, rfl⟩

end Katazume
