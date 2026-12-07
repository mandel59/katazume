import Katazume.Core

namespace Katazume

inductive Draft where
  | var (index : Nat)
  | lam (body : Draft)
  | app (fn arg : Draft)
  | pair (left right : Draft)
  | fst (pair : Draft)
  | snd (pair : Draft)
  | pack (value : Draft)
  | unpack (pkg handler : Draft)
  | hole (id : Nat)
  | inl (value : Draft)
  | inr (value : Draft)
  | cases (scrutinee left right : Draft)
  | unit
  | absurd (value : Draft)
  | poly (body : Draft)
  | inst (value : Draft)
  deriving DecidableEq, Repr

def erase : Term n → Draft
  | .var i => .var i
  | .lam _ body => .lam (erase body)
  | .app f x => .app (erase f) (erase x)
  | .pair l r => .pair (erase l) (erase r)
  | .fst p => .fst (erase p)
  | .snd p => .snd (erase p)
  | .pack _ _ v => .pack (erase v)
  | .unpack _ s k => .unpack (erase s) (erase k)

  | .inl _ x => .inl (erase x)
  | .inr _ x => .inr (erase x)
  | .cases s l r => .cases (erase s) (erase l) (erase r)
  | .poly b => .poly (erase b)
  | .inst _ v => .inst (erase v)
  | .unit => .unit
  | .absurd _ x => .absurd (erase x)

structure Goal where
  depth : Nat
  id : Nat
  ctx : Ctx depth
  expected : Ty depth
  deriving DecidableEq, Repr

inductive Issue where
  | unbound (index : Nat)
  | needType
  | expectedFunction (found : Ty n)
  | expectedPair (found : Ty n)
  | expectedPackage (found : Ty n)
  | atInput (slot : Nat) (cause : Issue)
  | inUnpackHandler (payload : Ty (n+1)) (cause : Issue)
  | mismatch (expected found : Ty n)
  | expectedSum (found : Ty n)
  | branchResults (left right : Ty n)
  | expectedForall (found : Ty n)
  | noInstance (universal target : Ty n)
  | noFunctionInstance (universal : Ty n)
  deriving Repr

structure View (n : Nat) where
  type : Ty n
  term : Option (Term n)
  goals : List Goal := []
  deriving Repr

-- Only construct a complete term when both children are complete.
private def combine (op : Term n → Term n → Term n) (T : Ty n) (l r : View n) : View n :=
  ⟨T, (do return op (← l.term) (← r.term)), l.goals ++ r.goals⟩

def elaborate (Γ : Ctx n) (d : Draft) (expected : Option (Ty n)) : Except Issue (View n) := do
  let v : View n ← match d with
    | .var i => do
      let some T := Γ[i]? | throw (.unbound i)
      pure ⟨T, some (.var i), []⟩
    | .hole id => do
      let some T := expected | throw .needType
      pure ⟨T, none, [⟨n, id, Γ, T⟩]⟩
    | .lam body => do
      let some T := expected | throw .needType
      let .arr A B := T | throw (.expectedFunction T)
      let b ← (elaborate (A :: Γ) body (some B)).mapError (.atInput 0)
      pure ⟨T, b.term.map (.lam A), b.goals⟩
    | .app (.lam body) arg => do
      -- The argument supplies the type missing from the function's binder.
      let x ← (elaborate Γ arg none).mapError (.atInput 1)
      let b ← (elaborate (x.type :: Γ) body expected).mapError
        (fun err => .atInput 0 (.atInput 0 err))
      pure (combine (fun t u => .app (.lam x.type t) u) b.type b x)
    | .app fn arg => do
      let f ← (elaborate Γ fn none).mapError (.atInput 0)
      let .arr A B := f.type | throw (.atInput 0 (.expectedFunction f.type))
      let x ← (elaborate Γ arg (some A)).mapError (.atInput 1)
      pure (combine .app B f x)
    | .pair left right => do
      let (A, B) ← match expected with
        | some (.prod A B) => pure (some A, some B)
        | some T => throw (.expectedPair T)
        | none => pure (none, none)
      let l ← (elaborate Γ left A).mapError (.atInput 0)
      let r ← (elaborate Γ right B).mapError (.atInput 1)
      pure (combine .pair (.prod l.type r.type) l r)
    | .fst p => do
      let v ← (elaborate Γ p none).mapError (.atInput 0)
      let .prod A _ := v.type | throw (.atInput 0 (.expectedPair v.type))
      pure ⟨A, v.term.map .fst, v.goals⟩
    | .snd p => do
      let v ← (elaborate Γ p none).mapError (.atInput 0)
      let .prod _ B := v.type | throw (.atInput 0 (.expectedPair v.type))
      pure ⟨B, v.term.map .snd, v.goals⟩
    | .poly b => do
      let some T := expected | throw .needType
      let .all P := T | throw (.expectedForall T)
      let v ← (elaborate (Γ.map Ty.weaken) b (some P)).mapError (.atInput 0)
      pure ⟨T, v.term.map .poly, v.goals⟩
    | .inst v => do
      let some T := expected | throw .needType
      let f ← (elaborate Γ v none).mapError (.atInput 0)
      let .all P := f.type | throw (.atInput 0 (.expectedForall f.type))
      let w := P.instanceArgument T
      if P.instantiate w != T then throw (.noInstance f.type T)
      pure ⟨T, f.term.map (.inst w), f.goals⟩
    | .unit => pure ⟨.unitTy, some .unit, []⟩
    | .absurd x => do
      let some C := expected | throw .needType
      let v ← (elaborate Γ x (some .emptyTy)).mapError (.atInput 0)
      pure ⟨C, v.term.map (.absurd C), v.goals⟩
    | .inl x => do
      let some T := expected | throw .needType
      let .sum A B := T | throw (.expectedSum T)
      let v ← (elaborate Γ x (some A)).mapError (.atInput 0)
      pure ⟨T, v.term.map (.inl B), v.goals⟩
    | .inr x => do
      let some T := expected | throw .needType
      let .sum A B := T | throw (.expectedSum T)
      let v ← (elaborate Γ x (some B)).mapError (.atInput 0)
      pure ⟨T, v.term.map (.inr A), v.goals⟩
    | .cases s l r => do
      let some C := expected | throw .needType
      let v ← (elaborate Γ s none).mapError (.atInput 0)
      let .sum A B := v.type | throw (.atInput 0 (.expectedSum v.type))
      let left ← (elaborate Γ l (some (.arr A C))).mapError (.atInput 1)
      let right ← (elaborate Γ r (some (.arr B C))).mapError (.atInput 2)
      pure ⟨C, (do return .cases (← v.term) (← left.term) (← right.term)), v.goals ++ left.goals ++ right.goals⟩
    | .pack value => do
      let some T := expected | throw .needType
      let .ex P := T | throw (.expectedPackage T)
      let v ← (elaborate Γ value none).mapError (.atInput 0)
      let some W := Ty.witnessCandidate 0 P v.type | throw .needType
      let target := P.instantiate W
      if target != v.type then throw (.atInput 0 (.mismatch target v.type))
      pure ⟨T, v.term.map (.pack P W), v.goals⟩
    | .unpack pkg handler => do
      let s ← (elaborate Γ pkg none).mapError (.atInput 0)
      let .ex P := s.type | throw (.atInput 0 (.expectedPackage s.type))
      let some C := expected | throw .needType
      let k ← (elaborate (Γ.map Ty.weaken) handler (some (.arr P C.weaken))).mapError
        (.inUnpackHandler P)
      pure ⟨C, (do return .unpack C (← s.term) (← k.term)), s.goals ++ k.goals⟩
  if let some T := expected then
    if v.type != T then throw (.mismatch T v.type)
  return v

-- For every failing handler (not just a particular projection), the reported
-- payload comes from the package rather than from the handler's attempted use.
theorem unpack_handler_error {Γ : Ctx n} {pkg k : Draft} {s : View n}
    {P : Ty (n+1)} {C : Ty n} {reason : Issue}
    (hs : elaborate Γ pkg none = .ok s) (hP : s.type = .ex P)
    (hk : elaborate (Γ.map Ty.weaken) k (some (.arr P C.weaken)) = .error reason) :
    elaborate Γ (.unpack pkg k) (some C) = .error (.inUnpackHandler P reason) := by
  rw [elaborate]
  simp [hs, hP, hk, Except.mapError, bind, Except.bind]

-- Re-check the candidate against both the original board and the declared goal.
-- Soundness of acceptance does not depend on trusting the elaborator.
def accept (Γ : Ctx n) (d : Draft) (T : Ty n) : Option (Term n) := do
  let v ← (elaborate Γ d (some T)).toOption
  let t ← v.term
  if erase t = d ∧ infer Γ t = some T then some t else none

theorem accept_sound {Γ : Ctx n} {d : Draft} {T : Ty n} {t : Term n} (h : accept Γ d T = some t) :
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
