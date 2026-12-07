import Katazume.Constraints
import Katazume.Preview

namespace Katazume
namespace ConstraintPreview

open Constraints

/-- Mirrors the board within one scope, recording which unknowns feed each label. -/
private inductive Plan (n : Nat) where
  | node (type : Expr n) (filled : Bool) (binder witness : Option (Expr n)) (children : List (Plan n))

private def Plan.type : Plan n → Expr n | .node t .. => t
private def Plan.filled : Plan n → Bool | .node _ yes .. => yes

private structure Problem (n : Nat) where
  next : Nat := 0
  equations : Equations n := []

private abbrev Builder (n : Nat) := StateT (Problem n) Option

private def freshId : Builder n Nat := do
  let s ← get
  set {s with next := s.next + 1}
  return s.next

private def fresh : Builder n (Expr n) := do return .unknown (← freshId)

private def equate (a b : Expr n) : Builder n Unit :=
  modify fun s => {s with equations := (a,b) :: s.equations}

private def node (type : Expr n) (children : List (Plan n) := [])
    (binder witness : Option (Expr n) := none) : Plan n :=
  .node type (children.all Plan.filled) binder witness children

-- Each constructor states only its own typing equation. Subterms share the
-- same problem, including both uses of a lambda binder and separate instances.
private def collect (ctx : List (Option (Expr n))) (draft : Draft) : Builder n (Plan n) :=
  match draft with
  | .var i => do
    let some t := ctx[i]?.join | failure
    return node t
  | .hole _ => do return .node (← fresh) false none none []
  | .lam body => do
    let a ← fresh
    let b ← collect (some a :: ctx) body
    return node (.binary .arr a b.type) [b] (binder := a)
  | .app fn arg => do
    let f ← collect ctx fn
    let x ← collect ctx arg
    let r ← fresh
    equate f.type (.binary .arr x.type r)
    return node r [f,x]
  | .pair l r => do
    let a ← collect ctx l
    let b ← collect ctx r
    return node (.binary .prod a.type b.type) [a,b]
  | .fst p | .snd p => do
    let pair ← collect ctx p
    let a ← fresh
    let b ← fresh
    equate pair.type (.binary .prod a b)
    return node (match draft with | .fst _ => a | _ => b) [pair]
  | .unit => return node (ground .unitTy)
  | .absurd x => do
    let v ← collect ctx x
    equate v.type (ground .emptyTy)
    return node (← fresh) [v]
  | .inl x => do
    let a ← collect ctx x
    return node (.binary .sum a.type (← fresh)) [a]
  | .inr x => do
    let b ← collect ctx x
    return node (.binary .sum (← fresh) b.type) [b]
  | .cases s left right => do
    let scrutinee ← collect ctx s
    let l ← collect ctx left
    let r ← collect ctx right
    let a ← fresh
    let b ← fresh
    let c ← fresh
    equate scrutinee.type (.binary .sum a b)
    equate l.type (.binary .arr a c)
    equate r.type (.binary .arr b c)
    return node c [scrutinee,l,r]
  | .inst value => do
    let v ← collect ctx value
    let .rigid (.all family) := v.type | failure
    let id ← freshId
    let some result := openFamily id family | failure
    return node result [v] (witness := some (.unknown id))
  | .poly _ | .pack _ | .unpack .. => failure

-- Reuse the display pass's equations and binder variables. Reconstruction
-- follows the source draft; the caller checks both erasure and typing.
private def annotate (bs : Bindings n) : Draft → Plan n → Option (Term n)
  | .inst v, .node _ _ _ (some w) [value] =>
    Term.inst <$> complete bs w 256 <*> annotate bs v value
  | .var i, _ => some (.var i)
  | .unit, _ => some .unit
  | .absurd x, .node result _ _ _ [value] =>
    Term.absurd <$> complete bs result 256 <*> annotate bs x value
  | .lam b, .node _ _ (some domain) _ [body] =>
    Term.lam <$> complete bs domain 256 <*> annotate bs b body
  | .app f x, .node _ _ _ _ [fn,arg] => Term.app <$> annotate bs f fn <*> annotate bs x arg
  | .pair l r, .node _ _ _ _ [left,right] => Term.pair <$> annotate bs l left <*> annotate bs r right
  | .fst p, .node _ _ _ _ [pair] => Term.fst <$> annotate bs p pair
  | .snd p, .node _ _ _ _ [pair] => Term.snd <$> annotate bs p pair
  | .inl x, .node (.binary .sum _ b) _ _ _ [value] =>
    Term.inl <$> complete bs b 256 <*> annotate bs x value
  | .inr x, .node (.binary .sum a _) _ _ _ [value] =>
    Term.inr <$> complete bs a 256 <*> annotate bs x value
  | .cases s l r, .node _ _ _ _ [scrutinee,left,right] =>
    Term.cases <$> annotate bs s scrutinee <*> annotate bs l left <*> annotate bs r right
  | _, _ => none

private def constrain (ctx : Ctx n) (draft : Draft) (want : Expr n) :
    Builder n (Bindings n → Option (Term n)) := do
  let plan ← collect (ctx.map (fun t => some (ground t))) draft
  equate plan.type want
  return fun bs => annotate bs draft plan

-- A concrete specialization can also supply the type required by an eliminator.
-- Its other premises are then checked in their own scopes (possibly under ∀).
private def specializeHead (ctx : Ctx n) (value : Draft) (resultHint : Option (Ty n)) :
    Option (Term n × Ty n) := do
  let view ← (elaborate ctx value none).toOption
  let .all family := view.type | none
  let witness := match family, resultHint with
    | .arr _ result, some target => result.instanceArgument target
    | _, _ => .unitTy
  return (.inst witness (← view.term), family.instantiate witness)

private def proposeElimination (ctx : Ctx n) (draft : Draft) (goal : Ty n) : Option (Term n) := do
  match draft with
  | .app (.inst v) x =>
    let (f, .arr a b) ← specializeHead ctx v (some goal) | none
    guard (b = goal)
    return .app f (← accept ctx x a)
  | .cases (.inst v) l r =>
    let (s, .sum a b) ← specializeHead ctx v none | none
    return .cases s (← accept ctx l (.arr a goal)) (← accept ctx r (.arr b goal))
  | _ => none

/-- A hidden witness and the payload's lambda domains share one system of
    equations, all in the surrounding scope. Failure is inconclusive. -/
private def proposeConstraints (ctx : Ctx n) (draft : Draft) (goal : Ty n) : Option (Term n) := do
  let task : Builder n (Bindings n → Option (Term n)) := do
    match draft, goal with
    | .pack value, .ex family =>
      let id ← freshId
      let some want := openFamily id family | failure
      let payload ← constrain ctx value want
      return fun bs => Term.pack family <$> complete bs (.unknown id) 256 <*> payload bs
    | _, _ => constrain ctx draft (ground goal)
  let (build, state) ← task.run {}
  let bs ← solve 2048 [] state.equations
  build bs

def propose (ctx : Ctx n) (draft : Draft) (goal : Ty n) : Option (Term n) :=
  proposeConstraints ctx draft goal <|> proposeElimination ctx draft goal

private def enrichChildren (update : Plan n → DisplayTree → DisplayTree) :
    List (Plan n) → List DisplayTree → List DisplayTree
  | p :: ps, t :: ts => update p t :: enrichChildren update ps ts
  | _, ts => ts

-- Only enrich missing display facts. A hole has an expected type and never an
-- inferred label. Existing local facts and diagnostics survive solver failure.
private def enrich (bs : Bindings n) : Nat → Plan n → DisplayTree → DisplayTree
  | 0, _, tree => tree
  | fuel+1, .node t filled binder witness slots, tree@(@DisplayTree.node m actual want domain issue children arg) =>
    if h : n = m then
      let read := fun e => (resolved bs e 256).map (fun ty => h ▸ ty)
      let inferred := actual <|> (if filled then read t else none)
      let expected := match want with
        | .unknown => if !filled && slots.isEmpty then ExpectedType.ofOption (read t) else want
        | .sum .. => (read t).map ExpectedType.known |>.getD want
        | _ => want
      .node inferred expected (domain <|> binder.bind read) issue
        (enrichChildren (enrich bs fuel) slots children) (arg <|> witness.bind read)
    else tree

mutual
  private def allLabelsKnown : DisplayTree → Bool
    | .node actual _ _ _ children _ => actual.isSome && childLabelsKnown children

  private def childLabelsKnown : List DisplayTree → Bool
    | [] => true
    | t :: ts => allLabelsKnown t && childLabelsKnown ts
end

/-- Fall back to the existing local diagnostics on conflict, unsupported
    scope transitions, or exhausted work budget. -/
def observe (ctx : List (Option (Ty n))) (draft : Draft) (expected : Option (Ty n))
    (binderHint resultHint : Option (Ty n) := none) : Observation n := Id.run do
  let base := Katazume.observe ctx draft expected binderHint resultHint
  if allLabelsKnown base.tree then return base
  let some (plan, state) := (collect (ctx.map (Option.map ground)) draft).run {} | return base
  let mut eqs := state.equations
  if let some t := expected then eqs := (plan.type, ground t) :: eqs
  else if let .lam _ := draft then
    if let .binary .arr a b := plan.type then
      if let some t := binderHint then eqs := (a, ground t) :: eqs
      if let some t := resultHint then eqs := (b, ground t) :: eqs
  if state.next == 0 || eqs.isEmpty then return base
  let some bs := solve 2048 [] eqs | return base
  let actual := base.actual <|> (if plan.filled then resolved bs plan.type 256 else none)
  return {base with actual, tree := enrich bs 256 plan base.tree}

end ConstraintPreview
end Katazume
