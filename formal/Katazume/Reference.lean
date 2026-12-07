import Katazume.Editor

namespace Katazume.Reference

/-- A verdict about this exact unannotated board, independent of editor hints. -/
def Admits (Γ : Ctx n) (d : Draft) (goal : Ty n) : Prop :=
  ∃ t, erase t = d ∧ HasType Γ t goal

-- These constructors need no annotations, so there is at most one explicit term.
private def readRigid : Draft → Option (Term n)
  | .var i => some (.var i)
  | .app f x => Term.app <$> readRigid f <*> readRigid x
  | .pair l r => Term.pair <$> readRigid l <*> readRigid r
  | .fst p => Term.fst <$> readRigid p
  | .snd p => Term.snd <$> readRigid p
  | _ => none

private theorem read_erase (t : Term n) :
    readRigid (erase t) = (none : Option (Term n)) ∨ readRigid (erase t) = some t := by
  induction t with
  | var | lam | pack | unpack => simp [erase,readRigid]
  | app l r hl hr | pair l r hl hr =>
    rcases hl with h | h <;> rcases hr with k | k <;>
      simp only [erase,readRigid,h,k] <;> first | exact Or.inl rfl | exact Or.inr rfl
  | fst p hp | snd p hp => rcases hp with h | h <;> simp [erase,readRigid,h]

private theorem erase_read (d : Draft) : ∀ {s : Term n}, readRigid d = some s → erase s = d := by
  induction d with
  | var => intro s h; cases h; rfl
  | lam | pack | unpack | hole => simp [readRigid]
  | app l r hl hr | pair l r hl hr =>
    intro s h
    cases a : readRigid (n:=n) l <;> cases b : readRigid (n:=n) r <;>
      simp only [readRigid,a,b] at h <;> cases h
    simp [erase,hl a,hr b]
  | fst p hp | snd p hp =>
    intro s h
    cases a : readRigid (n:=n) p <;> simp [readRigid,a] at h
    rw [← h]; simp [erase,hp a]

private theorem rigid_iff (h : readRigid d = some t) :
    Admits Γ d T ↔ infer Γ t = some T := by
  constructor
  · rintro ⟨v, hv, ht⟩
    rcases read_erase v with no | yes
    · simp [hv,h] at no
    · rw [hv,h] at yes
      cases yes; exact infer_complete ht
  · intro ht
    exact ⟨_, erase_read _ h, infer_sound ht⟩

private theorem lam_iff : Admits Γ (.lam body) T ↔
    ∃ A B, T = .arr A B ∧ Admits (A :: Γ) body B := by
  constructor
  · rintro ⟨t,e,h⟩
    cases t <;> simp [erase] at e
    cases h with
    | lam hb => exact ⟨_,_,rfl,_,e,hb⟩
  · rintro ⟨a,_,rfl,t,e,h⟩
    exact ⟨.lam a t,congrArg Draft.lam e,HasType.lam h⟩

private theorem pair_iff : Admits Γ (.pair l r) T ↔
    ∃ A B, T = .prod A B ∧ Admits Γ l A ∧ Admits Γ r B := by
  constructor
  · rintro ⟨t,e,h⟩
    cases t <;> simp [erase] at e
    cases h with
    | pair hl hr => exact ⟨_,_,rfl,⟨_,e.1,hl⟩,⟨_,e.2,hr⟩⟩
  · rintro ⟨_,_,rfl,⟨x,el,hl⟩,⟨y,er,hr⟩⟩
    exact ⟨.pair x y,by simp [erase,el,er],HasType.pair hl hr⟩

private theorem app_iff (h : readRigid f = some fn) : Admits Γ (.app f x) B ↔
    ∃ A, infer Γ fn = some (.arr A B) ∧ Admits Γ x A := by
  constructor
  · rintro ⟨t,e,ht⟩
    cases t <;> simp [erase] at e
    cases ht with
    | app hf hx => exact ⟨_,(rigid_iff h).1 ⟨_,e.1,hf⟩,_,e.2,hx⟩
  · rintro ⟨a,hf,t,ex,hx⟩
    exact ⟨.app fn t,by simp [erase,erase_read _ h,ex],HasType.app (infer_sound hf) hx⟩

/-- The negative answer also needs evidence: no choice of erased annotations
    can type this board. Unsupported terms give none instead. -/
private def classify (Γ : Ctx n) : (d : Draft) → (T : Ty n) → Option (Decidable (Admits Γ d T))
  | .lam b, .arr a c => do
    let v ← classify (a :: Γ) b c
    return decidable_of_iff (Admits (a :: Γ) b c) (by rw [lam_iff]; grind)
  | .lam _, .atom _ | .lam _, .bound _ | .lam _, .prod .. | .lam _, .all _ | .lam _, .ex _ | .lam _, .sum .. =>
    some (.isFalse (by rw [lam_iff]; simp))
  | .pair l r, .prod a b => do
    let vl ← classify Γ l a
    let vr ← classify Γ r b
    return decidable_of_iff (Admits Γ l a ∧ Admits Γ r b) (by rw [pair_iff]; grind)
  | .pair .., .atom _ | .pair .., .bound _ | .pair .., .arr .. | .pair .., .all _ | .pair .., .ex _ | .pair .., .sum .. =>
    some (.isFalse (by rw [pair_iff]; simp))
  | .app f x, target =>
    match hfn : readRigid (n:=n) f with
    | none => none
    | some fn =>
      match eq : infer Γ fn with
      | some (.arr a b) =>
        if same : b = target then do
          let v ← classify Γ x a
          return decidable_of_iff (Admits Γ x a) (by rw [app_iff hfn]; simp [eq,same])
        else some (.isFalse (by rw [app_iff hfn]; simp [eq,same]))
      | none | some (.atom _) | some (.bound _) | some (.prod ..) | some (.sum ..) | some (.all _) | some (.ex _) =>
        some (.isFalse (by rw [app_iff hfn]; simp [eq]))
  | d, target =>
    match h : readRigid (n:=n) d with
    | none => none
    | some t => some (decidable_of_iff (infer Γ t = some target) (rigid_iff h).symm)

def verdict (Γ : Ctx n) (d : Draft) (T : Ty n) : Option Bool :=
  match classify Γ d T with
  | some (.isTrue _) => some true
  | some (.isFalse _) => some false
  | none => if (accept Γ d T).isSome then some true else none

theorem verdict_spec (h : verdict Γ d T = some answer) : (answer = true ↔ Admits Γ d T) := by
  cases eq : classify Γ d T with
  | none =>
    cases ht : accept Γ d T with
    | none => simp [verdict,eq,ht] at h
    | some term =>
      have witness := accept_sound ht
      simp [verdict,eq,ht] at h
      subst answer
      exact ⟨fun _ => ⟨term,witness⟩, fun _ => rfl⟩
  | some dec => cases dec <;> simp_all [verdict]

end Katazume.Reference
