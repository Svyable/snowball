# Work backward from a disconnected interval

For an initially empty store, let H positive hours of import precede T positive hours without supply at demand d. No standing losses. With positive conversion efficiencies c and e, usable energy requires nameplate E ≥ dT/e. This forces line capacity L ≥ E_min/(cH) and symmetric converter P ≥ max(d,L_min). These lower bounds are jointly attainable if the source can supply L_min. Charge steadily for H hours, then discharge d for T hours. With more complex paths use the inventory recurrence instead of adding unrelated peaks.

At H=T=2, d=4 and both efficiencies 80%, the sharp ratings are 6.25 kW, 6.25 kW and 10 kWh. Pricing them at 40, 80 and 50 respectively gives $1,250. A 5 kWh store fails after one hour.

[Lean instance](https://github.com/Svyable/EnergyLib/blob/df00e24f121e575871d8e09e9f33163ec7cefd66/EnergyLib/Reliability/Expansion.lean) · [Replay](https://github.com/Svyable/EnergyLib/actions/runs/52430624703) · [Outage Sizing Desk](https://svyable.github.io/EnergyLib/expansion/)
