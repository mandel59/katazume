import Katazume.Editor

namespace Katazume

/-- Check annotations supplied by the editor, including the ones for omitted witnesses. -/
def checkCandidate (ctx : Ctx 0) (board : Draft) (candidate : Term 0) (goal : Ty 0) : Bool :=
  decide (erase candidate = board ∧ infer ctx candidate = some goal)

theorem checkCandidate_iff : checkCandidate ctx board candidate goal = true ↔
    erase candidate = board ∧ HasType ctx candidate goal := by
  simp [checkCandidate, infer_iff]

end Katazume
