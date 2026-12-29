# Price a common service target

Give every new request the same multiplier t in [0,1]. In each scenario, sum the balance equations inside a cut. Internal transfers cancel. Charge each entering line only for usable capacity and each local project only for delivered power. Use one investment vector and one budget across all cuts.

In [Portfolio Desk](https://svyable.github.io/EnergyLib/portfolio/) each town wants 6 kW. Let l,r be line ratings and x,y local power. Multiply 6t ≤ l+x by 20, 6t ≤ r+y by 30 and 12t ≤ 8+x+y by 80. Adding gives 1260t ≤ 640+20l+30r+100x+110y ≤ 640+B because y costs 120 per kW. The last cut prevents spending the same hub surplus twice.

At B = 480, (8,16,8,0)/3 attains 8/9. The same weights cap the improvement at ΔB/1260. At B = 620, (2,6,4,0) reaches full service. Beyond this point the service ceiling binds. For dynamic storage, carry inventory through time before crediting the next hour.

[Lean](https://github.com/Svyable/EnergyLib/blob/e83727d245949cca4b7e486efc2cf96252f58651/Bridges/Portfolio.lean) · [Replay](https://github.com/Svyable/EnergyLib/actions/runs/52399916564)
