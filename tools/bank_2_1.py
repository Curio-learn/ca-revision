"""CAF304 2.1 Cost classification and behaviour — 15 exam-style questions."""
from bank_lib import q, money, num, table

T, S = 2, "2.1"

# ---------------- concept (6) ----------------
q("b2.1-01", T, S, 2, "concept", 1,
  "Harbour Bottling depreciates its bottle-filling line on a straight-line basis. For the cost object <b>a single bottle of product</b>, how is this depreciation classified?",
  "Product cost; fixed; indirect",
  [("Period cost; fixed; indirect", "cb-product-period", "Factory equipment depreciation is manufacturing overhead, so it's a product cost held in inventory until the bottles are sold."),
   ("Product cost; variable; indirect", "cb-behaviour", "Straight-line depreciation is the same each period whatever the output, so it's fixed."),
   ("Product cost; fixed; direct", "cb-direct-indirect", "The line serves every bottle; it can't be traced to one bottle in an economically feasible way, so it's indirect to each unit.")],
  ["Function: it relates to manufacturing, so it's manufacturing overhead, a product cost.",
   "Behaviour: straight-line depreciation doesn't change with output within the relevant range, so it's fixed.",
   "Traceability: it can't be traced to an individual bottle, so it's indirect to that cost object."])

q("b2.1-02", T, S, 2, "concept", 1,
  "A furniture manufacturer pays its sales team a commission of 4% of revenue. How is the commission classified?",
  "Period cost; variable",
  [("Product cost; variable", "cb-product-period", "Commissions are a selling cost. Only manufacturing costs are product costs, so it's expensed in the period incurred."),
   ("Period cost; fixed", "cb-behaviour", "A % of revenue moves in total with sales, so it's variable."),
   ("Period cost; step-fixed", "cb-step-type", "There's no step: the cost rises smoothly with every dollar of revenue.")],
  ["Function: selling cost → period cost (never inventoried).",
   "Behaviour: 4% of revenue changes in total in direct proportion to sales → variable."])

q("b2.1-03", T, S, 3, "concept", 1,
  "From 24 months of data, a plant estimates maintenance cost as <b>TC = $18,400 + $6.20 × machine hours</b>. The data covered 2,000 to 4,500 machine hours. Which statement is the most defensible?",
  "Predicting cost for a month of 1,000 machine hours with this function is unreliable",
  [("Maintenance would still cost $18,400 a month if the plant closed permanently", "cb-intercept-literal", "The intercept is an estimate within the observed range, not a shutdown cost. Many 'fixed' costs would stop on closure."),
   ("Maintenance cost per machine hour is a constant $6.20 within the range", "cb-avg-vs-marginal", "$6.20 is the variable (marginal) cost per hour. Average cost per hour also includes fixed cost and falls as hours rise."),
   ("Doubling machine hours from 2,000 to 4,000 doubles total maintenance cost", "cb-mixed-as-variable", "It's a mixed cost: total goes from $30,800 to $43,200, not double, because the $18,400 doesn't change.")],
  ["The cost function is only valid within the relevant range of the data (2,000–4,500 MH).",
   "1,000 MH is outside that range, so fixed and variable behaviour may differ there (e.g. contracts, minimum crews).",
   "Check of the trap: 2,000 MH → $18,400 + $12,400 = $30,800; 4,000 MH → $18,400 + $24,800 = $43,200 (not double)."])

q("b2.1-04", T, S, 2, "concept", 1,
  "A distributor is estimating warehouse costs with the high–low method. The month with the highest activity included a three-day system outage with emergency contractor costs. What should it do?",
  "Exclude that month and use the highest-activity month that is representative",
  [("Use the highest-cost month as the high point instead", "hl-cost-points", "High and low points are chosen on activity (the cost driver), not cost."),
   ("Keep it: the high–low method always uses the extreme activity levels", "hl-abnormal-point", "Using an abnormal period distorts both the variable rate and the fixed cost. Exclude abnormal observations first."),
   ("Use that month's activity with the cost from the next-highest month", "hl-mixed-rows", "Each point must pair activity with its own cost. Mixing rows produces a meaningless slope.")],
  ["High–low uses only two observations, so one abnormal point distorts the whole estimate.",
   "Remove abnormal periods (outages, strikes, one-off repairs), then select the highest and lowest remaining activity levels."])

q("b2.1-05", T, S, 2, "concept", 1,
  "An online retailer employs one packer for every 1,800 weekly orders, at $1,150 per packer per week. Weekly volume ranges from 2,000 to 11,000 orders. Packing labour is best described as:",
  "A step-variable cost",
  [("A step-fixed cost", "cb-step-type", "Step-fixed costs jump over wide activity ranges (e.g. leasing a second warehouse). Steps of 1,800 orders across a 9,000-order range are narrow."),
   ("A fixed cost", "cb-behaviour", "Total packing cost rises as orders rise (more packers), so it isn't fixed over this range."),
   ("A mixed cost", "cb-traceability-vs-behaviour", "A mixed cost has a fixed base plus a smooth per-unit rate. This cost moves in discrete jumps.")],
  ["Each packer covers 1,800 orders, so cost rises in small steps as volume grows.",
   "Small, frequent steps across the relevant range → step-variable (close to variable in practice)."])

q("b2.1-06", T, S, 3, "concept", 1,
  "An artisan bakery changes its cost object from <b>each sourdough loaf</b> to <b>the sourdough production line</b>. What happens to the classification of the sourdough line supervisor's salary?",
  "It changes from indirect to direct",
  [("It stays indirect, because salaries of supervisors are always overhead", "cb-direct-indirect", "Direct/indirect depends on the cost object. The salary is fully traceable to the sourdough line."),
   ("It changes from fixed to variable", "cb-traceability-vs-behaviour", "Changing the cost object changes traceability, not behaviour. The salary is fixed either way."),
   ("It changes from a period cost to a product cost", "cb-product-period", "It was always a product cost (manufacturing overhead); the cost object doesn't change function.")],
  ["Traceability is judged against the cost object.",
   "To one loaf: shared across many loaves → indirect. To the sourdough line: wholly traceable → direct.",
   "Behaviour (fixed) and function (product cost) are unchanged."])

# ---------------- calculation (9) ----------------
# Q7 high-low variable rate with row traps
rows = [("Jul", 3200, 41900), ("Aug", 4650, 52480), ("Sep", 2450, 33950), ("Oct", 4100, 54300), ("Nov", 2980, 39450), ("Dec", 2210, 35400)]
hi = max(rows, key=lambda r: r[1]); lo = min(rows, key=lambda r: r[1])
v = (hi[2] - lo[2]) / (hi[1] - lo[1])
chi = max(rows, key=lambda r: r[2]); clo = min(rows, key=lambda r: r[2])
t_cost = (chi[2] - clo[2]) / (chi[1] - clo[1])
t_mix = (chi[2] - lo[2]) / (hi[1] - lo[1])
t_avg = hi[2] / hi[1]
assert (hi[0], lo[0], chi[0], clo[0]) == ("Aug", "Dec", "Oct", "Sep")
q("b2.1-07", T, S, 2, "calc", 2,
  "Riverbend Plastics recorded these maintenance costs:" + table(["Month", "Machine hours", "Maintenance cost"], [(m, num(h), money(c)) for m, h, c in rows]) +
  "Using the high–low method, what is the variable maintenance cost per machine hour?",
  money(v, 2),
  [(money(t_cost, 2), "hl-cost-points", f"Used the highest-cost (Oct) and lowest-cost (Sep) months. Points are chosen by activity: Aug ({num(hi[1])} h) and Dec ({num(lo[1])} h)."),
   (money(t_mix, 2), "hl-mixed-rows", "Paired the highest activity (Aug hours) with the highest cost (Oct cost). Each point must use its own row."),
   (money(t_avg, 2), "hl-avg-cost", "Divided Aug's total cost by its hours. That's average cost, which still includes fixed cost.")],
  [f"High activity: Aug {num(hi[1])} h, {money(hi[2])}. Low activity: Dec {num(lo[1])} h, {money(lo[2])}.",
   f"Change in cost = {money(hi[2])} − {money(lo[2])} = {money(hi[2]-lo[2])}; change in hours = {num(hi[1]-lo[1])}.",
   f"Variable cost per MH = {money(hi[2]-lo[2])} ÷ {num(hi[1]-lo[1])} = <b>{money(v,2)}</b>."])

# Q8 high-low forecast (3 steps)
rows8 = [("Q1", 4200, 63720), ("Q2", 6900, 88690), ("Q3", 3850, 64900), ("Q4", 6100, 91400)]
hi = max(rows8, key=lambda r: r[1]); lo = min(rows8, key=lambda r: r[1])
v = (hi[2] - lo[2]) / (hi[1] - lo[1]); F = hi[2] - v * hi[1]; X = 5600; ans = F + v * X
chi = max(rows8, key=lambda r: r[2]); clo = min(rows8, key=lambda r: r[2])
vc = (chi[2] - clo[2]) / (chi[1] - clo[1]); Fc = chi[2] - vc * chi[1]
t_cost = Fc + vc * X
F_bad = lo[2] - v * hi[1]   # low-point cost with high-point activity
t_fixed = F_bad + v * X
t_avg = hi[2] / hi[1] * X
assert hi[0] == "Q2" and lo[0] == "Q3" and chi[0] == "Q4" and clo[0] == "Q1"
q("b2.1-08", T, S, 3, "calc", 3,
  "Cove Laundry's quarterly utility costs and loads washed were:" + table(["Quarter", "Loads", "Utility cost"], [(m, num(h), money(c)) for m, h, c in rows8]) +
  f"Using the high–low method, what utility cost should it budget for a quarter of {num(X)} loads?",
  money(ans),
  [(money(t_cost), "hl-cost-points", "Selected Q4 (highest cost) and Q1 (lowest cost). Use the highest and lowest LOADS: Q2 and Q3."),
   (money(t_fixed), "hl-fixed-wrong", f"Backed out fixed cost from Q3's cost but Q2's activity. Fixed cost must use one point's own cost and activity: {money(hi[2])} − {money(v,2)} × {num(hi[1])}."),
   (money(t_avg), "hl-avg-cost", "Scaled Q2's average cost per load. That treats fixed cost as if it rose with volume.")],
  [f"High: Q2 {num(hi[1])} loads, {money(hi[2])}. Low: Q3 {num(lo[1])} loads, {money(lo[2])}.",
   f"v = ({money(hi[2])} − {money(lo[2])}) ÷ ({num(hi[1])} − {num(lo[1])}) = {money(hi[2]-lo[2])} ÷ {num(hi[1]-lo[1])} = {money(v,2)} per load.",
   f"F = {money(hi[2])} − {money(v,2)} × {num(hi[1])} = {money(F)} (check with Q3: {money(lo[2])} − {money(v,2)} × {num(lo[1])} = {money(lo[2]-v*lo[1])}).",
   f"Budget = {money(F)} + {money(v,2)} × {num(X)} = <b>{money(ans)}</b>."])

# Q9 unit costs at two volumes -> total at a third (3 steps)
u1, c1, u2, c2, X = 8000, 46.50, 12000, 41.00, 10500
T1, T2 = u1 * c1, u2 * c2; v = (T2 - T1) / (u2 - u1); F = T1 - v * u1; ans = F + v * X
interp = c1 + (X - u1) / (u2 - u1) * (c2 - c1)
q("b2.1-09", T, S, 3, "calc", 3,
  f"Total manufacturing cost per unit is {money(c1,2)} at {num(u1)} units and {money(c2,2)} at {num(u2)} units. Both levels are in the relevant range. What is total manufacturing cost at {num(X)} units?",
  money(ans),
  [(money(interp * X), "cb-avg-vs-marginal", "Interpolated the unit cost and multiplied by volume. Unit cost isn't linear in volume because fixed cost per unit falls along a curve; rebuild total cost first."),
   (money(c2 * X), "cb-unit-cost-constant", f"Treated the {money(c2,2)} unit cost at {num(u2)} units as constant. It includes fixed cost per unit, which rises at lower volume."),
   (money(c1 * X), "cb-unit-cost-constant", f"Treated the {money(c1,2)} unit cost at {num(u1)} units as constant. It includes fixed cost per unit, which falls at higher volume.")],
  [f"Total cost: {num(u1)} × {money(c1,2)} = {money(T1)}; {num(u2)} × {money(c2,2)} = {money(T2)}.",
   f"Variable cost per unit = ({money(T2)} − {money(T1)}) ÷ {num(u2-u1)} = {money(v,2)}.",
   f"Fixed cost = {money(T1)} − {money(v,2)} × {num(u1)} = {money(F)}.",
   f"At {num(X)} units: {money(F)} + {money(v,2)} × {num(X)} = <b>{money(ans)}</b>."])

# Q10 step fixed supervision (3 steps)
cap, sal, vr, u0, u1 = 4000, 78000, 12.40, 11000, 13500
n0, n1 = -(-u0 // cap), -(-u1 // cap)
ans = (u1 - u0) * vr + (n1 - n0) * sal
t_ign = (u1 - u0) * vr
t_unit = (u1 - u0) * vr + n0 * sal / u0 * (u1 - u0)
t_round = (u1 - u0) * vr + (n1 - u0 // cap) * sal
q("b2.1-10", T, S, 3, "calc", 3,
  f"Glenrock Joinery needs one production supervisor for every {num(cap)} units of annual output (or part thereof), each paid {money(sal)} a year. Variable cost is {money(vr,2)} per unit and other fixed costs are $210,000. Planned output rises from {num(u0)} to {num(u1)} units. By how much will total costs increase?",
  money(ans),
  [(money(t_ign), "cb-step-ignored", f"Only counted variable cost. At {num(u1)} units a {n1}th supervisor is needed."),
   (money(t_unit), "cb-unitised-fixed", f"Spread the {n0} supervisors' cost over {num(u0)} units and charged that rate on the extra units. Supervision is a step cost: it rises by whole salaries."),
   (money(t_round), "cb-step-rounding", f"Rounded {num(u0)} ÷ {num(cap)} down to {u0//cap} supervisors. Any part of {num(cap)} units needs a whole supervisor, so {n0} are already employed.")],
  [f"Supervisors needed: {num(u0)} ÷ {num(cap)} = {u0/cap:.2f} → {n0}; {num(u1)} ÷ {num(cap)} = {u1/cap:.3f} → {n1}. One extra supervisor: {money(sal)}.",
   f"Extra variable cost = {num(u1-u0)} × {money(vr,2)} = {money((u1-u0)*vr)}.",
   f"The other fixed costs ($210,000) don't change.",
   f"Increase = {money((u1-u0)*vr)} + {money(sal)} = <b>{money(ans)}</b>."])

# Q11 product cost per unit from a list (2 steps)
items = [("Direct materials", 184000, "P", "V"), ("Direct labour (paid per unit)", 96000, "P", "V"), ("Factory rent", 42000, "P", "F"),
         ("Factory supervisor salaries", 58000, "P", "F"), ("Sales staff salaries", 71000, "S", "F"), ("Delivery van depreciation", 9500, "S", "F"),
         ("Factory power (metered per machine hour)", 15600, "P", "V"), ("Head office rent", 28000, "S", "F"), ("Quality inspectors' salaries (factory)", 12400, "P", "F")]
units = 16000
prod = sum(a for _, a, f, _b in items if f == "P"); ans = prod / units
t_del = (prod + 9500) / units
t_prime = (184000 + 96000) / units
t_var = sum(a for _, a, f, b in items if f == "P" and b == "V") / units
q("b2.1-11", T, S, 2, "calc", 2,
  f"Kestrel Fittings produced {num(units)} units last month. Costs incurred:" + table(["Cost", "Amount"], [(n, money(a)) for n, a, _, _b in items]) +
  "What is the product (inventoriable) cost per unit?",
  money(ans, 2),
  [(money(t_del, 2), "cb-product-period", "Included delivery van depreciation. Delivery is a selling (distribution) cost, so it's a period cost."),
   (money(t_prime, 2), "cb-prime-only", "Used prime cost (DM + DL). Manufacturing overhead (factory rent, supervision, power, inspection) is also a product cost."),
   (money(t_var, 2), "cb-variable-only", "Counted only variable manufacturing costs. Under absorption costing, fixed manufacturing costs are product costs too.")],
  [f"Product costs: DM $184,000 + DL $96,000 + factory rent $42,000 + supervision $58,000 + power $15,600 + inspection $12,400 = {money(prod)}.",
   "Excluded as period costs: sales salaries, delivery depreciation, head office rent.",
   f"Per unit: {money(prod)} ÷ {num(units)} = <b>{money(ans,2)}</b>."])

# Q12 contract with threshold (2 steps)
base, rate, thr, hrs = 4500, 0.85, 3000, 4600
ans = base + max(0, hrs - thr) * rate
lastH, lastC = 3800, base + (3800 - thr) * rate
q("b2.1-12", T, S, 3, "calc", 2,
  f"A machine lease costs {money(base)} a month plus {money(rate,2)} for every machine hour above {num(thr)} hours in the month. Last month the plant ran {num(lastH)} hours and paid {money(lastC)}. What will the lease cost in a month of {num(hrs)} hours?",
  money(ans),
  [(money(base + hrs * rate), "cb-threshold-ignored", f"Charged {money(rate,2)} on all {num(hrs)} hours. Only hours above {num(thr)} attract the usage charge."),
   (money((hrs - thr) * rate), "cb-mixed-as-variable", f"Left out the fixed {money(base)} monthly charge."),
   (money(lastC / lastH * hrs), "cb-avg-vs-marginal", "Scaled last month's average cost per hour. Average cost includes the fixed charge and the free first 3,000 hours.")],
  [f"Hours above the threshold: {num(hrs)} − {num(thr)} = {num(hrs-thr)}.",
   f"Usage charge = {num(hrs-thr)} × {money(rate,2)} = {money((hrs-thr)*rate)}.",
   f"Total = {money(base)} + {money((hrs-thr)*rate)} = <b>{money(ans)}</b>."])

# Q13 high-low with a step (2 steps)
lo_u, lo_c, hi_u, step, vtrue, Ftrue = 4000, 0, 9000, 24000, 24.20, 69200
lo_c = Ftrue + vtrue * lo_u; hi_c = Ftrue + vtrue * hi_u + step
ans = (hi_c - step - lo_c) / (hi_u - lo_u)
q("b2.1-13", T, S, 3, "calc", 2,
  f"Above 6,000 units a month, Pinecrest Foods must hire a second quality inspector at {money(step)} a month. Total production cost was {money(lo_c)} at {num(lo_u)} units and {money(hi_c)} at {num(hi_u)} units (that month included the second inspector). What is the variable cost per unit?",
  money(ans, 2),
  [(money((hi_c - lo_c) / (hi_u - lo_u), 2), "hl-step-unadjusted", "Didn't remove the second inspector's salary from the high point, so the step cost was treated as variable."),
   (money(hi_c / hi_u, 2), "hl-avg-cost", "Divided total cost by units at the high point. That's average cost, including fixed cost."),
   (money((hi_c + step - lo_c) / (hi_u - lo_u), 2), "hl-step-sign", "Added the step cost to the high point instead of removing it.")],
  [f"Put both points on the same fixed-cost basis: remove the extra inspector from the high point: {money(hi_c)} − {money(step)} = {money(hi_c-step)}.",
   f"v = ({money(hi_c-step)} − {money(lo_c)}) ÷ ({num(hi_u)} − {num(lo_u)}) = {money(hi_c-step-lo_c)} ÷ {num(hi_u-lo_u)} = <b>{money(ans,2)}</b>."])

# Q14 fixed cost per unit at lower volume (1-2 steps)
FO, bu, au = 648000, 24000, 21600
ans = FO / au
q("b2.1-14", T, S, 1, "calc", 2,
  f"Fixed manufacturing overhead is budgeted at {money(FO)} for {num(bu)} units ({money(FO/bu,2)} per unit). Actual production is {num(au)} units, within the relevant range, and fixed overhead is as budgeted. What is fixed overhead per unit actually produced?",
  money(ans, 2),
  [(money(FO / bu, 2), "cb-unit-cost-constant", "Kept the budgeted rate per unit. Total fixed cost is constant, so the per-unit amount rises when fewer units are made."),
   (money(FO / bu * au / bu, 2), "cb-fixed-direction", "Reduced the per-unit figure in line with volume. Fewer units means a HIGHER fixed cost per unit."),
   (money(FO / bu * 1.10, 2), "cb-pct-shortcut", f"Added 10% because volume fell 10%. The correct factor is {num(bu)} ÷ {num(au)} = 1.111.")],
  [f"Total fixed overhead stays at {money(FO)} within the relevant range.",
   f"Per unit = {money(FO)} ÷ {num(au)} = <b>{money(ans,2)}</b>."])

# Q15 high-low with abnormal month, forecast and average cost (4 steps)
rows15 = [("Mar", 3900, 47870), ("Apr", 5650, 61340), ("May", 6400, 76500), ("Jun", 4800, 54900), ("Jul", 3100, 40300), ("Aug", 5900, 62700)]
note = "May included a one-off $9,800 vehicle recall repair."
good = [r for r in rows15 if r[0] != "May"]
hi = max(good, key=lambda r: r[1]); lo = min(good, key=lambda r: r[1])
v = (hi[2] - lo[2]) / (hi[1] - lo[1]); F = lo[2] - v * lo[1]; X = 5200; tot = F + v * X; ans = tot / X
hiA = max(rows15, key=lambda r: r[1]); vA = (hiA[2] - lo[2]) / (hiA[1] - lo[1]); FA = lo[2] - vA * lo[1]; t_ab = (FA + vA * X) / X
chi = max(good, key=lambda r: r[2]); clo = min(good, key=lambda r: r[2])
assert (hi[0], lo[0], hiA[0]) == ("Aug", "Jul", "May") and (chi[0], clo[0]) == ("Aug", "Jul")
t_mix = None
# mixed rows: Aug activity with Apr cost (2nd highest) — a realistic slip when rows are close
vM = (61340 - lo[2]) / (hi[1] - lo[1]); FM = lo[2] - vM * lo[1]; t_mix = (FM + vM * X) / X
t_var = v
q("b2.1-15", T, S, 3, "calc", 4,
  "Swift Couriers' monthly vehicle costs and deliveries:" + table(["Month", "Deliveries", "Vehicle cost"], [(m, num(h), money(c)) for m, h, c in rows15]) +
  f"{note} Using the high–low method on representative months, what is the expected average vehicle cost per delivery in a month of {num(X)} deliveries?",
  money(ans, 2),
  [(money(t_ab, 2), "hl-abnormal-point", "Used May as the high point. Its recall repair is abnormal, so exclude it and use Aug."),
   (money(t_mix, 2), "hl-mixed-rows", "Used Aug's deliveries with Apr's cost. Each point must pair activity and cost from the same month."),
   (money(t_var, 2), "cb-avg-vs-marginal", "Gave the variable cost per delivery. Average cost per delivery also includes fixed cost.")],
  [f"Exclude May (abnormal). High: Aug {num(hi[1])}, {money(hi[2])}. Low: Jul {num(lo[1])}, {money(lo[2])}.",
   f"v = ({money(hi[2])} − {money(lo[2])}) ÷ ({num(hi[1])} − {num(lo[1])}) = {money(v,2)} per delivery.",
   f"F = {money(lo[2])} − {money(v,2)} × {num(lo[1])} = {money(F)}.",
   f"Total at {num(X)}: {money(F)} + {money(v,2)} × {num(X)} = {money(tot)}.",
   f"Average = {money(tot)} ÷ {num(X)} = <b>{money(ans,2)}</b>."])
