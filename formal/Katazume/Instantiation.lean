import Katazume.Types

namespace Katazume.Ty
def mentions (i : Fin m) : Ty m → Bool
  | .atom _ => false
  | .bound j => j == i
  | .arr a b | .prod a b | .sum a b => a.mentions i || b.mentions i
  | .all b | .ex b => b.mentions i.succ

private theorem witnessCandidate_subst (body : Ty m) (i : Fin m) (σ : Fin m → Ty n) :
    witnessCandidate i body (body.subst σ) = if body.mentions i then some (σ i) else none := by
  induction body generalizing n with
  | atom => rfl
  | bound j =>
    by_cases e : j = i <;> simp [subst, witnessCandidate, mentions, e]
  | arr a b ha hb | prod a b ha hb | sum a b ha hb =>
    simp only [subst, witnessCandidate, mentions, ha, hb]
    by_cases e : a.mentions i = true <;> simp [e]
  | all b ih | ex b ih =>
    simp only [subst, witnessCandidate, mentions, ih]
    by_cases e : b.mentions i.succ = true <;> simp [e, underSubst, unweaken?_eq_some_iff]

private theorem subst_agree_on_mentions (body : Ty m) (σ τ : Fin m → Ty n)
    (agree : ∀ i, body.mentions i = true → σ i = τ i) : body.subst σ = body.subst τ := by
  induction body generalizing n with
  | atom => rfl
  | bound j => exact agree j (by simp [mentions])
  | arr a b ha hb | prod a b ha hb | sum a b ha hb =>
    have ea := ha σ τ (fun i h => agree i (by simp [mentions, h]))
    have eb := hb σ τ (fun i h => agree i (by simp [mentions, h]))
    simp [subst, ea, eb]
  | all b ih | ex b ih =>
    simp only [subst, Ty.all.injEq, Ty.ex.injEq]
    apply ih
    intro j
    refine Fin.cases ?_ (fun i => ?_) j
    · intro _; rfl
    · intro h
      simp [underSubst, agree i h]

inductive InstanceResult (n : Nat) where
  | fixed (witness : Ty n)
  | arbitrary
  | mismatch

/-- A missing occurrence permits any argument only when the constant body agrees. -/
def matchInstance (body : Ty (n+1)) (target : Ty n) : InstanceResult n :=
  let candidate := witnessCandidate 0 body target
  if body.instantiate (candidate.getD (.atom "")) = target then
    match candidate with | some w => .fixed w | none => .arbitrary
  else .mismatch

/-- On a valid instance, recover the original argument exactly when it occurs. -/
theorem matchInstance_instantiate (body : Ty (n+1)) (w : Ty n) :
    matchInstance body (body.instantiate w) = if body.mentions 0 then .fixed w else .arbitrary := by
  have found := witnessCandidate_subst body 0 (Fin.cases w Ty.bound)
  change witnessCandidate 0 body (body.instantiate w) = _ at found
  by_cases used : body.mentions 0 = true
  · simp [matchInstance, found, used]
  · have same : body.instantiate (.atom "") = body.instantiate w := by
      apply subst_agree_on_mentions
      intro j
      refine Fin.cases ?_ (fun _ _ => rfl) j
      exact fun h => (used h).elim
    simp [matchInstance, found, used, same]

theorem matchInstance_mismatch_iff (body : Ty (n+1)) (target : Ty n) :
    matchInstance body target = .mismatch ↔ ¬ ∃ w, body.instantiate w = target := by
  constructor
  · rintro h ⟨w, rfl⟩
    rw [matchInstance_instantiate] at h
    split at h <;> contradiction
  · intro impossible
    have ne : ∀ w, body.instantiate w ≠ target := fun w h => impossible ⟨w, h⟩
    simp [matchInstance, ne]

theorem matchInstance_fixed_iff (b : Ty (n+1)) (t w : Ty n) :
    matchInstance b t = .fixed w ↔ b.mentions 0 = true ∧ b.instantiate w = t := by
  constructor
  · intro chosen
    have possible : ∃ v, b.instantiate v = t := by
      apply Classical.byContradiction
      intro impossible
      have bad := (matchInstance_mismatch_iff b t).2 impossible
      rw [chosen] at bad
      contradiction
    obtain ⟨v, rfl⟩ := possible
    rw [matchInstance_instantiate] at chosen
    split at chosen
    · cases chosen
      exact ⟨by assumption, rfl⟩
    · contradiction
  · rintro ⟨used, rfl⟩
    simp [matchInstance_instantiate, used]

def admitsArrow : Ty (n+1) → Bool
  | .arr .. => true
  | .bound i => i == 0
  | _ => false

theorem admitsArrow_iff (body : Ty (n+1)) : body.admitsArrow = true ↔
    ∃ w a b, body.instantiate w = .arr a b := by
  cases body with
  | arr d c =>
    exact ⟨fun _ => ⟨.atom "", _, _, rfl⟩, fun _ => rfl⟩
  | bound j =>
    refine Fin.cases ?_ (fun i => ?_) j
    · exact ⟨fun _ => ⟨.arr (.atom "") (.atom ""), _, _, rfl⟩, fun _ => rfl⟩
    · simp [admitsArrow, instantiate, subst, Fin.succ_ne_zero]
  | atom | prod | sum | ex | all => simp [admitsArrow, instantiate, subst]

/-- A failure at the input rules out every result of this arrow family. -/
theorem callInput_mismatch_iff (d c : Ty (n+1)) (input : Ty n) :
    d.matchInstance input = .mismatch ↔
      ¬ ∃ w out, (Ty.arr d c).instantiate w = .arr input out := by
  rw [matchInstance_mismatch_iff]
  simp [instantiate, subst]

/-- Once the input fixes a witness, every compatible arrow has the same result. -/
theorem callInput_forces_result (d c : Ty (n+1)) (input w : Ty n)
    (fixed : d.matchInstance input = .fixed w) (other out : Ty n)
    (valid : (Ty.arr d c).instantiate other = .arr input out) :
    other = w ∧ out = c.instantiate w := by
  have sides : d.instantiate other = input ∧ c.instantiate other = out := Ty.arr.inj valid
  have same := (matchInstance_fixed_iff d input other).2
    ⟨((matchInstance_fixed_iff d input w).1 fixed).1, sides.1⟩
  rw [fixed] at same
  cases same
  exact ⟨rfl, sides.2.symm⟩

end Katazume.Ty
