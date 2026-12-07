import Katazume.Editor
import Katazume.Instantiation

namespace Katazume.Examples

private def A : Ty 0 := Ty.atom "A"
private def B : Ty 0 := Ty.atom "B"
private def C : Ty 0 := Ty.atom "C"

-- Both binders are in scope. The innermost variable is index zero.
example : (accept [] (.lam (.lam (.pair (.var 1) (.var 0))))
    (.arr A (.arr B (.prod A B)))).isSome = true := by decide

example : accept [] (.lam (.lam (.var 1))) (.arr A (.arr B B)) = none := by rfl

-- (f a) b, with f, a and b supplied by the lesson.
example : (accept [.arr A (.arr B C), A, B]
    (.app (.app (.var 0) (.var 1)) (.var 2)) C).isSome = true := by decide

-- g (f a) uses the result in the argument slot.
example : (accept [.arr B C, .arr A B, A]
    (.app (.var 0) (.app (.var 1) (.var 2))) C).isSome = true := by decide

example : (accept [.prod (.prod A B) C] (.snd (.fst (.var 0))) B).isSome = true := by decide
example : accept [.prod A B] (.snd (.fst (.var 0))) B = none := by rfl

private def incomplete : Draft := .lam (.lam (.pair (.var 1) (.hole 7)))
private def goal := Ty.arr A (.arr B (.prod A B))

example : ((elaborate [] incomplete (some goal)).toOption.map View.goals) =
    some [⟨0, 7, [B, A], B⟩] := by decide
example : accept [] incomplete goal = none := by rfl
example : accept [] (.var 0) A = none := by rfl

-- A rigid atomic input cannot be refined into a product by a bad projection.
-- Compare the context reported for the hole with the error for the same binder.
example (Γ : Ctx n) (name : String) (B : Ty n) :
    ((elaborate Γ (.lam (.hole 0)) (some (.arr (.atom name) B))).toOption.map View.goals) =
      some [⟨n, 0, .atom name :: Γ, B⟩] := by
  simp [elaborate]
  exact ⟨_, rfl, rfl⟩

example : (elaborate [.prod A B] (.snd (.fst (.var 0))) (some B)) =
    .error (.atInput 0 (.expectedPair A)) := by rfl
example : (accept [A] (.app (.lam (.var 0)) (.var 0)) A).isSome = true := by decide
example : elaborate [] (.app (.lam (.var 0)) (.lam (.var 0))) (some (.arr A A)) =
    .error (.atInput 1 .needType) := by rfl

-- The first component alone suggests B, but no substitution can satisfy
-- X × A = B × C. This is independent of editor hints and diagnostics.
example (goal : Option (Ty 0)) :
    ¬ ∃ w, Ty.fitsCall ((Ty.arr (.prod (.bound 0) (.atom "A")) (.bound 0)).instantiate w)
      [some (.prod B C)] goal :=
  Ty.callInput_mismatch_excludes_chain _ _ _ [] goal rfl

end Katazume.Examples
