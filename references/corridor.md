# Eliminate a shared transfer before taking peaks

[EnergyLib #4](https://github.com/Svyable/EnergyLib/pull/4) · [Lean module](https://github.com/Svyable/EnergyLib/blob/68784107eb92e4b3d3fbbff505b9ece75c9d85a8/EnergyLib/Reliability/Deliverability.lean) · [Independent replay](https://github.com/Svyable/EnergyLib/actions/runs/52378521843/job/162012711541) · [Corridor Desk](https://svyable.github.io/EnergyLib/corridor/)

One installation (x,y) must serve all outages. A different signed transfer f can be used in each. With deficits L,R and symmetric capacity K ≥ 0, intersect [−K,K] with [R−y,x−L]. Choosing the larger lower endpoint constructs a witness exactly when L≤x+K, R≤y+K and L+R≤x+y.

Apply the [shared reserve recipe](common-reserve.md) to each left side separately. If W and E are the positive parts of the largest L−K and R−K and P is the positive part of the largest L+R, the least total is max(P,W+E). Install W on the left and the balance on the right.

The order of the quantifiers matters. With deficits (40,0) and (0,40) and K=5, a relocatable block needs 40 kW. Fixed sites require 70 kW. With deficits (−20,20) and K=5, pooled demand is balanced but one side needs 15 kW.

Run `python3 examples/corridor.py` for finite controls. With three or more nodes, singleton cuts plus the aggregate can miss a constrained group. Retain every incoming cut for a general lossless directed network.

Prepared with OpenAI Codex assistance.
