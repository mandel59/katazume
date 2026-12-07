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
  if body.instantiate (body.instanceArgument target) = target then
    match candidate with | some w => .fixed w | none => .arbitrary
  else .mismatch

/-- On a valid instance, recover the original argument exactly when it occurs. -/
theorem matchInstance_instantiate (body : Ty (n+1)) (w : Ty n) :
    matchInstance body (body.instantiate w) = if body.mentions 0 then .fixed w else .arbitrary := by
  have found := witnessCandidate_subst body 0 (Fin.cases w Ty.bound)
  change witnessCandidate 0 body (body.instantiate w) = _ at found
  by_cases used : body.mentions 0 = true
  · simp [matchInstance, instanceArgument, found, used]
  · have same : body.instantiate .unitTy = body.instantiate w := by
      apply subst_agree_on_mentions
      intro j
      refine Fin.cases ?_ (fun _ _ => rfl) j
      exact fun h => (used h).elim
    simp [matchInstance, instanceArgument, found, used, same]

theorem matchInstance_mismatch_iff (body : Ty (n+1)) (target : Ty n) :
    matchInstance body target = .mismatch ↔ ¬ ∃ w, body.instantiate w = target := by
  constructor
  · rintro h ⟨w, rfl⟩
    rw [matchInstance_instantiate] at h
    split at h <;> contradiction
  · intro impossible
    have ne : ∀ w, body.instantiate w ≠ target := fun w h => impossible ⟨w, h⟩
    simp [matchInstance, ne]

def decideInstance (p : Ty (n+1)) (target : Ty n) : Decidable (∃ w, p.instantiate w = target) :=
  if h : p.instantiate (p.instanceArgument target) = target then
    .isTrue ⟨_,h⟩
  else .isFalse ((matchInstance_mismatch_iff p target).1 (by simp [matchInstance,h]))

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

private def slotWitness (family : Ty (n+1)) (hint : Option (Ty n)) : Option (Ty n) := do
  let t ← hint
  let .fixed w := family.matchInstance t | none
  some w

private def arrowHint (goal : Option (Ty n)) : List (Option (Ty n)) → Option (Ty n)
  | [] => goal
  | input :: rest => Ty.arr <$> input <*> arrowHint goal rest

-- Keep the final goal separate so it has priority over conflicting arguments.
private def callEvidence (family : Ty (n+1)) (inputs : List (Option (Ty n))) (goal : Option (Ty n)) :
    Option (Ty n) × Option (Ty n) :=
  match inputs with
  | [] => (slotWitness family goal, none)
  | input :: rest =>
    match family with
    | .arr d c =>
      let (fromGoal, later) := callEvidence c rest goal
      (fromGoal, slotWitness d input <|> later)
    | _ =>
      -- In ∀X. A → X, X itself can be the remaining function type.
      let arrow := arrowHint goal inputs
      (slotWitness family arrow, none)

def callWitness (family : Ty (n+1)) (inputs : List (Option (Ty n))) (goal : Option (Ty n)) : Option (Ty n) :=
  let (fromGoal, fromInput) := callEvidence family inputs goal
  fromGoal <|> fromInput

/-- A concrete function type accepts each known argument and yields a type
    compatible with the final goal. Empty inputs impose no type equality. -/
def fitsCall (fn : Ty n) (inputs : List (Option (Ty n))) (goal : Option (Ty n)) : Prop :=
  match inputs with
  | [] => goal = none ∨ goal = some fn
  | input :: rest => match fn with
    | .arr d c => (input = none ∨ input = some d) ∧ fitsCall c rest goal
    | _ => False

/-- A known argument that no substitution can match rules out this call,
    regardless of any later arguments or result goal. -/
theorem callInput_mismatch_excludes_chain (d c : Ty (n+1)) (input : Ty n)
    (rest : List (Option (Ty n))) (goal : Option (Ty n)) (bad : d.matchInstance input = .mismatch) :
    ¬ ∃ w, fitsCall ((Ty.arr d c).instantiate w) (some input :: rest) goal := by
  rintro ⟨w, ok⟩
  change (some input = none ∨ some input = some (d.instantiate w)) ∧ _ at ok
  obtain ⟨h | h, _⟩ := ok
  · cases h
  · exact (matchInstance_mismatch_iff d input).1 bad ⟨w, (Option.some.inj h).symm⟩

private theorem slotWitness_agrees (b : Ty (n+1)) (w : Ty n) (hint : Option (Ty n))
    (ok : hint = none ∨ hint = some (b.instantiate w)) :
    slotWitness b hint = none ∨ slotWitness b hint = some w := by
  rcases ok with rfl | rfl
  · exact Or.inl rfl
  · by_cases used : b.mentions 0 = true <;> simp [slotWitness, matchInstance_instantiate, used]

private theorem orElse_agrees {x y : Option (Ty n)} {w : Ty n}
    (hx : x = none ∨ x = some w) (hy : y = none ∨ y = some w) :
    (x <|> y) = none ∨ (x <|> y) = some w := by
  rcases hx with rfl | rfl <;> simp_all

private theorem arrowHint_agrees (fn : Ty n) (inputs : List (Option (Ty n))) (goal : Option (Ty n))
    (ok : fitsCall fn inputs goal) :
    let hint := arrowHint goal inputs
    hint = none ∨ hint = some fn := by
  induction inputs generalizing fn with
  | nil => simpa only [fitsCall, arrowHint] using ok
  | cons a rest ih =>
    cases fn <;> simp only [fitsCall] at ok
    all_goals try contradiction
    obtain ⟨domain, tail⟩ := ok
    simp only [arrowHint]
    rcases domain with rfl | rfl <;> rcases ih _ tail with h | h <;> rw [h] <;>
      first | exact Or.inl rfl | exact Or.inr rfl

private theorem callEvidence_agrees (b : Ty (n+1)) (inputs : List (Option (Ty n)))
    (goal : Option (Ty n)) (w : Ty n) (ok : fitsCall (b.instantiate w) inputs goal) :
    let (g, a) := callEvidence b inputs goal
    (g = none ∨ g = some w) ∧ (a = none ∨ a = some w) := by
  induction inputs generalizing b with
  | nil =>
    simp only [fitsCall] at ok
    simp only [callEvidence]
    exact ⟨slotWitness_agrees b w goal ok, Or.inl trivial⟩
  | cons input rest ih =>
    have full := slotWitness_agrees b w _ (arrowHint_agrees _ _ _ ok)
    cases b with
    | arr d c =>
      change (input = none ∨ input = some (d.instantiate w)) ∧ fitsCall (c.instantiate w) rest goal at ok
      have inner := ih _ ok.2
      simp only [callEvidence]
      exact ⟨inner.1, orElse_agrees (slotWitness_agrees _ w _ ok.1) inner.2⟩
    | atom | bound | prod | sum | ex | all =>
      exact ⟨full, Or.inl rfl⟩

/-- All completions compatible with the supplied arguments and goal must use
    the witness selected by the editor, wherever in the chain it was found. -/
theorem callWitness_forced (b : Ty (n+1)) (inputs : List (Option (Ty n))) (goal : Option (Ty n))
    (chosen valid : Ty n) (found : b.callWitness inputs goal = some chosen)
    (ok : fitsCall (b.instantiate valid) inputs goal) : chosen = valid := by
  have evidence := callEvidence_agrees b inputs goal valid ok
  have h := orElse_agrees evidence.1 evidence.2
  change b.callWitness inputs goal = none ∨ b.callWitness inputs goal = some valid at h
  simpa [found] using h

end Katazume.Ty
