import Std

namespace Katazume

-- n counts type binders; term binders live in the separate context Ctx.
inductive Ty : Nat → Type where
  | atom (name : String) : Ty n
  | bound (index : Fin n) : Ty n
  | arr (domain codomain : Ty n) : Ty n
  | prod (left right : Ty n) : Ty n
  | ex (body : Ty (n+1)) : Ty n
  | sum (left right : Ty n) : Ty n
  | all (body : Ty (n+1)) : Ty n
  deriving DecidableEq, Repr

abbrev Ctx (n : Nat) := List (Ty n)

namespace Ty

abbrev unitTy : Ty n := .atom "⊤"
abbrev emptyTy : Ty n := .atom "⊥"

def under (ρ : Fin n → Fin m) : Fin (n+1) → Fin (m+1) :=
  Fin.cases 0 (fun i => (ρ i).succ)

def rename (ρ : Fin n → Fin m) : Ty n → Ty m
  | .atom s => .atom s
  | .bound i => .bound (ρ i)
  | .arr a b => .arr (rename ρ a) (rename ρ b)
  | .prod a b => .prod (rename ρ a) (rename ρ b)
  | .sum a b => .sum (rename ρ a) (rename ρ b)
  | .ex b => .ex (rename (under ρ) b)
  | .all b => .all (rename (under ρ) b)

def weaken (a : Ty n) : Ty (n+1) := rename Fin.succ a

def underSubst (σ : Fin n → Ty m) : Fin (n+1) → Ty (m+1) :=
  Fin.cases (.bound 0) (fun i => (σ i).weaken)

def subst (σ : Fin n → Ty m) : Ty n → Ty m
  | .atom s => .atom s
  | .bound i => σ i
  | .arr a b => .arr (subst σ a) (subst σ b)
  | .prod a b => .prod (subst σ a) (subst σ b)
  | .sum a b => .sum (subst σ a) (subst σ b)
  | .ex b => .ex (subst (underSubst σ) b)
  | .all b => .all (subst (underSubst σ) b)

def instantiate (body : Ty (n+1)) (witness : Ty n) : Ty n :=
  body.subst (Fin.cases witness Ty.bound)

-- Substitution after a renaming that it undoes preserves every type,
-- including types containing further existential binders.
theorem subst_rename_cancel (t : Ty n) (ρ : Fin n → Fin m) (σ : Fin m → Ty n)
    (h : ∀ i, σ (ρ i) = .bound i) : (t.rename ρ).subst σ = t := by
  induction t generalizing m with
  | atom => rfl
  | bound i => exact h i
  | arr _ _ hl hr => simp [rename, subst, hl ρ σ h, hr ρ σ h]
  | prod _ _ hl hr => simp [rename, subst, hl ρ σ h, hr ρ σ h]
  | sum _ _ hl hr => simp [rename, subst, hl ρ σ h, hr ρ σ h]
  | ex b ih | all b ih =>
    simp only [rename, subst, Ty.ex.injEq, Ty.all.injEq]
    apply ih (under ρ) (underSubst σ)
    intro j
    refine Fin.cases ?_ (fun i => ?_) j
    · rfl
    · simp [under, underSubst, h, weaken, rename]

-- The new bound variable is different from every type from the outer scope.
theorem weaken_ne_fresh (t : Ty n) : t.weaken ≠ .bound 0 := by
  cases t <;> simp [weaken, rename, Fin.succ_ne_zero]

theorem instantiate_weaken (t w : Ty n) : t.weaken.instantiate w = t := by
  unfold instantiate weaken
  apply subst_rename_cancel
  intro i
  rfl

/-- Recover a type from the outer scope only if weakening reconstructs the input. -/
def unweaken? (inner : Ty (n+1)) : Option (Ty n) :=
  let candidate := inner.instantiate (.atom "")
  if candidate.weaken = inner then some candidate else none

theorem unweaken?_eq_some_iff (inner : Ty (n+1)) (outer : Ty n) :
    inner.unweaken? = some outer ↔ outer.weaken = inner := by
  constructor
  · by_cases inside : (inner.instantiate (.atom "")).weaken = inner
    · simp only [unweaken?, inside, ↓reduceIte, Option.some.injEq]
      rintro rfl
      exact inside
    · simp [unweaken?, inside]
  · rintro rfl
    simp [unweaken?, instantiate_weaken]

/-- Read a candidate from an occurrence. Under another binder the candidate
    must itself come from outside that binder. Callers check the whole instance. -/
def witnessCandidate (index : Fin m) : Ty m → Ty n → Option (Ty n)
  | .bound i, t => if i = index then some t else none
  | .arr a b, .arr c d | .prod a b, .prod c d | .sum a b, .sum c d =>
    witnessCandidate index a c <|> witnessCandidate index b d
  | .all body, .all target | .ex body, .ex target =>
    (witnessCandidate index.succ body target).bind unweaken?
  | _, _ => none

/-- A concrete substitution to test, including when the binder does not occur. -/
def instanceArgument (p : Ty (n+1)) (target : Ty n) : Ty n :=
  (witnessCandidate 0 p target).getD .unitTy

end Ty
end Katazume
