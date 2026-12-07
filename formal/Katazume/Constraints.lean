import Katazume.Types

namespace Katazume.Constraints

inductive Shape where | arr | prod | sum
  deriving DecidableEq

def Shape.build : Shape → Ty n → Ty n → Ty n
  | .arr => Ty.arr
  | .prod => Ty.prod
  | .sum => Ty.sum

/-- A first-order type expression in a single type-binder scope. -/
inductive Expr (n : Nat) where
  | unknown (id : Nat)
  | rigid (type : Ty n)
  | binary (shape : Shape) (left right : Expr n)

def ground : Ty n → Expr n
  | .arr a b => .binary .arr (ground a) (ground b)
  | .prod a b => .binary .prod (ground a) (ground b)
  | .sum a b => .binary .sum (ground a) (ground b)
  | t => .rigid t

/-- A quantified subterm can be rigid only if it is independent of the unknown. -/
def openFamily (id : Nat) : Ty (n+1) → Option (Expr n)
  | .arr a b => Expr.binary .arr <$> openFamily id a <*> openFamily id b
  | .prod a b => Expr.binary .prod <$> openFamily id a <*> openFamily id b
  | .sum a b => Expr.binary .sum <$> openFamily id a <*> openFamily id b
  | .bound i => Fin.cases (some (.unknown id)) (fun j => some (.rigid (.bound j))) i
  | t => ground <$> t.unweaken?

abbrev Equations (n : Nat) := List (Expr n × Expr n)
abbrev Bindings (n : Nat) := List (Nat × Expr n)

def eval (assign : Nat → Ty n) : Expr n → Ty n
  | .unknown i => assign i
  | .rigid t => t
  | .binary k l r => k.build (eval assign l) (eval assign r)

theorem eval_ground (σ : Nat → Ty n) (t : Ty n) : eval σ (ground t) = t := by
  induction t <;> simp_all [ground,eval,Shape.build]

/-- Opening a family symbolically has the same meaning as capture-avoiding
    instantiation at the value eventually assigned to its fresh unknown. -/
theorem eval_openFamily (σ : Nat → Ty n) (i : Nat) (body : Ty (n+1))
    (h : openFamily i body = some e) : eval σ e = body.instantiate (σ i) := by
  fun_induction openFamily i body generalizing e
  case case1 a b ihl ihr | case2 a b ihl ihr | case3 a b ihl ihr =>
    cases hl : openFamily i a <;> cases hr : openFamily i b <;> rw [hl,hr] at h <;> cases h
    simp [eval, Shape.build, Ty.instantiate, Ty.subst, ihl hl, ihr hr]
  case case4 j =>
    cases j using Fin.cases <;> simp at h <;> cases h <;> rfl
  case case5 t _ _ _ _ =>
    cases ht : t.unweaken? with
    | none => simp [ht] at h
    | some a =>
      have he := (Ty.unweaken?_eq_some_iff t a).1 ht
      simp [ht] at h
      rw [← h, eval_ground, ← he, Ty.instantiate_weaken]

def Fits (assign : Nat → Ty n) (eqs : Equations n) :=
  ∀ l r, (l, r) ∈ eqs → eval assign l = eval assign r

def Agrees (assign : Nat → Ty n) (bindings : Bindings n) :=
  ∀ i e, (i, e) ∈ bindings → assign i = eval assign e

private def head? (bindings : Bindings n) : Nat → Expr n → Option (Expr n)
  | 0, _ => none
  | k+1, .unknown i => match bindings.lookup i with
    | some e => head? bindings k e
    | none => some (.unknown i)
  | _+1, e => some e

-- Visit a shared binding only once. A cycle or a spent budget yields no hint.
private def avoids (bindings : Bindings n) (id : Nat) : Nat → List (Expr n) → List Nat → Bool
  | _, [], _ => true
  | 0, _ :: _, _ => false
  | k+1, .unknown j :: rest, seen =>
    if id = j then false else if seen.contains j then avoids bindings id k rest seen
    else match bindings.lookup j with
      | some e => avoids bindings id k (e :: rest) (j :: seen)
      | none => avoids bindings id k rest seen
  | k+1, .binary _ l r :: rest, seen => avoids bindings id k (l :: r :: rest) seen
  | k+1, .rigid _ :: rest, seen => avoids bindings id k rest seen

private def sameUnknown (i : Nat) : Expr n → Bool
  | .unknown j => i == j
  | _ => false

private def bind? (fuel : Nat) (bindings : Bindings n) (i : Nat) (e : Expr n) : Option (Bindings n) :=
  if sameUnknown i e then some bindings
  else if avoids bindings i fuel [e] [] then some ((i,e) :: bindings) else none

private def step (fuel : Nat) (bindings : Bindings n) (l r : Expr n) (rest : Equations n) :
    Option (Bindings n × Equations n) := do
  let a ← head? bindings fuel l
  let b ← head? bindings fuel r
  match a, b with
  | .unknown i, t | t, .unknown i => return (← bind? fuel bindings i t, rest)
  | .rigid s, .rigid t => if s = t then some (bindings, rest) else none
  | .binary k x y, .binary j u v =>
    if k = j then some (bindings, (x,u) :: (y,v) :: rest) else none
  | _, _ => none

def solve : Nat → Bindings n → Equations n → Option (Bindings n)
  | _, bindings, [] => some bindings
  | 0, _, _ :: _ => none
  | fuel+1, bindings, (l,r) :: rest => do
    let (next, pending) ← step (fuel+1) bindings l r rest
    solve fuel next pending

-- Thread a node budget through both branches to bound expansion of shared types.
private def readType (bindings : Bindings n) (defaultType : Option (Ty n)) : Nat → Nat → Expr n → Option (Ty n × Nat)
  | 0, _, _ | _+1, 0, _ => none
  | k+1, remaining+1, .unknown i => match bindings.lookup i with
    | some e => readType bindings defaultType k remaining e
    | none => defaultType.map (fun t => (t, remaining))
  | _+1, remaining+1, .rigid t => some (t, remaining)
  | k+1, remaining+1, .binary shape l r => do
    let (a, left) ← readType bindings defaultType k remaining l
    let (b, right) ← readType bindings defaultType k left r
    return (shape.build a b, right)

def resolved (bs : Bindings n) (expr : Expr n) (fuel : Nat) : Option (Ty n) :=
  (readType bs none fuel fuel expr).map Prod.fst

/-- Instantiate genuinely free variables only when constructing a candidate
    for rechecking. Exhausting the traversal budget still gives no candidate. -/
def complete (bs : Bindings n) (e : Expr n) (fuel : Nat) : Option (Ty n) :=
  (readType bs (some (.atom "⊤")) fuel fuel e).map Prod.fst

private theorem lookup_mem {bs : Bindings n} (h : bs.lookup i = some e) : (i,e) ∈ bs := by
  induction bs with
  | nil => simp at h
  | cons p tail ih =>
    obtain ⟨j,t⟩ := p
    by_cases same : i = j
    · subst j; simp [List.lookup] at h; simp [h]
    · have hr : tail.lookup i = some e := by simpa [List.lookup, beq_eq_false_iff_ne.mpr same] using h
      exact List.mem_cons_of_mem _ (ih hr)

private theorem head_agrees (ok : Agrees σ bs) (h : head? bs k e = some t) :
    eval σ e = eval σ t := by
  induction k generalizing e with
  | zero => simp [head?] at h
  | succ k ih =>
    cases e with
    | unknown i =>
      cases found : bs.lookup i with
      | none => simpa [head?, found] using congrArg (Option.map (eval σ)) h
      | some x =>
        exact (ok i x (lookup_mem found)).trans (ih (by simpa [head?,found] using h))
    | rigid | binary => simpa [head?] using congrArg (Option.map (eval σ)) h

private theorem bind_agrees (ok : Agrees σ bs) (same : σ i = eval σ e)
    (h : bind? k bs i e = some next) : Agrees σ next := by
  unfold bind? at h
  split at h
  · cases h; exact ok
  · split at h
    · cases h
      intro j v mem
      rcases List.mem_cons.mp mem with p | p
      · cases p; exact same
      · exact ok _ _ p
    · contradiction

private theorem build_inj {k : Shape} {a b c d : Ty n} (h : k.build a b = k.build c d) :
    a = c ∧ b = d := by cases k <;> simpa [Shape.build] using h

private theorem step_agrees {bs next : Bindings n} {rest pending : Equations n}
    (ok : Agrees σ bs) (same : eval σ l = eval σ r) (tail : Fits σ rest)
    (done : step k bs l r rest = some (next,pending)) : Agrees σ next ∧ Fits σ pending := by
  cases ha : head? bs k l with
  | none => simp [step,ha] at done
  | some a =>
    cases hb : head? bs k r with
    | none => simp [step,ha,hb] at done
    | some b =>
      have eq := (head_agrees ok ha).symm.trans (same.trans (head_agrees ok hb))
      cases a <;> cases b <;> simp [step,ha,hb] at done
      all_goals try
        rw [Option.bind_eq_some_iff] at done
        obtain ⟨v, hv, hp⟩ := done
        cases hp
        exact ⟨bind_agrees ok (by first | exact eq | exact eq.symm) hv, tail⟩
      case rigid.rigid =>
        obtain ⟨_,rfl,rfl⟩ := done
        exact ⟨ok,tail⟩
      case binary.binary =>
        obtain ⟨rfl,rfl,rfl⟩ := done
        refine ⟨ok, ?_⟩
        intro u v mem
        rcases List.mem_cons.mp mem with h | h
        · cases h; exact (build_inj eq).1
        rcases List.mem_cons.mp h with h | h
        · cases h; exact (build_inj eq).2
        · exact tail _ _ h

private theorem solve_agrees (ok : Agrees σ bs) (valid : Fits σ eqs)
    (found : solve fuel bs eqs = some next) : Agrees σ next := by
  induction fuel generalizing bs eqs with
  | zero => cases eqs <;> simp_all [solve]
  | succ k ih =>
    cases eqs with
    | nil => simp [solve] at found; subst next; exact ok
    | cons p rest =>
      obtain ⟨l,r⟩ := p
      cases h : step (k+1) bs l r rest with
      | none => simp [solve,h] at found
      | some p =>
        obtain ⟨b,t⟩ := p
        have hs := step_agrees ok (valid l r (by simp)) (fun u v m => valid u v (List.mem_cons_of_mem _ m)) h
        exact ih hs.1 hs.2 (by simpa [solve,h] using found)

private theorem read_agrees (ok : Agrees σ bs) (found : readType bs none k budget e = some (t,rest)) :
    eval σ e = t := by
  induction k generalizing budget e t rest with
  | zero => simp [readType] at found
  | succ k ih =>
    cases budget with
    | zero => simp [readType] at found
    | succ m =>
      cases e with
      | rigid s => simpa [readType,eval] using congrArg (Option.map Prod.fst) found
      | unknown i =>
        cases h : bs.lookup i with
        | none => simp [readType,h] at found
        | some v => exact (ok i v (lookup_mem h)).trans (ih (by simpa [readType,h] using found))
      | binary shape a b =>
        cases ha : readType bs none k m a with
        | none => simp [readType,ha] at found
        | some p =>
          obtain ⟨x,left⟩ := p
          cases hb : readType bs none k left b with
          | none => simp [readType,ha,hb] at found
          | some q =>
            obtain ⟨y,right⟩ := q
            simpa [readType,ha,hb,eval,ih ha,ih hb] using congrArg (Option.map Prod.fst) found

/-- Every assignment satisfying the original equations gives the displayed
    type to the query. This includes unsolved variables outside the query. -/
theorem resolved_forced (valid : Fits σ eqs) (solved : solve fuel [] eqs = some bs)
    (found : resolved bs query budget = some t) : eval σ query = t := by
  have ok := solve_agrees (σ := σ) (by simp [Agrees]) valid solved
  cases h : readType bs none budget budget query with
  | none => simp [resolved,h] at found
  | some p =>
    obtain ⟨v,r⟩ := p
    simpa [resolved,h,← read_agrees ok h] using found

end Katazume.Constraints
