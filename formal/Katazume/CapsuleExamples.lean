import Katazume.ProductDiagnostics
import Katazume.Preview

namespace Katazume.CapsuleExamples

private def A : Ty 0 := .atom "A"
private def B : Ty 0 := .atom "B"
private def goal := Ty.prod A B
private def X : Ty 1 := .bound 0
private def payload := Ty.prod X (.prod (.arr X A.weaken) (.arr X B.weaken))
private def capsule := Ty.ex payload

private def p := Draft.var 0
private def opened (body : Draft) := Draft.unpack (.var 0) (.lam body)

-- A hole in the handler already knows its payload, outer assumptions and goal.
example : ((elaborate [capsule] (opened (.hole 7)) (some goal)).toOption.map View.goals) =
    some [⟨1, 7, [payload, capsule.weaken], goal.weaken⟩] := by decide

-- The reported slot is the input of snd. Its argument fst(p) has rigid type X.
private def wrong := Draft.app (.snd (.fst p)) (.fst p)
private theorem wrong_projection_error : elaborate [capsule] (opened (.pair wrong (.hole 9))) (some goal) =
    .error (.inUnpackHandler payload
      (.atInput 0 (.atInput 0 (.atInput 0 (.atInput 0 (.expectedPair X)))))) := by rfl

-- Filling the right hole or choosing different annotations cannot repair the left projection.
example (fits : (opened (.pair wrong (.hole 9))).Fits t) : ¬ HasType [capsule] t goal :=
  expectedPair_excludes_filling wrong_projection_error
    (p := [1, 0, 0, 0, 0]) (found := X) (by repeat constructor) (Or.inr rfl) fits

private def reportAt (tree : DisplayTree) : List Nat → Option DisplayTree
  | [] => some tree
  | i :: rest => match tree with
    | .node _ _ _ _ children _ => children[i]?.bind (fun t => reportAt t rest)

private def partialReport :=
  (observe [some capsule] (opened (.pair wrong (.hole 9))).toEditingTerm (some goal)).tree

-- One observation contains both the local projection error and the untouched right socket.
example : ∃ children, reportAt partialReport [1, 0, 0, 0] =
    some (.node (n := 1) none .unknown none (some (.atInput 0 (.expectedPair X))) children) :=
  ⟨_, rfl⟩
example : reportAt partialReport [1, 0, 1] =
    some (.node none (.known B.weaken) none none []) := rfl

private def left := Draft.app (.fst (.snd p)) (.fst p)
private def right := Draft.app (.snd (.snd p)) (.fst p)
example : (accept [capsule] (opened (.pair left right)) goal).isSome = true := by decide

-- (λz. unpack(z, ΛX. λp. ...)) s learns z's type from the argument s.
example : (accept [capsule] (.app (.lam (opened (.pair left right))) (.var 0))
    goal).isSome = true := by decide

-- The two openings bind distinct types even when they open the same package.
example : accept [capsule] (opened (.unpack (.var 1) (.lam
    (.app (.fst (.snd (.var 1))) (.fst (.var 0)))))) A = none := by rfl

private def opaquePkg : Ty 0 := .ex (.bound 0)
example : accept [opaquePkg] (opened p) A = none := by rfl
example : (accept [opaquePkg] (opened (.pack p)) opaquePkg).isSome = true := by decide

-- Substitution passes under an inner type binder without capturing the witness.
example (W : Ty n) :
    (Ty.ex (.prod (.bound 1) (.bound 0))).instantiate W =
    .ex (.prod W.weaken (.bound 0)) := by rfl

end Katazume.CapsuleExamples
