import Katazume.Editor

namespace Katazume

-- A diagnostic path uses the board's input order, including input 1 of unpack.
inductive Issue.ReportsPair : Issue → List Nat → Ty m → Prop where
  | here : ReportsPair (.expectedPair T) [] T
  | input : ReportsPair e p T → ReportsPair (.atInput i e) (i :: p) T
  | handler : ReportsPair e p T → ReportsPair (.inUnpackHandler P e) (1 :: p) T

-- Each edge records the actual local context and expected type of a child check.
inductive CheckEdge : {n : Nat} → Ctx n → Draft → Option (Ty n) → List Nat →
    {k : Nat} → Ctx k → Draft → Option (Ty k) → Prop where
  | lam : CheckEdge Γ (.lam b) (some (.arr A B)) [0] (A :: Γ) b (some B)
  | fn : CheckEdge Γ (.app f x) E [0] Γ f none
  | arg : elaborate Γ f none = .ok v → v.type = .arr A B →
      CheckEdge Γ (.app f x) E [1] Γ x (some A)
  | appliedArg : CheckEdge Γ (.app (.lam b) x) E [1] Γ x none
  | appliedBody : elaborate Γ x none = .ok v →
      CheckEdge Γ (.app (.lam b) x) E [0, 0] (v.type :: Γ) b E
  | left : CheckEdge Γ (.pair l r) E [0] Γ l (E.bind leftType)
  | right : CheckEdge Γ (.pair l r) E [1] Γ r (E.bind rightType)
  | fst : CheckEdge Γ (.fst p) E [0] Γ p none
  | snd : CheckEdge Γ (.snd p) E [0] Γ p none
  | pack : CheckEdge Γ (.pack v) (some (.ex P)) [0] Γ v none
  | pkg : CheckEdge Γ (.unpack s k) E [0] Γ s none
  | handler : elaborate Γ s none = .ok v → v.type = .ex P →
      CheckEdge Γ (.unpack s k) (some C) [1] (Γ.map Ty.weaken) k (some (.arr P C.weaken))

  | poly : CheckEdge Γ (.poly b) (some (.all P)) [0] (Γ.map Ty.weaken) b (some P)
  | inst : CheckEdge Γ (.inst v) (some C) [0] Γ v none
  | absurd : CheckEdge Γ (.absurd x) (some C) [0] Γ x (some .emptyTy)
  | inl : CheckEdge Γ (.inl x) (some (.sum A B)) [0] Γ x (some A)
  | inr : CheckEdge Γ (.inr x) (some (.sum A B)) [0] Γ x (some B)
  | scrutinee : CheckEdge Γ (.cases s l r) (some C) [0] Γ s none
  | caseLeft : elaborate Γ s none = .ok v → v.type = .sum A B →
      CheckEdge Γ (.cases s l r) (some C) [1] Γ l (some (.arr A C))
  | caseRight : elaborate Γ s none = .ok v → v.type = .sum A B →
      CheckEdge Γ (.cases s l r) (some C) [2] Γ r (some (.arr B C))

def NonProduct (T : Ty n) : Prop := ∀ A B, T ≠ .prod A B

-- Direct contradictions correspond to the introduction and two elimination
-- rules for products. Recursion records how the checker reached that input.
inductive ProductConflict : {n : Nat} → Ctx n → Draft → Option (Ty n) →
    List Nat → {m : Nat} → Ty m → Prop where
  | pair : NonProduct T → ProductConflict Γ (.pair l r) (some T) [] T
  | fst : elaborate Γ p none = .ok v → NonProduct v.type →
      ProductConflict Γ (.fst p) E [0] v.type
  | snd : elaborate Γ p none = .ok v → NonProduct v.type →
      ProductConflict Γ (.snd p) E [0] v.type
  | descend : CheckEdge Γ d E steps Δ child wanted →
      ProductConflict Δ child wanted path T → ProductConflict Γ d E (steps ++ path) T

private def Located (Γ : Ctx n) (d : Draft) (E : Option (Ty n)) (e : Issue) : Prop :=
  ∀ {m} {path} {T : Ty m}, e.ReportsPair path T → ProductConflict Γ d E path T

private def OnError (P : Issue → Prop) (r : Except Issue α) : Prop :=
  ∀ e, r = .error e → P e

private theorem bind_input {r : Except Issue α} {tag : Issue → Issue} {f : α → Except Issue β}
    (bad : ∀ e, r = .error e → P (tag e))
    (ok : ∀ v, r = .ok v → OnError P (f v)) : OnError P (r.mapError tag >>= f) := by
  cases h : r with
  | error e => intro _ eq; cases eq; exact bad e h
  | ok v => exact ok v h

private theorem pure_ok {P : Issue → Prop} (x : α) : OnError P (pure x) := by
  intro _ h; cases h

private theorem throw_ok {P : Issue → Prop} {e : Issue} (h : P e) :
    OnError P (throw e : Except Issue α) := by
  intro _ eq; cases eq; exact h

private theorem nested {parent : Draft} (edge : CheckEdge Γ parent E [i] Δ child wanted)
    (ih : Located Δ child wanted e) : Located Γ parent E (.atInput i e) := by
  intro _ _ _ h
  cases h with
  | input inner => exact .descend edge (ih inner)

private theorem nestedBody (arg : elaborate Γ x none = .ok v)
    (ih : Located (v.type :: Γ) b E e) : Located Γ (.app (.lam b) x) E (.atInput 0 (.atInput 0 e)) := by
  intro _ _ _ h
  cases h with
  | input inner =>
    cases inner with
    | input reason => exact .descend (.appliedBody arg) (ih reason)

private theorem nestedHandler (pkg : elaborate Γ s none = .ok v) (ty : v.type = .ex P)
    (ih : Located (Γ.map Ty.weaken) k (some (.arr P C.weaken)) e) :
    Located Γ (.unpack s k) (some C) (.inUnpackHandler P e) := by
  intro _ _ _ h
  cases h with
  | handler inner => exact .descend (.handler pkg ty) (ih inner)

private theorem throw_bind {e : Issue} {f : α → Except Issue β} :
    (throw e >>= f) = (throw e : Except Issue β) := rfl

private theorem introConflict (hT : NonProduct T) : Located Γ (.pair l r) (some T) (.expectedPair T) := by
  intro _ _ _ h; cases h; exact .pair hT

private theorem fstConflict (hp : elaborate Γ p none = .ok v) (hT : NonProduct v.type) :
    Located Γ (.fst p) E (.atInput 0 (.expectedPair v.type)) := by
  intro _ _ _ h; cases h with
  | input cause => cases cause; exact .fst hp hT

private theorem sndConflict (hp : elaborate Γ p none = .ok v) (hT : NonProduct v.type) :
    Located Γ (.snd p) E (.atInput 0 (.expectedPair v.type)) := by
  intro _ _ _ h; cases h with
  | input cause => cases cause; exact .snd hp hT

private theorem noPairAtInput {i : Nat}
    (h : ∀ {m} {p} {T : Ty m}, ¬ Issue.ReportsPair e p T) :
    Located Γ d E (.atInput i e) := by
  intro _ _ _ report
  cases report with
  | input reason => exact False.elim (h reason)

private theorem checkInput (edge : CheckEdge Γ d E [i] Δ child W)
    (ih : OnError (Located Δ child W) (elaborate Δ child W))
    {f : View _ → Except Issue α}
    (cont : ∀ v, elaborate Δ child W = .ok v → OnError (Located Γ d E) (f v)) :
    OnError (Located Γ d E) ((elaborate Δ child W).mapError (.atInput i) >>= f) :=
  bind_input (fun e h => nested edge (ih e h)) cont

private theorem located_all (Γ : Ctx n) (d : Draft) (E : Option (Ty n)) :
    OnError (Located Γ d E) (elaborate Γ d E) := by
  induction Γ, d, E using elaborate.induct
  all_goals rw [elaborate] <;> try assumption
  -- Follow each recursive call along its board inputs, then discharge the three local conflicts.
  all_goals repeat first
    | refine checkInput (by constructor <;> assumption) (by solve_by_elim) ?_
      intro v hv
    | refine bind_input (fun e h => ?_) ?_
      · first | apply nestedBody <;> solve_by_elim | apply nestedHandler <;> solve_by_elim
      intro v hv
    | simp only [pure_bind, throw_bind]
    | exact pure_ok _
    | solve
      | refine throw_ok ?_
        first
        | solve_by_elim [introConflict, fstConflict, sndConflict]
        | apply noPairAtInput; intro _ _ _ h; cases h
        | intro _ _ _ h; cases h
    | assumption
    | split

-- A hole imposes no constraint here. This judgement is deliberately more
-- permissive than existence of a complete term (a hole may be uninhabited).
inductive AdmitsType : {n : Nat} → Ctx n → Draft → Ty n → Prop where
  | hole : AdmitsType Γ (.hole holeId) T
  | var : Γ[i]? = some T → AdmitsType Γ (.var i) T
  | lam : AdmitsType (A :: Γ) b B → AdmitsType Γ (.lam b) (.arr A B)
  | app : AdmitsType Γ f (.arr A B) → AdmitsType Γ x A → AdmitsType Γ (.app f x) B
  | pair : AdmitsType Γ l A → AdmitsType Γ r B → AdmitsType Γ (.pair l r) (.prod A B)
  | fst : AdmitsType Γ p (.prod A B) → AdmitsType Γ (.fst p) A
  | snd : AdmitsType Γ p (.prod A B) → AdmitsType Γ (.snd p) B
  | pack : AdmitsType Γ x (P.instantiate W) → AdmitsType Γ (.pack x) (.ex P)
  | unpack : AdmitsType Γ s (.ex P) → AdmitsType (Γ.map Ty.weaken) k (.arr P C.weaken) →
      AdmitsType Γ (.unpack s k) C

  | poly : AdmitsType (Γ.map Ty.weaken) b P → AdmitsType Γ (.poly b) (.all P)
  | inst : AdmitsType Γ v (.all P) → AdmitsType Γ (.inst v) (P.instantiate W)
  | unit : AdmitsType Γ .unit .unitTy
  | absurd : AdmitsType Γ x .emptyTy → AdmitsType Γ (.absurd x) C
  | inl : AdmitsType Γ x A → AdmitsType Γ (.inl x) (.sum A B)
  | inr : AdmitsType Γ x B → AdmitsType Γ (.inr x) (.sum A B)
  | cases : AdmitsType Γ s (.sum A B) → AdmitsType Γ l (.arr A C) → AdmitsType Γ r (.arr B C) →
      AdmitsType Γ (.cases s l r) C

-- An annotated term fills a board if only its holes and omitted type annotations change.
def Draft.Fits : Draft → Term n → Prop
  | .hole _, _ => True
  | .var i, .var j => i = j
  | .lam b, .lam _ t => b.Fits t
  | .app f x, .app g y | .pair f x, .pair g y => f.Fits g ∧ x.Fits y
  | .fst p, .fst q | .snd p, .snd q | .pack p, .pack _ _ q => p.Fits q
  | .unpack s k, .unpack _ t h => s.Fits t ∧ k.Fits h
  | .poly b, .poly t => b.Fits t
  | .inst v, .inst _ t => v.Fits t
  | .unit, .unit => True
  | .absurd x, .absurd _ y => x.Fits y
  | .inl x, .inl _ y | .inr x, .inr _ y => x.Fits y
  | .cases s l r, .cases t a b => s.Fits t ∧ l.Fits a ∧ r.Fits b
  | _, _ => False

theorem HasType.admits_filling {d : Draft} (typed : HasType Γ t T) (fits : d.Fits t) :
    AdmitsType Γ d T := by
  induction typed generalizing d <;> cases d <;> simp_all [Draft.Fits]
  all_goals first
    | exact .hole
    | subst_vars; constructor <;> solve_by_elim [And.left, And.right]

private def Allows (E : Option (Ty n)) (T : Ty n) : Prop := E = none ∨ E = some T

-- A successful synthesis must agree with the declarative type. This is needed
-- when the next input is checked against a type learned from a preceding one.
private def Consistent (T : Ty n) : Except Issue (View n) → Prop
  | .ok v => v.type = T
  | .error e => ∀ {m} {p} {U : Ty m}, ¬ e.ReportsPair p U

private theorem consBind {r : Except Issue (View k)} {f : View k → Except Issue (View n)}
    (ih : Consistent A r)
    (tagged : ∀ {e p m} {T : Ty m}, (tag e).ReportsPair p T → ∃ q, e.ReportsPair q T)
    (ok : ∀ v, v.type = A → Consistent B (f v)) :
    Consistent B (r.mapError tag >>= f) := by
  cases r with
  | error e =>
    intro _ _ _ h
    obtain ⟨_, inner⟩ := tagged h
    exact ih inner
  | ok v => exact ok v ih

private theorem inputReport {e : Issue} {T : Ty m} (h : (.atInput i e : Issue).ReportsPair p T) :
    ∃ q, e.ReportsPair q T := by cases h with | input h => exact ⟨_, h⟩

private theorem bodyReport {e : Issue} {T : Ty m}
    (h : (.atInput 0 (.atInput 0 e) : Issue).ReportsPair p T) : ∃ q, e.ReportsPair q T := by
  obtain ⟨_, inner⟩ := inputReport h
  exact inputReport inner

private theorem handlerReport {e : Issue} {T : Ty m}
    (h : (.inUnpackHandler P e : Issue).ReportsPair p T) :
    ∃ q, e.ReportsPair q T := by cases h with | handler h => exact ⟨_, h⟩

private theorem allowNone : Allows none T := Or.inl rfl
private theorem allowSome : Allows (some T) T := Or.inr rfl

private theorem consistent_all (Γ : Ctx n) (d : Draft) (E : Option (Ty n)) :
    ∀ {T}, AdmitsType Γ d T → Allows E T → Consistent T (elaborate Γ d E) := by
  induction Γ, d, E using elaborate.induct
  all_goals intro T typing allowed; cases typing
  all_goals try cases ‹AdmitsType _ (.lam _) _›
  -- Align the expected type and binder types with the declarative derivation.
  all_goals obtain known | known := allowed <;> try contradiction
  all_goals try (injection known <;> subst_vars)
  all_goals try (injection ‹Ty.arr _ _ = Ty.arr _ _›; subst_vars)
  all_goals try (injection ‹Ty.prod _ _ = Ty.prod _ _›; subst_vars)
  all_goals try (injection ‹Ty.sum _ _ = Ty.sum _ _›; subst_vars)
  all_goals try (injection ‹Ty.all _ = Ty.all _›; subst_vars)
  all_goals try subst_vars
  all_goals try (exfalso; solve_by_elim [rfl])
  all_goals rw [elaborate] <;> try assumption
  -- At each successful child, use its declarative type to check the continuation.
  all_goals repeat first
    | refine consBind (by solve_by_elim [allowNone, allowSome]) (by
        first | exact fun h => bodyReport h | exact fun h => inputReport h | exact fun h => handlerReport h) ?_
      intro v hv
      try subst_vars
      try simp only [hv]
    | simp only [pure_bind, throw_bind, bne_self_eq_false, Bool.false_eq_true, ↓reduceIte]
    | solve | intro _ _ _ h; cases h
    | solve | intro _ _ _ h; obtain ⟨_, reason⟩ := inputReport h; cases reason
    | rfl
    | solve | change _ = _; simp_all
    | contradiction
    | split

/-- The reported path reaches a product requirement with the reported non-product type. -/
theorem expectedPair_origin (failed : elaborate Γ d E = .error e) (reported : e.ReportsPair p T) :
    ProductConflict Γ d E p T :=
  located_all Γ d E e failed reported

/-- Even treating every hole as inhabiting any type cannot resolve this diagnostic. -/
theorem expectedPair_excludes_typing (failed : elaborate Γ d E = .error e)
    (reported : e.ReportsPair p found) (target : E = none ∨ E = some T) : ¬ AdmitsType Γ d T := by
  intro typed
  have h := consistent_all Γ d E typed target
  rw [failed] at h
  exact h reported

/-- No choices of hole fillings and hidden annotations give a typed term at the requested type. -/
theorem expectedPair_excludes_filling (failed : elaborate Γ d E = .error e)
    (reported : e.ReportsPair p found) (target : E = none ∨ E = some T)
    (fits : d.Fits t) : ¬ HasType Γ t T := by
  intro typed
  exact expectedPair_excludes_typing failed reported target (typed.admits_filling fits)

end Katazume
