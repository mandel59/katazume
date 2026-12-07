import Katazume.ConstraintPreview

namespace Katazume.Reference

/-- A verdict about this exact unannotated board, independent of editor hints. -/
def Admits (Γ : Ctx n) (d : Draft) (goal : Ty n) : Prop :=
  ∃ t, erase t = d ∧ HasType Γ t goal

-- These constructors need no annotations, so there is at most one explicit term.
private def readRigid : Draft → Option (Term n)
  | .var i => some (.var i)
  | .unit => some .unit
  | .app f x => Term.app <$> readRigid f <*> readRigid x
  | .pair l r => Term.pair <$> readRigid l <*> readRigid r
  | .fst p => Term.fst <$> readRigid p
  | .snd p => Term.snd <$> readRigid p
  | _ => none

private theorem read_erase (t : Term n) :
    readRigid (erase t) = (none : Option (Term n)) ∨ readRigid (erase t) = some t := by
  induction t with
  | poly | inst | unit | absurd | var | lam | pack | unpack | inl | inr | cases => simp [erase,readRigid]
  | app l r hl hr | pair l r hl hr =>
    rcases hl with h | h <;> rcases hr with k | k <;>
      simp only [erase,readRigid,h,k] <;> first | exact Or.inl rfl | exact Or.inr rfl
  | fst p hp | snd p hp => rcases hp with h | h <;> simp [erase,readRigid,h]

private theorem erase_read (d : Draft) : ∀ {s : Term n}, readRigid d = some s → erase s = d := by
  induction d with
  | unit | var => intro s h; cases h; rfl
  | poly | inst | absurd | lam | pack | unpack | hole | inl | inr | cases => simp [readRigid]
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

theorem absurd_iff : Admits Γ (.absurd x) T ↔ Admits Γ x .emptyTy := by
  constructor
  · rintro ⟨t,e,h⟩
    cases t <;> simp [erase] at e
    cases h with
    | absurd hx => exact ⟨_,e,hx⟩
  · rintro ⟨t,e,h⟩
    exact ⟨.absurd T t,congrArg Draft.absurd e,HasType.absurd h⟩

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

private theorem inl_iff : Admits Γ (.inl x) T ↔
    ∃ A B, T = .sum A B ∧ Admits Γ x A := by
  constructor
  · rintro ⟨t,e,h⟩
    cases t <;> simp [erase] at e
    cases h with
    | inl hv => exact ⟨_,_,rfl,_,e,hv⟩
  · rintro ⟨a,b,rfl,t,e,h⟩
    exact ⟨.inl b t,congrArg Draft.inl e,HasType.inl h⟩

private theorem inr_iff : Admits Γ (.inr x) T ↔
    ∃ A B, T = .sum A B ∧ Admits Γ x B := by
  constructor
  · rintro ⟨t,e,h⟩
    cases t <;> simp [erase] at e
    cases h with
    | inr hv => exact ⟨_,_,rfl,_,e,hv⟩
  · rintro ⟨a,b,rfl,t,e,h⟩
    exact ⟨.inr a t,congrArg Draft.inr e,HasType.inr h⟩

private theorem cases_iff (h : readRigid s = some subject) : Admits Γ (.cases s l r) C ↔
    ∃ A B, infer Γ subject = some (.sum A B) ∧ Admits Γ l (.arr A C) ∧ Admits Γ r (.arr B C) := by
  constructor
  · rintro ⟨t,e,ht⟩
    cases t <;> simp [erase] at e
    cases ht with
    | cases hs hl hr => exact ⟨_,_,(rigid_iff h).1 ⟨_,e.1,hs⟩,⟨_,e.2.1,hl⟩,⟨_,e.2.2,hr⟩⟩
  · rintro ⟨_,_,hs,⟨a,el,hl⟩,⟨b,er,hr⟩⟩
    exact ⟨.cases subject a b,by simp [erase,erase_read _ h,el,er],HasType.cases (infer_sound hs) hl hr⟩

private theorem app_iff (h : readRigid f = some fn) : Admits Γ (.app f x) B ↔
    ∃ A, infer Γ fn = some (.arr A B) ∧ Admits Γ x A := by
  constructor
  · rintro ⟨t,e,ht⟩
    cases t <;> simp [erase] at e
    cases ht with
    | app hf hx => exact ⟨_,(rigid_iff h).1 ⟨_,e.1,hf⟩,_,e.2,hx⟩
  · rintro ⟨a,hf,t,ex,hx⟩
    exact ⟨.app fn t,by simp [erase,erase_read _ h,ex],HasType.app (infer_sound hf) hx⟩

private theorem app_arg_iff (h : readRigid x = some arg) : Admits Γ (.app f x) B ↔
    ∃ A, infer Γ arg = some A ∧ Admits Γ f (.arr A B) := by
  constructor
  · rintro ⟨t,e,ht⟩
    cases t <;> simp [erase] at e
    cases ht with
    | app hf hx => exact ⟨_,(rigid_iff h).1 ⟨_,e.2,hx⟩,_,e.1,hf⟩
  · rintro ⟨_,hx,t,ef,hf⟩
    exact ⟨.app t arg,by simp [erase,ef,erase_read _ h],HasType.app hf (infer_sound hx)⟩

private theorem unpack_iff (h : readRigid s = some pkg) : Admits Γ (.unpack s k) C ↔
    ∃ P, infer Γ pkg = some (.ex P) ∧ Admits (Γ.map Ty.weaken) k (.arr P C.weaken) := by
  constructor
  · rintro ⟨t,e,ht⟩
    cases t <;> simp [erase] at e
    cases ht with
    | unpack hs hk => exact ⟨_,(rigid_iff h).1 ⟨_,e.1,hs⟩,_,e.2,hk⟩
  · rintro ⟨_,hs,t,ek,hk⟩
    exact ⟨.unpack C pkg t,by simp [erase,erase_read _ h,ek],HasType.unpack (infer_sound hs) hk⟩

private theorem poly_iff : Admits Γ (.poly b) T ↔
    ∃ P, T = .all P ∧ Admits (Γ.map Ty.weaken) b P := by
  constructor
  · rintro ⟨t,e,h⟩
    cases t <;> simp [erase] at e
    cases h with
    | poly hb => exact ⟨_,rfl,_,e,hb⟩
  · rintro ⟨_,rfl,t,e,h⟩
    exact ⟨.poly t,congrArg Draft.poly e,HasType.poly h⟩

private theorem inst_iff (hv : readRigid v = some t) : Admits Γ (.inst v) T ↔
    ∃ P, infer Γ t = some (.all P) ∧ ∃ W, P.instantiate W = T := by
  constructor
  · rintro ⟨term,e,h⟩
    cases term <;> simp [erase] at e
    cases h with
    | inst ht => exact ⟨_,(rigid_iff hv).1 ⟨_,e,ht⟩,_,rfl⟩
  · rintro ⟨_,ht,w,rfl⟩
    exact ⟨.inst w t,congrArg Draft.inst (erase_read _ hv),HasType.inst (infer_sound ht)⟩

private theorem pack_iff : Admits Γ (.pack v) T ↔
    ∃ P W, T = .ex P ∧ Admits Γ v (P.instantiate W) := by
  constructor
  · rintro ⟨t,e,ht⟩
    cases t <;> simp [erase] at e
    cases ht with
    | pack hv => exact ⟨_,_,rfl,_,e,hv⟩
  · rintro ⟨p,w,rfl,t,ev,hv⟩
    exact ⟨.pack p w t,congrArg Draft.pack ev,HasType.pack hv⟩

private def checkRigidPack {t : Term n} (h : readRigid v = some t) (Γ : Ctx n) (p : Ty (n+1)) :
    Decidable (Admits Γ (.pack v) (.ex p)) :=
  match ht : infer Γ t with
  | none => .isFalse (by simp [pack_iff, rigid_iff h, ht])
  | some input =>
    have iff : Admits Γ (.pack v) (.ex p) ↔ ∃ w, p.instantiate w = input := by
      simp [pack_iff,rigid_iff h,ht,eq_comm]
    let decision := p.decideInstance input
    decidable_of_iff _ iff.symm

/-- Accept reconstructed annotations only with the same two checks as the
    core checker. Failure to find annotations does not exclude other choices. -/
private def tryConstraints (Γ : Ctx n) (d : Draft) (T : Ty n) : Option (Decidable (Admits Γ d T)) := do
  let t ← ConstraintPreview.propose Γ d T
  if ok : erase t = d ∧ infer Γ t = some T then
    return .isTrue ⟨t, ok.1, infer_sound ok.2⟩
  else none

/-- Either impossible premise refutes the conjunction, even if the other is undecided. -/
private def both {P Q : Prop} : Option (Decidable P) → Option (Decidable Q) → Option (Decidable (P ∧ Q))
  | some (.isFalse h), _ => some (.isFalse fun ok => h ok.1)
  | _, some (.isFalse h) => some (.isFalse fun ok => h ok.2)
  | some (.isTrue p), some (.isTrue q) => some (.isTrue ⟨p,q⟩)
  | _, _ => none

/-- The negative answer also needs evidence: no choice of erased annotations
    can type this board. Unsupported terms give none instead. -/
private def classify (Γ : Ctx n) : (d : Draft) → (T : Ty n) → Option (Decidable (Admits Γ d T))
  | .poly b, .all p => do
    let decision ← classify (Γ.map Ty.weaken) b p
    return decidable_of_iff (Admits (Γ.map Ty.weaken) b p) (by rw [poly_iff]; simp)
  | .poly _, .atom _ | .poly _, .bound _ | .poly _, .prod .. | .poly _, .arr .. | .poly _, .sum .. | .poly _, .ex _ =>
    some (.isFalse (by rw [poly_iff]; simp))
  | .inst v, target =>
    match hv : readRigid (n:=n) v with
    | none => tryConstraints Γ (.inst v) target
    | some t =>
      match ht : infer Γ t with
      | some (.all p) =>
        let decision := p.decideInstance target
        some (decidable_of_iff (∃ w, p.instantiate w = target) (by rw [inst_iff hv]; simp [ht]))
      | none | some (.atom _) | some (.bound _) | some (.prod ..) | some (.arr ..) | some (.sum ..) | some (.ex _) =>
        some (.isFalse (by rw [inst_iff hv]; simp [ht]))
  | .absurd x, target => do
    let decision ← classify Γ x .emptyTy
    return decidable_of_iff (Admits Γ x .emptyTy) absurd_iff.symm
  | .lam b, .arr a c => do
    let v ← classify (a :: Γ) b c
    return decidable_of_iff (Admits (a :: Γ) b c) (by rw [lam_iff]; grind)
  | .lam _, .atom _ | .lam _, .bound _ | .lam _, .prod .. | .lam _, .all _ | .lam _, .ex _ | .lam _, .sum .. =>
    some (.isFalse (by rw [lam_iff]; simp))
  | .pair l r, .prod a b => do
    let decision ← both (classify Γ l a) (classify Γ r b)
    return decidable_of_iff (Admits Γ l a ∧ Admits Γ r b) (by rw [pair_iff]; grind)
  | .pair .., .atom _ | .pair .., .bound _ | .pair .., .arr .. | .pair .., .all _ | .pair .., .ex _ | .pair .., .sum .. =>
    some (.isFalse (by rw [pair_iff]; simp))
  | .inl x, .sum a b => do
    let v ← classify Γ x a
    return decidable_of_iff (Admits Γ x a) (by rw [inl_iff]; simp)
  | .inl _, .atom _ | .inl _, .bound _ | .inl _, .prod .. | .inl _, .arr .. | .inl _, .all _ | .inl _, .ex _ =>
    some (.isFalse (by rw [inl_iff]; simp))
  | .inr x, .sum a b => do
    let v ← classify Γ x b
    return decidable_of_iff (Admits Γ x b) (by rw [inr_iff]; grind)
  | .inr _, .atom _ | .inr _, .bound _ | .inr _, .prod .. | .inr _, .arr .. | .inr _, .all _ | .inr _, .ex _ =>
    some (.isFalse (by rw [inr_iff]; simp))
  | .cases s l r, target =>
    match hs : readRigid (n:=n) s with
    | none => tryConstraints Γ (.cases s l r) target
    | some subject =>
      match ht : infer Γ subject with
      | some (.sum a b) => do
        let decision ← both (classify Γ l (.arr a target)) (classify Γ r (.arr b target))
        return decidable_of_iff (Admits Γ l (.arr a target) ∧ Admits Γ r (.arr b target))
          (by rw [cases_iff hs]; grind)
      | none | some (.atom _) | some (.bound _) | some (.prod ..) | some (.arr ..) | some (.all _) | some (.ex _) =>
        some (.isFalse (by rw [cases_iff hs]; simp [ht]))
  | .app f x, target =>
    match hfn : readRigid (n:=n) f with
    | none =>
      match hx : readRigid (n:=n) x with
      | none => tryConstraints Γ (.app f x) target
      | some arg =>
        match ht : infer Γ arg with
        | none => some (.isFalse (by rw [app_arg_iff hx]; simp [ht]))
        | some a =>
          let fromArg := do
            let decision ← classify Γ f (.arr a target)
            return decidable_of_iff (Admits Γ f (.arr a target)) (by rw [app_arg_iff hx]; simp [ht])
          fromArg <|> tryConstraints Γ (.app f x) target
    | some fn =>
      match eq : infer Γ fn with
      | some (.arr a b) =>
        if same : b = target then do
          let v ← classify Γ x a
          return decidable_of_iff (Admits Γ x a) (by rw [app_iff hfn]; simp [eq,same])
        else some (.isFalse (by rw [app_iff hfn]; simp [eq,same]))
      | none | some (.atom _) | some (.bound _) | some (.prod ..) | some (.sum ..) | some (.all _) | some (.ex _) =>
        some (.isFalse (by rw [app_iff hfn]; simp [eq]))
  | .unpack s k, target =>
    match hs : readRigid (n:=n) s with
    | none => none
    | some pkg =>
      match ht : infer Γ pkg with
      | some (.ex p) => do
        let v ← classify (Γ.map Ty.weaken) k (.arr p target.weaken)
        return decidable_of_iff (Admits (Γ.map Ty.weaken) k (.arr p target.weaken))
          (by rw [unpack_iff hs]; simp [ht])
      | none | some (.arr ..) | some (.prod ..) | some (.sum ..) | some (.all _) | some (.atom _) | some (.bound _) =>
        some (.isFalse (by rw [unpack_iff hs]; simp [ht]))
  | .pack v, .ex p =>
    match hv : readRigid (n:=n) v with
    | some t => some (checkRigidPack hv Γ p)
    | none => tryConstraints Γ (.pack v) (.ex p)
  | .pack _, .atom _ | .pack _, .bound _ | .pack _, .prod .. | .pack _, .arr .. | .pack _, .all _ | .pack _, .sum .. =>
    some (.isFalse (by rw [pack_iff]; simp))
  | d, target =>
    match h : readRigid (n:=n) d with
    | none => tryConstraints Γ d target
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
