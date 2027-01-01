import Half

/-!
# The price of estimating outage loss from a summary

The report gives all named pair agreements (equivalently, distances)
and every site's symbol histogram. A single row of the matrix suffices
for the optimal uniform rate. The lower bound allows the entire report.
-/

namespace Snowball.WarningPrice
open Warning
open Warning.Seven (Mode)
open Warning.Third (agreements risk)
open Warning.Half (Word frequency)

variable {P : Type} {n a : Nat}

/-- Nonnegative rational forecasts use an explicit denominator. -/
structure Forecast where
  ticks : Nat
  scale : Nat
  pos : 0 < scale

/-- Absolute error at most n * r / s for s positive. -/
def Within (f : Forecast) (n a r s : Nat) : Prop :=
  s * f.ticks ≤ s * (a * f.scale) + r * n * f.scale ∧
  s * (a * f.scale) ≤ s * f.ticks + r * n * f.scale

abbrev Estimator := (P : Type) → (n : Nat) → List P →
  (Fin n → Mode → Nat) → (P → P → Nat) → Forecast

def predict (E : Estimator) (l : List P) (A : P → Word n) : Forecast :=
  E P n l (frequency l A) (fun p q => agreements (A p) (A q))

def least (f : P → Nat) (p : P) : List P → Nat
  | [] => f p
  | q::l => min (f q) (least f p l)

/-- Take the midpoint of [m, (n+m)/2], where m is the smallest
agreement with the first plan. -/
def anchor : Estimator := fun _ n l _ M =>
  match l with
  | [] => ⟨0,1,by decide⟩
  | p::t => ⟨n + 3 * least (M p) p t,4,by decide⟩

private theorem least_spec (f : P → Nat) (p : P) (l : List P) :
    (∀ q ∈ p::l, least f p l ≤ f q) ∧ ∃ q, least f p l = f q := by
  induction l with
  | nil => exact ⟨by simp [least],p,rfl⟩
  | cons x l ih =>
    constructor
    · intro q h
      by_cases e : q = x
      · subst q
        exact Nat.min_le_left _ _
      · have mem : q ∈ p::l := by
          simp only [List.mem_cons] at h ⊢
          grind
        exact Nat.le_trans (Nat.min_le_right _ _) (ih.1 q mem)
    · obtain ⟨q,hq⟩ := ih.2
      by_cases e : f x ≤ least f p l
      · exact ⟨x,Nat.min_eq_left e⟩
      · exact ⟨q,(Nat.min_eq_right (by omega)).trans hq⟩

private theorem triangle (x y z : Word n) :
    agreements x y + agreements x z ≤ n + agreements y z := by
  unfold agreements
  conv => rhs; lhs; rw [← List.length_finRange (n := n)]
  generalize List.finRange n = sites
  induction sites with
  | nil => exact Nat.le_refl 0
  | cons i rest ih =>
    simp only [List.countP_cons,List.length_cons,decide_eq_true_eq]
    by_cases xy : x i = y i <;> grind

theorem interval (A : P → Word n) (p : P) (t : List P)
    (cover : ∀ q, q ∈ p::t) (h : Sharp (risk A) a) :
    let m := least (fun q => agreements (A p) (A q)) p t
    m ≤ a ∧ 2*a ≤ n+m := by
  obtain ⟨lo,q,eq⟩ := least_spec (fun q => agreements (A p) (A q)) p t
  obtain ⟨r,hr⟩ := h.1 (A p)
  obtain ⟨x,hx⟩ := h.2
  refine ⟨Nat.le_trans (lo r (cover r)) hr,?_⟩
  have h1 := hx p
  have h2 := hx q
  unfold risk at h1 h2
  rw [eq]
  exact Nat.le_trans (by omega : 2*a ≤ agreements x (A p) + agreements x (A q))
    (triangle x (A p) (A q))

theorem upper (l : List P) (A : P → Word n) (cover : ∀ p, p ∈ l)
    (h : Sharp (risk A) a) : Within (predict anchor l A) n a 1 4 := by
  cases l with
  | nil =>
    obtain ⟨p,_⟩ := h.1 (fun _ => 0)
    exact False.elim (List.not_mem_nil (cover p))
  | cons p t =>
    have hi := interval A p t cover h
    simp only [predict,anchor,Within]
    constructor <;> omega

/-- Even an estimator told the full roster, every histogram and the whole
distance matrix misses any smaller rate on some arbitrarily large input. -/
theorem lower (E : Estimator) (r s N : Nat) (h : 4*r < s) :
    ∃ (n : Nat) (P : Type) (l : List P) (A : P → Word n) (a : Nat),
      N ≤ n ∧ 0 < n ∧ l.Nodup ∧ (∀ p, p ∈ l) ∧ Function.Injective A ∧
      Sharp (risk A) a ∧ ¬ Within (predict E l A) n a r s := by
  obtain ⟨n,a,hn,pos,real,gap⟩ :=
    Warning.Half.half_is_supremum.2 (2*r) s N (by omega)
  obtain ⟨P,l,A,B,nd,cover,ia,ib,counts,pairs,ha,hb⟩ := real
  have same : predict E l A = predict E l B := by
    unfold predict
    rw [show frequency l A = frequency l B from funext fun i => funext (counts i)]
    exact congrArg (E P n l (frequency l B)) (funext fun p => funext (pairs p))
  by_cases ok : Within (predict E l A) n a r s
  · refine ⟨n,P,l,B,0,hn,pos,nd,cover,ib,hb,?_⟩
    rw [← same]
    intro h0
    let f := predict E l A
    have hi : s * (a * f.scale) ≤ s * f.ticks + r*n*f.scale := ok.2
    have lo : s * f.ticks ≤ r*n*f.scale := by simpa using h0.1
    have strict := Nat.mul_lt_mul_of_pos_right gap f.pos
    rw [Nat.mul_assoc s a, Nat.mul_assoc 2 r n, Nat.mul_assoc 2 (r*n)] at strict
    omega
  · exact ⟨n,P,l,A,a,hn,pos,nd,cover,ia,ha,ok⟩

end Snowball.WarningPrice

#print axioms Snowball.WarningPrice.interval
#print axioms Snowball.WarningPrice.upper
#print axioms Snowball.WarningPrice.lower
