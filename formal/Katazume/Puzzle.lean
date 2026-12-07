import Std

namespace Katazume.Puzzle

-- Shared notation for types and normalized individual indices. Binder bodies
-- use de Bruijn indices for both term and type variables. Symbols have separate
-- namespaces for type atoms, constants, predicates and built-in constructors.
inductive Expr where
  | sym (name : String)
  | bound (index : Nat)
  | app (fn arg : Expr)
  | abs (body : Expr)
  | given (index : Nat)
  deriving DecidableEq, Repr

def shift (e : Expr) (cut amount : Nat) : Expr :=
  match e with
  | .bound i => .bound (if i < cut then i else i + amount)
  | .app f a => .app (shift f cut amount) (shift a cut amount)
  | .abs b => .abs (shift b (cut+1) amount)
  | t => t

def subst (e : Expr) (v : Expr) (depth : Nat := 0) : Expr :=
  match e with
  | .bound i => if i == depth then shift v 0 depth else .bound (if i < depth then i else i-1)
  | .app f a => .app (subst f v depth) (subst a v depth)
  | .abs b => .abs (subst b v (depth+1))
  | t => t

/-- A type from the enclosing context survives opening and closing a fresh binder. -/
theorem subst_shift_cancel (e value : Expr) (depth : Nat) :
    subst (shift e depth 1) value depth = e := by
  induction e generalizing depth with
  | sym | given => rfl
  | bound i =>
    by_cases h : i < depth
    · simp [shift,subst,h,show i ≠ depth by omega]
    · simp [shift,subst,h,show i + 1 ≠ depth by omega,show ¬ i + 1 < depth by omega]
  | app f x hf hx => simp [shift,subst,hf,hx]
  | abs b ih => simp [shift,subst,ih]

def binary (op : String) (a b : Expr) := Expr.app (.app (.sym op) a) b
def piTy (a b : Expr) := binary "pi" a (.abs b)
def arrow (a b : Expr) := piTy a (shift b 0 1)
def natTy := Expr.sym "type:ℕ"
def zero := Expr.sym "zero"
def succ (x : Expr) := Expr.app (.sym "succ") x
def equality (domain a b : Expr) := Expr.app (binary "eq" domain a) b

private def addNormal (a : Expr) : Expr → Expr
  | .sym "zero" => a
  | .app (.sym "succ") b => succ (addNormal a b)
  | b => binary "add" a b

-- Substitution may expose a projection or transport that was stuck on a binder.
def indexApp (f x : Expr) : Expr :=
  match f, x with
  | .sym "predicate:fst", .app (.app (.sym "predicate:pair") l) _ => l
  | .sym "predicate:snd", .app (.app (.sym "predicate:pair") _) r => r
  | .app (.sym "predicate:rewrite") (.app (.sym "predicate:refl") _), v => v
  | _, _ => .app f x

private def normal (reduce : Bool) : Expr → Expr
  | .app (.app (.sym "add") a) b =>
    let l := normal reduce a
    let r := normal reduce b
    if reduce then addNormal l r else binary "add" l r
  | .app f a => indexApp (normal reduce f) (normal reduce a)
  | .abs b => .abs (normal reduce b)
  | t => t

def same (reduce : Bool) (a b : Expr) := decide (normal reduce a = normal reduce b)

theorem subst_binary (op : String) (a b x : Expr) :
    subst (binary op a b) x = binary op (subst a x) (subst b x) := rfl

theorem same_sum_iff : same r (binary "sum" a b) (binary "sum" c d) = true ↔
    same r a c = true ∧ same r b d = true := by
  simp [same,binary,normal,indexApp]

theorem same_prod_iff : same r (binary "prod" a b) (binary "prod" c d) = true ↔
    same r a c = true ∧ same r b d = true := by
  simp [same,binary,normal,indexApp]

-- The occurrence number is one-based, with zero selecting every occurrence.
private def replaceAt (reduce : Bool) (from_ to_ : Expr) (pick : Nat) (t : Expr)
    (count : Nat := 0) : Expr × Nat :=
  if same reduce t from_ then
    (if pick == 0 || pick == count + 1 then to_ else t, count + 1)
  else match t with
    | .app f a =>
      let (f', n) := replaceAt reduce from_ to_ pick f count
      let (a', n) := replaceAt reduce from_ to_ pick a n
      (.app f' a', n)
    | .abs b =>
      let (b', n) := replaceAt reduce (shift from_ 0 1) (shift to_ 0 1) pick b count
      (.abs b', n)
    | _ => (t, count)

inductive Op where
  | given | variable | unit | zero | lambda | apply | pair | fst | snd | inl | inr | cases
  | absurd | pack | unpack | poly | inst | witness | openWitness | refl | rewrite | succ | add | induction
  deriving DecidableEq

structure Step where
  op : Op
  claim : Expr
  index : Nat        -- given, bound variable, or selected rewrite occurrence
  argument : Expr    -- type witness for pack or inst

inductive Tree where
  | leaf (s : Step)
  | unary (s : Step) (a : Tree)
  | binary (s : Step) (a b : Tree)
  | ternary (s : Step) (a b c : Tree)

def Tree.step : Tree → Step
  | .leaf s | .unary s _ | .binary s _ _ | .ternary s _ _ _ => s

private def Op.symbol : Op → Expr
  | .unit => .sym "predicate:unit"
  | .succ => .sym "succ"
  | .add => .sym "add"
  | .lambda => .sym "predicate:lambda"
  | .apply => .sym "predicate:apply"
  | .pair => .sym "predicate:pair"
  | .fst => .sym "predicate:fst"
  | .snd => .sym "predicate:snd"
  | .inl => .sym "predicate:inl"
  | .inr => .sym "predicate:inr"
  | .cases => .sym "predicate:cases"
  | .absurd => .sym "predicate:absurd"
  | .pack => .sym "predicate:pack"
  | .unpack => .sym "predicate:unpack"
  | .poly => .sym "predicate:poly"
  | .inst => .sym "predicate:inst"
  | .witness => .sym "predicate:witness"
  | .openWitness => .sym "predicate:openWitness"
  | .refl => .sym "predicate:refl"
  | .rewrite => .sym "predicate:rewrite"
  | .induction => .sym "predicate:induction"
  | .zero => .sym "zero"
  | .given | .variable => .sym "invalid"

-- Compute individual indices from the same proof tree that is checked below.
-- Erased type binders introduce no term variable into a quoted index.
private def quoteTree : Tree → Expr
  | .leaf s => match s.op with
    | .given => .given s.index
    | .variable => .bound s.index
    | op => op.symbol
  | .unary s a => match s.op with
    | .lambda => .abs (quoteTree a)
    | .poly => .app s.op.symbol (subst (quoteTree a) (.sym "erased"))
    | op => .app op.symbol (quoteTree a)
  | .binary s a b =>
    let right := quoteTree b
    .app (.app s.op.symbol (quoteTree a)) (if s.op == .unpack then subst right (.sym "erased") else right)
  | .ternary s a b c => .app (.app (.app s.op.symbol (quoteTree a)) (quoteTree b)) (quoteTree c)

private def indexNormal : Nat → Expr → Option Expr
  | 0, _ => none
  | fuel+1, .abs b => (indexNormal fuel b).map .abs
  | fuel+1, .app f a => do
    let fn ← indexNormal fuel f
    let arg ← indexNormal fuel a
    match fn, arg with
    | .app (.sym "predicate:apply") (.abs b), x => indexNormal fuel (subst b x)
    | .app (.app (.sym "predicate:cases") (.app (.sym "predicate:inl") x)) l, _ =>
      indexNormal fuel (binary "predicate:apply" l x)
    | .app (.app (.sym "predicate:cases") (.app (.sym "predicate:inr") x)) _, r =>
      indexNormal fuel (binary "predicate:apply" r x)
    | _, _ => return indexApp fn arg
  | _+1, e => some e

private def uses (index : Nat) : Expr → Bool
  | .bound i => i == index
  | .app f a => uses index f || uses index a
  | .abs b => uses (index+1) b
  | _ => false

private def instanceMatches (reduce : Bool) (family : Expr) (value : Tree) (expected : Expr) :=
  if uses 0 family then
    (indexNormal 16000 (quoteTree value)).any (fun x => same reduce expected (subst family x))
  else same reduce expected (subst family (.sym "erased"))

private abbrev Locals := List (Option Expr)

private def leafRule (reduce : Bool) (givens : List Expr) (ctx : Locals) (s : Step) : Bool :=
  let check := same reduce s.claim
  match s.op with
  | .given => (givens[s.index]?).any check
  | .variable => (ctx[s.index]?.join).any (fun t => check (shift t 0 (s.index+1)))
  | .unit => check (.sym "type:⊤")
  | .zero => check natTy
  | _ => false

private def unaryRule (reduce : Bool) (s : Step) (child : Tree) : Bool :=
  let a := child.step.claim
  let eq := same reduce
  match s.op, s.claim, a with
  | .lambda, .app (.app (.sym "pi") _) (.abs body), _ => eq a body
  | .poly, .app (.sym "forall") (.abs body), _ => eq a body
  | .inst, _, .app (.sym "forall") (.abs body) => eq s.claim (subst body s.argument)
  | .pack, .app (.sym "exists") (.abs body), _ => eq a (subst body s.argument)
  | .fst, _, .app (.app (.sym "prod") l) _ => eq s.claim l
  | .snd, _, .app (.app (.sym "prod") _) r => eq s.claim r
  | .inl, .app (.app (.sym "sum") l) _, _ => eq a l
  | .inr, .app (.app (.sym "sum") _) r, _ => eq a r
  | .absurd, _, _ => eq a (.sym "type:⊥")
  | .succ, _, _ => eq a natTy && eq s.claim natTy
  | .refl, _, _ => (eq a natTy || eq a (.sym "type:D")) &&
    (indexNormal 16000 (quoteTree child)).any (fun x => eq s.claim (equality a x x))
  | _, _, _ => false

def rewriteResult (reduce : Bool) (proof source : Expr) (occurrence : Nat) : Option Expr := do
  let .app (.app (.app (.sym "eq") _) l) r := proof | none
  let (result, count) := replaceAt reduce l r occurrence source
  if occurrence <= count then some result else none

def inductionStep (family : Expr) :=
  let next := subst (shift family 1 1) (succ (.bound 0))
  piTy natTy (arrow family next)

def witnessHandler (dom family goal : Expr) := piTy dom (arrow family (shift goal 0 1))

private def binaryRule (reduce : Bool) (s : Step) (left right : Tree) : Bool :=
  let a := left.step.claim
  let b := right.step.claim
  let eq := same reduce
  match s.op, s.claim, a with
  | .apply, _, .app (.app (.sym "pi") dom) (.abs body) =>
    eq dom b && instanceMatches reduce body right s.claim
  | .pair, _, _ => eq s.claim (binary "prod" a b)
  | .unpack, _, .app (.sym "exists") (.abs body) => eq b (arrow body (shift s.claim 0 1))
  | .witness, .app (.app (.sym "sigma") dom) (.abs body), _ =>
    eq a dom && instanceMatches reduce body left b
  | .openWitness, _, .app (.app (.sym "sigma") dom) (.abs body) =>
    eq b (witnessHandler dom body s.claim)
  | .rewrite, _, _ => (rewriteResult reduce a b s.index).any (eq s.claim)
  | .add, _, _ => eq a natTy && eq b natTy && eq s.claim natTy
  | .induction, .app (.app (.sym "pi") dom) (.abs body), _ =>
    eq dom natTy && eq a (subst body zero) && eq b (inductionStep body)
  | _, _, _ => false

private def ternaryRule (reduce : Bool) (s : Step) (a b c : Expr) : Bool :=
  match s.op, a with
  | .cases, .app (.app (.sym "sum") l) r =>
    same reduce b (arrow l s.claim) && same reduce c (arrow r s.claim)
  | _, _ => false

private def childCtx (ctx : Locals) (s : Step) (slot : Nat) : Locals :=
  match s.op, s.claim, slot with
  | .lambda, .app (.app (.sym "pi") dom) (.abs _), 0 => some dom :: ctx
  | .poly, _, 0 | .unpack, _, 1 => none :: ctx
  | _, _, _ => ctx

def check (reduce : Bool) (givens : List Expr) (ctx : Locals) : Tree → Bool
  | .leaf s => leafRule reduce givens ctx s
  | .unary s a => unaryRule reduce s a && check reduce givens (childCtx ctx s 0) a
  | .binary s a b => binaryRule reduce s a b &&
      check reduce givens (childCtx ctx s 0) a && check reduce givens (childCtx ctx s 1) b
  | .ternary s a b c => ternaryRule reduce s a.step.claim b.step.claim c.step.claim &&
      check reduce givens ctx a && check reduce givens ctx b && check reduce givens ctx c

-- Derivations compose the individual puzzle rules in the scopes of their premises.
inductive Derives (r : Bool) (g : List Expr) : Locals → Tree → Prop where
  | leaf : leafRule r g ctx s = true → Derives r g ctx (.leaf s)
  | unary : unaryRule r s a = true → Derives r g (childCtx ctx s 0) a →
      Derives r g ctx (.unary s a)
  | binary : binaryRule r s a b = true →
      Derives r g (childCtx ctx s 0) a → Derives r g (childCtx ctx s 1) b → Derives r g ctx (.binary s a b)
  | ternary : ternaryRule r s a.step.claim b.step.claim c.step.claim = true →
      Derives r g ctx a → Derives r g ctx b → Derives r g ctx c → Derives r g ctx (.ternary s a b c)

theorem check_iff : check r g ctx t = true ↔ Derives r g ctx t := by
  induction t generalizing ctx <;> constructor
  all_goals first
    | intro h; cases h <;> simp_all [check]
    | simp_all only [check, Bool.and_eq_true]; intro h
      constructor <;> solve_by_elim [And.left, And.right]

private def wellScoped (depth givens : Nat) : Expr → Bool
  | .sym _ => true
  | .bound i => i < depth
  | .given i => i < givens
  | .app f x => wellScoped depth givens f && wellScoped depth givens x
  | .abs b => wellScoped (depth+1) givens b

private def stepScoped (depth givens : Nat) (s : Step) : Bool :=
  wellScoped depth givens s.claim && wellScoped depth givens s.argument

private def treeScoped (givens depth : Nat) : Tree → Bool
  | .leaf s => stepScoped depth givens s
  | .unary s a => stepScoped depth givens s &&
      treeScoped givens (if s.op == .lambda || s.op == .poly then depth+1 else depth) a
  | .binary s a b => stepScoped depth givens s && treeScoped givens depth a &&
      treeScoped givens (if s.op == .unpack then depth+1 else depth) b
  | .ternary s a b c => stepScoped depth givens s &&
      treeScoped givens depth a && treeScoped givens depth b && treeScoped givens depth c

def accepts (reduce : Bool) (givens : List Expr) (goal : Expr) (t : Tree) : Bool :=
  givens.all (wellScoped 0 givens.length) && wellScoped 0 givens.length goal &&
    treeScoped givens.length 0 t && same reduce goal t.step.claim && check reduce givens [] t

theorem accepts_derives (accepted : accepts r g goal t = true) :
    normal r goal = normal r t.step.claim ∧ Derives r g [] t := by
  simp only [accepts, Bool.and_eq_true, same, decide_eq_true_eq, check_iff] at accepted
  exact ⟨accepted.1.2, accepted.2⟩

end Katazume.Puzzle
