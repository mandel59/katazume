import Katazume.Types

namespace Katazume

inductive Term : Nat → Type where
  | var (index : Nat) : Term n
  | lam (domain : Ty n) (body : Term n) : Term n
  | app (fn arg : Term n) : Term n
  | pair (left right : Term n) : Term n
  | fst (pair : Term n) : Term n
  | snd (pair : Term n) : Term n
  | pack (body : Ty (n+1)) (witness : Ty n) (value : Term n) : Term n
  | unpack (result : Ty n) (pkg : Term n) (handler : Term (n+1)) : Term n
  | inl (right : Ty n) (value : Term n) : Term n
  | inr (left : Ty n) (value : Term n) : Term n
  | cases (scrutinee left right : Term n) : Term n
  | unit : Term n
  | absurd (result : Ty n) (value : Term n) : Term n
  | poly (body : Term (n+1)) : Term n
  | inst (argument : Ty n) (value : Term n) : Term n
  deriving Repr

inductive HasType : {n : Nat} → Ctx n → Term n → Ty n → Prop where
  | var : Γ[i]? = some A → HasType Γ (.var i) A
  | lam : HasType (A :: Γ) body B → HasType Γ (.lam A body) (.arr A B)
  | app : HasType Γ fn (.arr A B) → HasType Γ arg A → HasType Γ (.app fn arg) B
  | pair : HasType Γ l A → HasType Γ r B → HasType Γ (.pair l r) (.prod A B)
  | fst : HasType Γ p (.prod A B) → HasType Γ (.fst p) A
  | snd : HasType Γ p (.prod A B) → HasType Γ (.snd p) B
  | pack : HasType Γ v (P.instantiate W) → HasType Γ (.pack P W v) (.ex P)
  | unpack : HasType Γ s (.ex P) →
      HasType (Γ.map Ty.weaken) k (.arr P C.weaken) →
      HasType Γ (.unpack C s k) C

  | inl : HasType Γ x A → HasType Γ (.inl B x) (.sum A B)
  | inr : HasType Γ x B → HasType Γ (.inr A x) (.sum A B)
  | cases : HasType Γ s (.sum A B) → HasType Γ l (.arr A C) → HasType Γ r (.arr B C) →
      HasType Γ (.cases s l r) C
  | unit : HasType Γ .unit .unitTy
  | absurd : HasType Γ x .emptyTy → HasType Γ (.absurd C x) C

  | poly : HasType (Γ.map Ty.weaken) b P → HasType Γ (.poly b) (.all P)
  | inst : HasType Γ v (.all P) → HasType Γ (.inst W v) (P.instantiate W)

private def instanceType (w : Ty n) : Ty n → Option (Ty n)
  | .all p => some (p.instantiate w)
  | _ => none

private def casesResult : Ty n → Ty n → Ty n → Option (Ty n)
  | .sum A B, .arr L C, right => if A = L ∧ right = .arr B C then some C else none
  | _, _, _ => none

def appResult : Ty n → Ty n → Option (Ty n)
  | .arr A B, arg => if arg = A then some B else none
  | _, _ => none

def leftType : Ty n → Option (Ty n)
  | .prod A _ => some A
  | _ => none

def rightType : Ty n → Option (Ty n)
  | .prod _ B => some B
  | _ => none

private def unpackResult (pkg : Ty n) (handler : Ty (n+1)) (C : Ty n) : Option (Ty n) :=
  match pkg with
  | .ex P => if handler = .arr P C.weaken then some C else none
  | _ => none

def infer (Γ : Ctx n) : Term n → Option (Ty n)
  | .var i => Γ[i]?
  | .lam A body => (infer (A :: Γ) body).map (.arr A)
  | .app fn arg => do appResult (← infer Γ fn) (← infer Γ arg)
  | .pair l r => do return .prod (← infer Γ l) (← infer Γ r)
  | .fst p => (infer Γ p).bind leftType
  | .snd p => (infer Γ p).bind rightType
  | .pack P W v => do
    let V ← infer Γ v
    if V = P.instantiate W then some (.ex P) else none
  | .unpack C s k => do unpackResult (← infer Γ s) (← infer (Γ.map Ty.weaken) k) C

  | .inl B x => (infer Γ x).map (.sum · B)
  | .inr A x => (infer Γ x).map (.sum A)
  | .cases s l r => do casesResult (← infer Γ s) (← infer Γ l) (← infer Γ r)

  | .unit => some .unitTy
  | .absurd C x => if infer Γ x = some .emptyTy then some C else none

  | .poly b => (infer (Γ.map Ty.weaken) b).map .all
  | .inst w v => (infer Γ v).bind (instanceType w)

theorem infer_complete (h : HasType Γ t T) : infer Γ t = some T := by
  induction h <;> simp_all [infer, appResult, leftType, rightType, unpackResult, casesResult, instanceType]

private theorem appResult_spec {F A B : Ty n} (h : appResult F A = some B) :
    F = .arr A B := by
  cases F <;> simp_all [appResult]

private theorem leftType_spec {P A : Ty n} (h : leftType P = some A) :
    ∃ B, P = .prod A B := by
  cases P <;> simp_all [leftType]

private theorem rightType_spec {P B : Ty n} (h : rightType P = some B) :
    ∃ A, P = .prod A B := by
  cases P <;> simp_all [rightType]

private theorem unpackResult_spec {S C T : Ty n} {F : Ty (n+1)}
    (h : unpackResult S F C = some T) :
    ∃ P, S = .ex P ∧ F = .arr P C.weaken ∧ C = T := by
  cases S <;> simp_all [unpackResult]

private theorem casesResult_spec {S L R C : Ty n} (h : casesResult S L R = some C) :
    ∃ A B, S = .sum A B ∧ L = .arr A C ∧ R = .arr B C := by
  cases S <;> cases L <;> simp_all [casesResult]

theorem infer_sound {Γ : Ctx n} {t : Term n} {T : Ty n} (h : infer Γ t = some T) :
    HasType Γ t T := by
  induction t with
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
  | pack P W v ih =>
    obtain ⟨V, hv, hr⟩ := Option.bind_eq_some_iff.mp h
    split at hr
    next eq =>
      cases eq
      cases hr
      exact .pack (ih hv)
    next => contradiction
  | unpack C s k ihS ihK =>
    obtain ⟨S, hs, rest⟩ := Option.bind_eq_some_iff.mp h
    obtain ⟨F, hk, hr⟩ := Option.bind_eq_some_iff.mp rest
    obtain ⟨P, rfl, rfl, rfl⟩ := unpackResult_spec hr
    exact .unpack (ihS hs) (ihK hk)

  | inl B x ih =>
    obtain ⟨A, hx, rfl⟩ := Option.map_eq_some_iff.mp h
    exact .inl (ih hx)
  | inr A x ih =>
    obtain ⟨B, hx, rfl⟩ := Option.map_eq_some_iff.mp h
    exact .inr (ih hx)
  | cases s l r ihS ihL ihR =>
    obtain ⟨S, hs, rest⟩ := Option.bind_eq_some_iff.mp h
    obtain ⟨L, hl, rest⟩ := Option.bind_eq_some_iff.mp rest
    obtain ⟨R, hr, result⟩ := Option.bind_eq_some_iff.mp rest
    obtain ⟨_, _, rfl, rfl, rfl⟩ := casesResult_spec result
    exact .cases (ihS hs) (ihL hl) (ihR hr)

  | unit => cases h; exact .unit
  | absurd C x ih =>
    simp only [infer] at h
    split at h
    next hx => cases h; exact .absurd (ih hx)
    next => contradiction

  | poly b ih =>
    obtain ⟨P,hb,rfl⟩ := Option.map_eq_some_iff.mp h
    exact .poly (ih hb)
  | inst w v ih =>
    obtain ⟨V,hv,eq⟩ := Option.bind_eq_some_iff.mp h
    cases V <;> simp_all [instanceType]
    subst_vars
    exact .inst (ih hv)

theorem infer_iff : infer Γ t = some T ↔ HasType Γ t T :=
  ⟨infer_sound, infer_complete⟩

-- Opening ∃X. X cannot turn its payload into any externally chosen type C.
theorem no_hidden_escape (Γ : Ctx n) (C : Ty n) :
    ¬ HasType ((Ty.ex (.bound 0)) :: Γ)
      (.unpack C (.var 0) (.lam (.bound 0) (.var 0))) C := by
  intro derivation
  have h := infer_complete derivation
  simp [infer, unpackResult, Ne.symm (Ty.weaken_ne_fresh C)] at h

end Katazume
