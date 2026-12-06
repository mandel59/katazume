import Std

namespace Katazume

inductive Ty where
  | atom (name : String)
  | arr (domain codomain : Ty)
  | prod (left right : Ty)
  deriving DecidableEq, Repr

-- Index zero denotes the nearest binder. Free assumptions follow the binders.
abbrev Ctx := List Ty

inductive Term where
  | var (index : Nat)
  | lam (domain : Ty) (body : Term)
  | app (fn arg : Term)
  | pair (left right : Term)
  | fst (pair : Term)
  | snd (pair : Term)
  deriving Repr

inductive HasType : Ctx → Term → Ty → Prop where
  | var : Γ[i]? = some A → HasType Γ (.var i) A
  | lam : HasType (A :: Γ) body B → HasType Γ (.lam A body) (.arr A B)
  | app : HasType Γ fn (.arr A B) → HasType Γ arg A → HasType Γ (.app fn arg) B
  | pair : HasType Γ l A → HasType Γ r B → HasType Γ (.pair l r) (.prod A B)
  | fst : HasType Γ p (.prod A B) → HasType Γ (.fst p) A
  | snd : HasType Γ p (.prod A B) → HasType Γ (.snd p) B

def appResult : Ty → Ty → Option Ty
  | .arr A B, arg => if arg = A then some B else none
  | _, _ => none

def leftType : Ty → Option Ty
  | .prod A _ => some A
  | _ => none

def rightType : Ty → Option Ty
  | .prod _ B => some B
  | _ => none

def infer (Γ : Ctx) : Term → Option Ty
  | .var i => Γ[i]?
  | .lam A body => (infer (A :: Γ) body).map (.arr A)
  | .app fn arg => do appResult (← infer Γ fn) (← infer Γ arg)
  | .pair l r => do return .prod (← infer Γ l) (← infer Γ r)
  | .fst p => (infer Γ p).bind leftType
  | .snd p => (infer Γ p).bind rightType

theorem infer_complete (h : HasType Γ t T) : infer Γ t = some T := by
  induction h <;> simp_all [infer, appResult, leftType, rightType]

private theorem appResult_spec {F A B : Ty} (h : appResult F A = some B) :
    F = .arr A B := by
  cases F <;> simp_all [appResult]

private theorem leftType_spec {P A : Ty} (h : leftType P = some A) :
    ∃ B, P = .prod A B := by
  cases P <;> simp_all [leftType]

private theorem rightType_spec {P B : Ty} (h : rightType P = some B) :
    ∃ A, P = .prod A B := by
  cases P <;> simp_all [rightType]

theorem infer_sound {Γ : Ctx} {t : Term} {T : Ty} (h : infer Γ t = some T) :
    HasType Γ t T := by
  induction t generalizing Γ T with
  | var => exact .var h
  | lam A body ih =>
    obtain ⟨B, hb, rfl⟩ := Option.map_eq_some_iff.mp h
    exact .lam (ih hb)
  | app fn arg ihFn ihArg =>
    obtain ⟨F, hf, rest⟩ := Option.bind_eq_some_iff.mp h
    obtain ⟨A, ha, hr⟩ := Option.bind_eq_some_iff.mp rest
    obtain rfl := appResult_spec hr
    exact .app (ihFn hf) (ihArg ha)
  | pair l r ihL ihR =>
    obtain ⟨A, hl, rest⟩ := Option.bind_eq_some_iff.mp h
    obtain ⟨B, hr, eq⟩ := Option.bind_eq_some_iff.mp rest
    cases eq
    exact .pair (ihL hl) (ihR hr)
  | fst p ih =>
    obtain ⟨P, hp, hr⟩ := Option.bind_eq_some_iff.mp h
    obtain ⟨_, rfl⟩ := leftType_spec hr
    exact .fst (ih hp)
  | snd p ih =>
    obtain ⟨P, hp, hr⟩ := Option.bind_eq_some_iff.mp h
    obtain ⟨_, rfl⟩ := rightType_spec hr
    exact .snd (ih hp)

theorem infer_iff : infer Γ t = some T ↔ HasType Γ t T :=
  ⟨infer_sound, infer_complete⟩

end Katazume
