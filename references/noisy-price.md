# Price a report with emergency recourse

For two equal, equally likely, mutually exclusive outages, let H ≤ D units be transferable, p the backup price and V ≥ 2p the emergency price. For symmetric error e ≤ 1/2, first buy D−H per site. The contested H units cost min(p,eV) each. Either protect both outcomes and ignore the report or route all H to the named site. Subtracting gives the maximum fee H max(0,p−eV).

In the lower bound, price the sum of correct-report shortfalls at p−m and the sum over all four cases at m/2 where m=min(p,eV). These inequalities charge no more than the emergency bill. The construction attains both regimes. If no emergency purchase is allowed, any full-support report leaves the hard requirements unchanged.

At D=H=8, p=100 and V=500, reducing delivered error from 25% to 10% saves $400 before fees. Repeating a message only helps under a suitable joint error law.

[Lean](https://github.com/Svyable/EnergyLib/blob/9a0bc6c0745ebac6fdb8542894387c2839f8b7a8/EnergyLib/Reliability/NoisyWarning.lean) · [Replay](https://github.com/Svyable/EnergyLib/actions/runs/52449814325) · [Signal Budget](https://svyable.github.io/EnergyLib/noisy/)
