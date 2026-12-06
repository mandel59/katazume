import Katazume.Core

namespace Katazume

inductive Draft where
  | var (index : Nat)
  | lam (body : Draft)
  | app (fn arg : Draft)
  | pair (left right : Draft)
  | fst (pair : Draft)
  | snd (pair : Draft)
  | hole (id : Nat)
  deriving DecidableEq, Repr

def erase : Term → Draft
  | .var i => .var i
  | .lam _ body => .lam (erase body)
  | .app f x => .app (erase f) (erase x)
  | .pair l r => .pair (erase l) (erase r)
  | .fst p => .fst (erase p)
  | .snd p => .snd (erase p)

structure Goal where
  id : Nat
  ctx : Ctx
  expected : Ty
  deriving DecidableEq, Repr

inductive Issue where
  | unbound (index : Nat)
  | needType
  | expectedFunction (found : Ty)
  | expectedPair (found : Ty)
  | mismatch (expected found : Ty)
  deriving Repr

structure View where
  type : Ty
  term : Option Term
  goals : List Goal := []
  deriving Repr

-- Only construct a complete term when both children are complete.
private def combine (op : Term → Term → Term) (T : Ty) (l r : View) : View :=
  ⟨T, (do return op (← l.term) (← r.term)), l.goals ++ r.goals⟩

def elaborate (Γ : Ctx) (d : Draft) (expected : Option Ty) : Except Issue View := do
  let v : View ← match d with
    | .var i => do
      let some T := Γ[i]? | throw (.unbound i)
      pure ⟨T, some (.var i), []⟩
    | .hole id => do
      let some T := expected | throw .needType
      pure ⟨T, none, [⟨id, Γ, T⟩]⟩
    | .lam body => do
      let some T := expected | throw .needType
      let .arr A B := T | throw (.expectedFunction T)
      let b ← elaborate (A :: Γ) body (some B)
      pure ⟨T, b.term.map (.lam A), b.goals⟩
    | .app fn arg => do
      let f ← elaborate Γ fn none
      let .arr A B := f.type | throw (.expectedFunction f.type)
      let x ← elaborate Γ arg (some A)
      pure (combine .app B f x)
    | .pair left right => do
      let (A, B) ← match expected with
        | some (.prod A B) => pure (some A, some B)
        | some T => throw (.expectedPair T)
        | none => pure (none, none)
      let l ← elaborate Γ left A
      let r ← elaborate Γ right B
      pure (combine .pair (.prod l.type r.type) l r)
    | .fst p => do
      let v ← elaborate Γ p none
      let .prod A _ := v.type | throw (.expectedPair v.type)
      pure ⟨A, v.term.map .fst, v.goals⟩
    | .snd p => do
      let v ← elaborate Γ p none
      let .prod _ B := v.type | throw (.expectedPair v.type)
      pure ⟨B, v.term.map .snd, v.goals⟩
  if let some T := expected then
    if v.type != T then throw (.mismatch T v.type)
  return v

-- Re-check the candidate against both the original board and the declared goal.
-- Soundness of acceptance does not depend on trusting the elaborator.
def accept (Γ : Ctx) (d : Draft) (T : Ty) : Option Term := do
  let v ← (elaborate Γ d (some T)).toOption
  let t ← v.term
  if erase t = d ∧ infer Γ t = some T then some t else none

theorem accept_sound {Γ d T t} (h : accept Γ d T = some t) :
    erase t = d ∧ HasType Γ t T := by
  unfold accept at h
  obtain ⟨v, _, rest⟩ := Option.bind_eq_some_iff.mp h
  obtain ⟨candidate, _, result⟩ := Option.bind_eq_some_iff.mp rest
  split at result
  next verified =>
    cases result
    exact ⟨verified.1, infer_sound verified.2⟩
  next => contradiction

end Katazume
