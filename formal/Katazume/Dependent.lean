import Katazume.Puzzle

namespace Katazume.Dependent

open Puzzle

inductive Unary where | succ | fst | snd | refl
inductive Binary where | apply | pair | add

/-- Terms whose type is determined by their inputs and declarations. -/
inductive Term where
  | given (i : Nat)
  | var (i : Nat)
  | zero
  | unary (op : Unary) (x : Term)
  | binary (op : Binary) (l r : Term)
  | rewrite (occurrence : Nat) (proof value : Term)
  | appliedLam (body arg : Term)
  | unit

/-- Lambdas and dependent pairs also use the type expected by their parent. -/
inductive Body where
  | term (t : Term)
  | lam (b : Body)
  | pair (l r : Body)
  | witness (value : Term) (evidence : Body)
  | openWitness (pkg : Term) (handler : Body)
  | induction (base step : Body)
  | cases (scrutinee : Term) (left right : Body)
  | inl (value : Body)
  | inr (value : Body)
  | absurd (value : Body)
  | call (fn : Term) (arg : Body)
  | appliedId (arg : Body)
  | appliedIntro (body : Body) (arg : Term)

-- Instantiate the quoted body at a direct lambda application. Conversion also
-- reduces projections and transport exposed by substitution.
def Term.index : Term → Expr
  | .given i => .given i
  | .var i => .bound i
  | .zero => Puzzle.zero
  | .unit => .sym "predicate:unit"
  | .appliedLam b x => subst b.index x.index
  | .unary .succ x => succ x.index
  | .unary .fst p => indexApp (.sym "predicate:fst") p.index
  | .unary .snd p => indexApp (.sym "predicate:snd") p.index
  | .unary .refl x => .app (.sym "predicate:refl") x.index
  | .binary .apply f x => Puzzle.binary "predicate:apply" f.index x.index
  | .binary .pair l r => Puzzle.binary "predicate:pair" l.index r.index
  | .binary .add l r => Puzzle.binary "add" l.index r.index

  | .rewrite _ proof x => indexApp (.app (.sym "predicate:rewrite") proof.index) x.index

def Body.index : Body → Expr
  | .term t => t.index
  | .lam b => .abs b.index
  | .appliedId x => x.index
  | .appliedIntro b x => subst b.index x.index
  | .pair l r => binary "predicate:pair" l.index r.index
  | .witness x e => binary "predicate:witness" x.index e.index
  | .openWitness s k => binary "predicate:openWitness" s.index k.index
  | .induction b s => binary "predicate:induction" b.index s.index
  | .cases s l r => .app (binary "predicate:cases" s.index l.index) r.index
  | .inl x => .app (.sym "predicate:inl") x.index
  | .inr x => .app (.sym "predicate:inr") x.index
  | .absurd x => .app (.sym "predicate:absurd") x.index
  | .call f x => binary "predicate:apply" f.index x.index

private def unaryType (r : Bool) (op : Unary) (x : Term) (a : Expr) : Option Expr :=
  match op, a with
  | .succ, _ => if same r a natTy then some natTy else none
  | .fst, .app (.app (.sym "prod") t) _ => some t
  | .snd, .app (.app (.sym "prod") _) t => some t
  | .refl, _ => if same r a natTy || same r a (.sym "type:D") then some (equality a x.index x.index) else none
  | _, _ => none

private def binaryType (r : Bool) (op : Binary) (right : Term) (a b : Expr) : Option Expr :=
  match op with
  | .apply => match a with
    | .app (.app (.sym "pi") dom) (.abs family) =>
      if same r dom b then some (subst family right.index) else none
    | _ => none
  | .pair => some (binary "prod" a b)
  | .add => if same r a natTy && same r b natTy then some natTy else none

private def lookup (ctx : List Expr) (i : Nat) :=
  ctx[i]?.map fun t => shift t 0 (i+1)

def infer (r : Bool) (g ctx : List Expr) : Term → Option Expr
  | .given i => g[i]?
  | .var i => lookup ctx i
  | .zero => some natTy
  | .unit => some (.sym "type:⊤")
  | .appliedLam b x => do
    let dom ← infer r g ctx x
    let family ← infer r g (dom :: ctx) b
    return subst family x.index
  | .unary op x => do unaryType r op x (← infer r g ctx x)
  | .binary op l t => do binaryType r op t (← infer r g ctx l) (← infer r g ctx t)

  | .rewrite i p x => do rewriteResult r (← infer r g ctx p) (← infer r g ctx x) i

/-- A lambda body is typed with a fresh variable before its argument is substituted. -/
inductive Synth (r : Bool) (g : List Expr) : List Expr → Term → Expr → Prop where
  | given : g[i]? = some t → Synth r g ctx (.given i) t
  | var : lookup ctx i = some t → Synth r g ctx (.var i) t
  | zero : Synth r g ctx .zero natTy
  | unit : Synth r g ctx .unit (.sym "type:⊤")
  | appliedLam : Synth r g ctx x dom → Synth r g (dom :: ctx) b family →
      Synth r g ctx (.appliedLam b x) (subst family x.index)
  | unary : Synth r g ctx x a → unaryType r op x a = some t → Synth r g ctx (.unary op x) t
  | binary : Synth r g ctx l a → Synth r g ctx x b → binaryType r op x a b = some t →
      Synth r g ctx (.binary op l x) t

  | rewrite : Synth r g ctx p eq → Synth r g ctx x a → rewriteResult r eq a i = some t →
      Synth r g ctx (.rewrite i p x) t

theorem infer_iff : infer r g ctx x = some t ↔ Synth r g ctx x t := by
  constructor
  · intro h
    induction x generalizing ctx t with
    | given => exact .given h
    | var => exact .var h
    | zero => cases h; exact .zero
    | unit => cases h; exact .unit
    | appliedLam b x body arg =>
      obtain ⟨dom,hx,rest⟩ := Option.bind_eq_some_iff.mp h
      obtain ⟨family,hb,eq⟩ := Option.bind_eq_some_iff.mp rest
      cases eq
      exact .appliedLam (arg hx) (body hb)
    | unary op x ih =>
      obtain ⟨_,hx,eq⟩ := Option.bind_eq_some_iff.mp h
      exact .unary (ih hx) eq
    | binary op l x left right | rewrite op l x left right =>
      obtain ⟨_,hl,rest⟩ := Option.bind_eq_some_iff.mp h
      obtain ⟨_,hx,eq⟩ := Option.bind_eq_some_iff.mp rest
      first | exact .binary (left hl) (right hx) eq | exact .rewrite (left hl) (right hx) eq
  · intro h
    induction h <;> simp_all [infer]

/-- Identity supplies its argument's expected type even when that argument is
    a lambda or a witness which does not synthesize a type on its own. -/
theorem infer_appliedId : infer r g ctx (.appliedLam (.var 0) x) = infer r g ctx x := by
  cases hx : infer r g ctx x <;> simp [infer,hx,lookup,subst_shift_cancel]

theorem appliedLam_iff : Synth r g ctx (.appliedLam b x) t ↔
    ∃ dom family, Synth r g ctx x dom ∧ Synth r g (dom :: ctx) b family ∧ subst family x.index = t := by
  constructor
  · intro h
    cases h with
    | appliedLam hx hb => exact ⟨_,_,hx,hb,rfl⟩
  · rintro ⟨_,_,hx,hb,rfl⟩
    exact .appliedLam hx hb

/-- In particular, an application requires the actual domain and its
    codomain contains the index of the supplied argument. -/
theorem apply_iff : Synth r g ctx (.binary .apply f x) t ↔
    ∃ dom family b, Synth r g ctx f (piTy dom family) ∧ Synth r g ctx x b ∧
      same r dom b = true ∧ subst family x.index = t := by
  constructor
  · intro h
    cases h with
    | binary hf hx eq =>
      simp only [binaryType] at eq
      split at eq
      · split at eq
        · cases eq; exact ⟨_,_,_,hf,hx,by assumption,rfl⟩
        · contradiction
      · contradiction
  · rintro ⟨dom,family,b,hf,hx,eq,rfl⟩
    exact .binary hf hx (by simp [piTy,binary,binaryType,eq])

-- Test the specialized leaves. An injection imposes no constraint on its
-- missing summand; pairs constrain both components in the same binder context.
private def checkResult (r : Bool) (g inner : List Expr) (x : Expr) : Body → Expr → Bool
  | .term t, goal => (infer r g inner t).any fun f => same r goal (subst f x)
  | .inl v, goal => match goal with
    | .app (.app (.sym "sum") a) _ => checkResult r g inner x v a
    | _ => false
  | .inr v, goal => match goal with
    | .app (.app (.sym "sum") _) b => checkResult r g inner x v b
    | _ => false
  | .pair l v, goal => match goal with
    | .app (.app (.sym "prod") a) b => checkResult r g inner x l a && checkResult r g inner x v b
    | _ => false
  | _, _ => false

inductive ResultFamily (r : Bool) (g inner : List Expr) : Body → Expr → Expr → Prop where
  | term : Synth r g inner t f → ResultFamily r g inner (.term t) goal f
  | inl : ResultFamily r g inner v a f →
      ResultFamily r g inner (.inl v) (binary "sum" a b) (binary "sum" f other)
  | inr : ResultFamily r g inner v b f →
      ResultFamily r g inner (.inr v) (binary "sum" a b) (binary "sum" other f)
  | pair : ResultFamily r g inner l a f → ResultFamily r g inner v b h →
      ResultFamily r g inner (.pair l v) (binary "prod" a b) (binary "prod" f h)

private theorem checkResult_iff : checkResult r g ctx x b goal = true ↔
    ∃ f, ResultFamily r g ctx b goal f ∧ same r goal (subst f x) = true := by
  constructor
  · intro h
    induction b generalizing goal with
    | term t =>
      cases ht : infer r g ctx t <;> simp [checkResult,ht] at h
      exact ⟨_,.term (infer_iff.mp ht),h⟩
    | inl v ih =>
      simp only [checkResult] at h
      split at h
      next a b =>
        obtain ⟨f,hf,eq⟩ := ih h
        exact ⟨_,.inl (other := shift b 0 1) hf,by
          rw [subst_binary,subst_shift_cancel]; exact same_sum_iff.mpr ⟨eq,by simp [same]⟩⟩
      next => contradiction
    | inr v ih =>
      simp only [checkResult] at h
      split at h
      next a b =>
        obtain ⟨f,hf,eq⟩ := ih h
        exact ⟨_,.inr (other := shift a 0 1) hf,by
          rw [subst_binary,subst_shift_cancel]; exact same_sum_iff.mpr ⟨by simp [same],eq⟩⟩
      next => contradiction
    | pair l v il iv =>
      simp only [checkResult] at h
      split at h
      · simp only [Bool.and_eq_true] at h
        obtain ⟨_,hl,el⟩ := il h.1
        obtain ⟨_,hv,ev⟩ := iv h.2
        exact ⟨_,.pair hl hv,by rw [subst_binary]; exact same_prod_iff.mpr ⟨el,ev⟩⟩
      · contradiction
    | _ => simp [checkResult] at h
  · rintro ⟨f,h,eq⟩
    induction h with
    | term ht => simp [checkResult,infer_iff.mpr ht,eq]
    | inl _ ih =>
      rw [subst_binary,same_sum_iff] at eq
      exact ih eq.1
    | inr _ ih =>
      rw [subst_binary,same_sum_iff] at eq
      exact ih eq.2
    | pair _ _ il iv =>
      rw [subst_binary,same_prod_iff] at eq
      exact Bool.and_eq_true_iff.mpr ⟨il eq.1,iv eq.2⟩

def checkIn (r : Bool) (g ctx : List Expr) : Body → Expr → Bool
  | .term t, goal => (infer r g ctx t).any (same r goal)
  | .appliedId x, goal => checkIn r g ctx x goal
  | .appliedIntro b x, goal =>
    (infer r g ctx x).any fun dom => checkResult r g (dom :: ctx) x.index b goal
  | .lam b, goal => match goal with
    | .app (.app (.sym "pi") dom) (.abs family) => checkIn r g (dom :: ctx) b family
    | _ => false
  | .pair l t, goal => match goal with
    | .app (.app (.sym "prod") a) b => checkIn r g ctx l a && checkIn r g ctx t b
    | _ => false
  | .witness x e, goal => match goal with
    | .app (.app (.sym "sigma") dom) (.abs family) =>
      (infer r g ctx x).any (same r dom) && checkIn r g ctx e (subst family x.index)
    | _ => false
  | .openWitness x k, goal =>
    match infer r g ctx x with
    | some (.app (.app (.sym "sigma") dom) (.abs family)) => checkIn r g ctx k (witnessHandler dom family goal)
    | _ => false

  | .induction b s, goal => match goal with
    | .app (.app (.sym "pi") dom) (.abs family) =>
      same r dom natTy && checkIn r g ctx b (subst family zero) && checkIn r g ctx s (inductionStep family)
    | _ => false
  | .cases s l t, goal => match infer r g ctx s with
    | some (.app (.app (.sym "sum") a) b) => checkIn r g ctx l (arrow a goal) && checkIn r g ctx t (arrow b goal)
    | _ => false
  | .inl x, goal => match goal with
    | .app (.app (.sym "sum") a) _ => checkIn r g ctx x a
    | _ => false
  | .inr x, goal => match goal with
    | .app (.app (.sym "sum") _) b => checkIn r g ctx x b
    | _ => false
  | .absurd x, _ => checkIn r g ctx x (.sym "type:⊥")
  | .call f x, goal => match infer r g ctx f with
    | some (.app (.app (.sym "pi") dom) (.abs family)) =>
      checkIn r g ctx x dom && same r goal (subst family x.index)
    | _ => false

inductive Checks (r : Bool) (g : List Expr) : List Expr → Body → Expr → Prop where
  | appliedIntro : Synth r g ctx x dom → ResultFamily r g (dom :: ctx) b goal family →
      same r goal (subst family x.index) = true → Checks r g ctx (.appliedIntro b x) goal
  | appliedId : Checks r g ctx x goal → Checks r g ctx (.appliedId x) goal
  | term : Synth r g ctx x a → same r goal a = true → Checks r g ctx (.term x) goal
  | lam : Checks r g (dom :: ctx) b family → Checks r g ctx (.lam b) (piTy dom family)
  | pair : Checks r g ctx l a → Checks r g ctx t b → Checks r g ctx (.pair l t) (binary "prod" a b)
  | witness : Synth r g ctx x a → same r dom a = true → Checks r g ctx e (subst family x.index) →
      Checks r g ctx (.witness x e) (binary "sigma" dom (.abs family))
  | openWitness : Synth r g ctx x (binary "sigma" dom (.abs family)) →
      Checks r g ctx k (witnessHandler dom family goal) → Checks r g ctx (.openWitness x k) goal

  | induction : same r dom natTy = true → Checks r g ctx b (subst family zero) →
      Checks r g ctx s (inductionStep family) → Checks r g ctx (.induction b s) (piTy dom family)
  | cases : Synth r g ctx s (binary "sum" a b) → Checks r g ctx l (arrow a goal) →
      Checks r g ctx t (arrow b goal) → Checks r g ctx (.cases s l t) goal
  | inl : Checks r g ctx x a → Checks r g ctx (.inl x) (binary "sum" a b)
  | inr : Checks r g ctx x b → Checks r g ctx (.inr x) (binary "sum" a b)
  | absurd : Checks r g ctx x (.sym "type:⊥") → Checks r g ctx (.absurd x) goal
  | call : Synth r g ctx f (piTy dom family) → Checks r g ctx x dom →
      same r goal (subst family x.index) = true → Checks r g ctx (.call f x) goal

theorem ResultFamily.checks (h : ResultFamily r g ctx b goal f) : Checks r g ctx b f := by
  induction h with
  | term ht => exact .term ht (by simp [same])
  | inl _ ih => exact .inl ih
  | inr _ ih => exact .inr ih
  | pair _ _ il ir => exact .pair il ir

theorem appliedIntro_sound (h : Checks r g ctx (.appliedIntro b x) goal) :
    ∃ dom family, Synth r g ctx x dom ∧ Checks r g (dom :: ctx) b family ∧
      same r goal (subst family x.index) = true := by
  cases h with
  | appliedIntro hx hf eq => exact ⟨_,_,hx,hf.checks,eq⟩

theorem checkIn_iff : checkIn r g ctx b goal = true ↔ Checks r g ctx b goal := by
  constructor
  · intro h
    induction b generalizing ctx goal with
    | appliedId x ih => exact .appliedId (ih h)
    | appliedIntro b x _ =>
      cases hx : infer r g ctx x <;> simp [checkIn,hx] at h
      obtain ⟨_,hf,eq⟩ := checkResult_iff.mp h
      exact .appliedIntro (infer_iff.mp hx) hf eq
    | term x =>
      cases eq : infer r g ctx x <;> simp [checkIn,eq] at h
      exact .term (infer_iff.mp eq) h
    | lam b ih =>
      unfold checkIn at h; split at h
      · exact .lam (ih h)
      · contradiction
    | pair l t il it =>
      unfold checkIn at h; split at h
      · simp only [Bool.and_eq_true] at h
        obtain ⟨hl,ht⟩ := h
        exact .pair (il hl) (it ht)
      · contradiction
    | witness x e ih =>
      unfold checkIn at h; split at h
      · simp only [Bool.and_eq_true] at h
        obtain ⟨hx,he⟩ := h
        cases eq : infer r g ctx x <;> simp [eq] at hx
        exact .witness (infer_iff.mp eq) hx (ih he)
      · contradiction
    | induction b s ib is =>
      simp only [checkIn] at h
      split at h
      · simp only [Bool.and_eq_true] at h
        exact .induction h.1.1 (ib h.1.2) (is h.2)
      · contradiction
    | cases s l t il it =>
      simp only [checkIn] at h
      split at h
      · simp only [Bool.and_eq_true] at h
        exact .cases (infer_iff.mp (by assumption)) (il h.1) (it h.2)
      · contradiction
    | inl x ih | inr x ih =>
      simp only [checkIn] at h
      split at h
      · first | exact .inl (ih h) | exact .inr (ih h)
      · contradiction
    | absurd x ih => exact .absurd (ih h)
    | call f x ih =>
      simp only [checkIn] at h
      split at h
      · simp only [Bool.and_eq_true] at h
        exact .call (infer_iff.mp (by assumption)) (ih h.1) h.2
      · contradiction
    | openWitness x k ih =>
      simp only [checkIn] at h
      split at h
      · exact .openWitness (infer_iff.mp (by assumption)) (ih h)
      · contradiction
  · intro h
    induction h with
    | appliedIntro hx hf eq => simp [checkIn,infer_iff.mpr hx,checkResult_iff.mpr ⟨_,hf,eq⟩]
    | _ => simp_all [checkIn,piTy,binary,← infer_iff]

def check (r : Bool) (g : List Expr) (goal : Expr) (b : Body) := checkIn r g [] b goal

theorem check_iff : check r g goal b = true ↔ Checks r g [] b goal := checkIn_iff

end Katazume.Dependent
