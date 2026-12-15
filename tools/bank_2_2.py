"""CAF304 2.2 Variable and absorption costing — 15 exam-style questions.
Note: the readings' opening-inventory example prints gross profit as $25,750 (correct: $24,750) and its
reconciliation Note 1 has the methods reversed. Nothing here reuses that example."""
from bank_lib import q, money, num, table

T, S = 2, "2.2"

# ---------------- concept (6) ----------------
q("b2.2-01", T, S, 1, "concept", 1,
  "Under variable costing, which of these is included in the cost of finished goods inventory?",
  "Variable manufacturing overhead",
  [("Fixed manufacturing overhead", "av-fmoh-period", "Under variable costing, fixed manufacturing overhead is a period cost, expensed in full when incurred."),
   ("Variable selling costs", "av-varsell-inventoried", "Selling costs are never inventoried under either method, even when they're variable."),
   ("Fixed administration costs", "cb-product-period", "Administration is a period cost under both methods.")],
  ["Variable costing inventories direct materials, direct labour and variable manufacturing overhead only.",
   "Fixed manufacturing overhead and all selling and administration costs are expensed in the period."])

q("b2.2-02", T, S, 2, "concept", 1,
  "A company produces 10,000 units and sells 10,600, drawing down opening inventory. The fixed overhead rate per unit hasn't changed. Compared with variable costing, absorption costing profit will be:",
  "Lower, because fixed overhead carried in opening inventory is released into cost of goods sold",
  [("Higher, because absorption costing spreads fixed overhead over more units", "av-wrong-direction", "When inventory falls, absorption costing expenses this period's FMOH plus FMOH deferred from last period, so profit is lower."),
   ("The same, because fixed overhead incurred this period is identical under both methods", "av-ignore-opening", "The FMOH incurred is the same, but absorption also expenses the FMOH that was sitting in opening inventory."),
   ("Lower by the full manufacturing cost of the 600 units drawn from inventory", "av-recon-includes-variable", "Variable manufacturing costs are inventoried under both methods, so only the FMOH in those 600 units creates a difference.")],
  ["Inventory falls by 600 units.",
   "Under absorption costing, the FMOH deferred in those 600 units last period is now expensed in COGS.",
   "Absorption profit = variable profit − 600 × FMOH rate, so it's lower."])

q("b2.2-03", T, S, 2, "concept", 1,
  "In an absorption costing income statement, where do variable selling costs appear?",
  "Below gross profit, with the other selling and administrative expenses",
  [("Within cost of goods sold, above gross profit", "av-varsell-in-cogs", "COGS holds manufacturing costs of units sold only. Selling costs sit below gross profit."),
   ("Deducted from sales to arrive at contribution margin", "av-gp-cm-mix", "Contribution margin belongs to the variable costing format, not the absorption (functional) format."),
   ("In closing inventory, until the related units are sold", "av-varsell-inventoried", "Selling costs are period costs. They're never deferred in inventory.")],
  ["Absorption format: Sales − COGS (full manufacturing cost of units sold) = gross profit.",
   "Then deduct selling and administrative expenses, variable and fixed, to reach operating profit."])

q("b2.2-04", T, S, 3, "concept", 1,
  "A plant manager's bonus is based on absorption costing profit. Demand next quarter looks weak. Which action would raise reported profit without improving the business?",
  "Producing well above expected sales and building finished goods inventory",
  [("Cutting production below sales to run down inventory", "av-wrong-direction", "Running down inventory releases deferred FMOH into COGS, which LOWERS absorption profit."),
   ("Delaying variable selling costs into inventory until units are sold", "av-varsell-inventoried", "Selling costs can't be inventoried under either method."),
   ("Switching internal reports to variable costing", "av-concept", "Variable costing removes the incentive: profit then follows sales, not production.")],
  ["Under absorption costing, units produced but not sold carry FMOH into closing inventory.",
   "Overproducing defers this period's fixed overhead and raises profit even though nothing about sales or cost control has improved.",
   "This is a known weakness of absorption costing for performance evaluation."])

q("b2.2-05", T, S, 2, "concept", 1,
  "A product line is launched and later discontinued. Over its whole life every unit produced is sold and costs per unit are stable. Total lifetime operating profit under the two methods is:",
  "The same",
  [("Higher under absorption costing, because fixed overhead is deferred in inventory", "av-timing", "Deferral only shifts FMOH between periods. Once all inventory is sold, every dollar of FMOH has been expensed under both methods."),
   ("Higher under variable costing, because fixed overhead is expensed as incurred", "av-timing", "Expensing earlier changes the timing, not the lifetime total."),
   ("Different by the total fixed manufacturing overhead incurred over the life", "av-total-fmoh", "Both methods eventually expense all of the FMOH, so there's no lifetime difference.")],
  ["The methods differ only in WHEN fixed manufacturing overhead is expensed.",
   "When production equals sales over the whole life (no closing inventory), cumulative profit is identical."])

q("b2.2-06", T, S, 3, "concept", 1,
  "Opening finished goods carry fixed overhead at $6.00 per unit (last year's rate). This year's rate is $7.50. The company uses FIFO and closing inventory comes from this year's production. To reconcile variable and absorption profit, which rates should be used?",
  "$6.00 for opening inventory and $7.50 for closing inventory",
  [("$7.50 for both opening and closing inventory", "av-current-rate-opening", "Opening inventory was costed last year at $6.00. That's the FMOH actually released into COGS this year."),
   ("$6.00 for both opening and closing inventory", "av-prior-rate-closing", "Closing units were made this year, so they carry this year's $7.50 rate."),
   ("An average of $6.75 for both opening and closing inventory", "av-current-rate-opening", "Each layer keeps the rate it was costed at. Under FIFO, don't average the layers.")],
  ["Difference = FMOH in closing inventory − FMOH in opening inventory.",
   "Each layer keeps the rate at which it was costed: opening at $6.00 (last year), closing at $7.50 (this year)."])

# ---------------- calculation (9) ----------------
# Q7 closing inventory under absorption (2-3 steps)
P, DM, DL, VO, VS, FOH, FSA, CL = 15000, 14.20, 9.60, 3.40, 2.10, 247500, 118000, 2400
var = DM + DL + VO; rate = FOH / P; ans = (var + rate) * CL
q("b2.2-07", T, S, 2, "calc", 3,
  f"Lumen Lamps produced {num(P)} units and sold {num(P-CL)}; there was no opening inventory. Per unit: direct materials {money(DM,2)}, direct labour {money(DL,2)}, variable manufacturing overhead {money(VO,2)}, variable selling {money(VS,2)}. Fixed manufacturing overhead was {money(FOH)} and fixed selling and administration {money(FSA)}. What is closing inventory under absorption costing?",
  money(ans),
  [(money((var + rate + VS) * CL), "av-varsell-inventoried", "Included variable selling cost in the unit cost. Selling costs are period costs."),
   (money(var * CL), "av-fmoh-period", "That's closing inventory under variable costing. Absorption costing also inventories FMOH."),
   (money((var + FOH / (P - CL)) * CL), "av-fmoh-rate-denominator", f"Spread FMOH over the {num(P-CL)} units sold. The rate is FMOH ÷ units PRODUCED ({num(P)}).")],
  [f"Variable manufacturing cost = {money(DM,2)} + {money(DL,2)} + {money(VO,2)} = {money(var,2)}.",
   f"FMOH per unit = {money(FOH)} ÷ {num(P)} = {money(rate,2)}. Absorption cost = {money(var+rate,2)}.",
   f"Closing inventory = {num(CL)} × {money(var+rate,2)} = <b>{money(ans)}</b>."])

# Q8 reconciliation with opening and closing (3 steps)
rate, OP, PR, SO, VP, VMC = 11, 1800, 22000, 23100, 186400, 31
CL = OP + PR - SO; ans = VP + (CL - OP) * rate
q("b2.2-08", T, S, 3, "calc", 3,
  f"Fixed manufacturing overhead is applied at {money(rate)} per unit, the same as last year; variable manufacturing cost is {money(VMC)} per unit. Opening finished goods: {num(OP)} units. Production: {num(PR)} units. Sales: {num(SO)} units. Variable costing operating profit is {money(VP)}. What is absorption costing operating profit?",
  money(ans),
  [(money(VP - (CL - OP) * rate), "av-wrong-direction", "Inventory FELL, so FMOH was released from inventory and absorption profit is LOWER, not higher."),
   (money(VP + CL * rate), "av-ignore-opening", "Added FMOH in closing inventory but didn't deduct the FMOH released from opening inventory."),
   (money(VP + (CL - OP) * (rate + VMC)), "av-recon-includes-variable", "Moved the full manufacturing cost per unit. Variable costs are inventoried under both methods; only FMOH differs.")],
  [f"Closing inventory = {num(OP)} + {num(PR)} − {num(SO)} = {num(CL)} units.",
   f"FMOH in closing {num(CL)} × {money(rate)} = {money(CL*rate)}; in opening {num(OP)} × {money(rate)} = {money(OP*rate)}.",
   f"Absorption = {money(VP)} + {money(CL*rate)} − {money(OP*rate)} = <b>{money(ans)}</b>."])

# Q9 FIFO rate change (4 steps)
OP, oldr, budF, PR, SO, VP = 2000, 9, 336000, 28000, 27000, 240000
newr = budF / PR; CL = OP + PR - SO; ans = VP + CL * newr - OP * oldr
q("b2.2-09", T, S, 3, "calc", 4,
  f"Opening finished goods of {num(OP)} units carry fixed overhead of {money(oldr)} per unit from last year. This year fixed manufacturing overhead was {money(budF)} for {num(PR)} units produced, and {num(SO)} units were sold. The company uses FIFO. Variable costing operating profit is {money(VP)}. What is absorption costing operating profit?",
  money(ans),
  [(money(VP + CL * newr - OP * newr), "av-current-rate-opening", f"Valued opening inventory at this year's {money(newr)}. Those units carry last year's {money(oldr)}."),
   (money(VP + CL * newr), "av-ignore-opening", "Didn't deduct the FMOH released from opening inventory."),
   (money(VP - CL * newr + OP * oldr), "av-wrong-direction", "Reversed the adjustments: FMOH deferred in closing inventory is ADDED to variable profit.")],
  [f"This year's FMOH rate = {money(budF)} ÷ {num(PR)} = {money(newr)}.",
   f"Closing inventory = {num(OP)} + {num(PR)} − {num(SO)} = {num(CL)} units, all from this year's production (FIFO).",
   f"FMOH in closing = {num(CL)} × {money(newr)} = {money(CL*newr)}; FMOH in opening = {num(OP)} × {money(oldr)} = {money(OP*oldr)}.",
   f"Absorption = {money(VP)} + {money(CL*newr)} − {money(OP*oldr)} = <b>{money(ans)}</b>."])

# Q10 gross profit format (3 steps)
SU, price, PR, var, FOH, vs, FSA = 18000, 64, 20000, 26.50, 300000, 3, 95000
rate = FOH / PR; ans = SU * (price - var - rate)
q("b2.2-10", T, S, 3, "calc", 3,
  f"Orbit Bikes made {num(PR)} units and sold {num(SU)} at {money(price)}; there was no opening inventory. Variable manufacturing cost is {money(var,2)} per unit, fixed manufacturing overhead {money(FOH)}, variable selling cost {money(vs)} per unit sold and fixed selling and administration {money(FSA)}. What is gross profit under absorption costing?",
  money(ans),
  [(money(SU * (price - var - vs)), "av-gp-cm-mix", "That's contribution margin (variable costing format). Gross profit deducts full manufacturing cost of units sold."),
   (money(SU * (price - var - rate - vs)), "av-varsell-in-cogs", "Deducted variable selling costs above gross profit. They belong below it."),
   (money(SU * (price - var) - FOH), "av-fmoh-period", f"Expensed all {money(FOH)} of FMOH. Absorption costing expenses only the FMOH in units sold; {num(PR-SU)} units' worth is deferred.")],
  [f"FMOH rate = {money(FOH)} ÷ {num(PR)} = {money(rate,2)}; absorption cost = {money(var,2)} + {money(rate,2)} = {money(var+rate,2)}.",
   f"COGS = {num(SU)} × {money(var+rate,2)} = {money(SU*(var+rate))}.",
   f"Gross profit = {num(SU)} × {money(price)} − {money(SU*(var+rate))} = <b>{money(ans)}</b>. Selling and admin costs come after this line."])

# Q11 variable costing profit (2 steps)
SU, price, PR, vm, vs, FOH, FSA = 9400, 85, 10000, 38, 4.50, 180000, 66000
cm = SU * (price - vm - vs); ans = cm - FOH - FSA
q("b2.2-11", T, S, 2, "calc", 2,
  f"Tern Audio produced {num(PR)} units and sold {num(SU)} at {money(price)}; no opening inventory. Variable manufacturing cost {money(vm)} per unit; variable selling {money(vs,2)} per unit sold; fixed manufacturing overhead {money(FOH)}; fixed selling and administration {money(FSA)}. What is operating profit under variable costing?",
  money(ans),
  [(money(ans + (PR - SU) * FOH / PR), "av-wrong-method", f"That's absorption profit: it defers {num(PR-SU)} × {money(FOH/PR)} of FMOH in closing inventory. Variable costing expenses all FMOH."),
   (money(ans - (PR - SU) * vs), "av-varsell-produced", f"Charged variable selling cost on {num(PR)} units produced. It's incurred on the {num(SU)} units sold."),
   (money(ans + SU * vs), "av-gp-cm-mix", "Left variable selling costs out of contribution margin. All variable costs, manufacturing and non-manufacturing, come off before CM.")],
  [f"Contribution margin = {num(SU)} × ({money(price)} − {money(vm)} − {money(vs,2)}) = {num(SU)} × {money(price-vm-vs,2)} = {money(cm)}.",
   f"Operating profit = {money(cm)} − {money(FOH)} − {money(FSA)} = <b>{money(ans)}</b>."])

# Q12 closing units from profit difference (2 steps)
diff, rate, OP, vmc = 27600, 12, 900, 18
ans = OP + diff / rate
q("b2.2-12", T, S, 3, "calc", 2,
  f"Absorption costing profit exceeds variable costing profit by {money(diff)}. Fixed overhead is {money(rate)} per unit (unchanged from last year) and variable manufacturing cost is {money(vmc)} per unit. Opening finished goods were {num(OP)} units. How many units are in closing finished goods?",
  num(ans),
  [(num(diff / rate), "av-closing-vs-change", f"{money(diff)} ÷ {money(rate)} is the INCREASE in inventory, not the closing balance. Add opening inventory."),
   (num(diff / rate - OP), "av-wrong-direction", "Absorption profit is higher, so inventory ROSE. Add the increase to opening inventory."),
   (num(OP + diff / (rate + vmc)), "av-recon-includes-variable", "Divided by full manufacturing cost. Only FMOH ($12) creates the profit difference.")],
  [f"Profit difference = change in inventory × FMOH rate, so the change = {money(diff)} ÷ {money(rate)} = {num(diff/rate)} units.",
   f"Absorption profit is higher → inventory increased. Closing = {num(OP)} + {num(diff/rate)} = <b>{num(ans)}</b> units."])

# Q13 absorption profit with production volume adjustment (4 steps)
norm, FOH, PR, SU, price, vm, vs, FSA = 25000, 450000, 22000, 21000, 70, 29, 2.50, 80000
rate = FOH / norm; under = FOH - PR * rate
gp = SU * price - SU * (vm + rate) - under; ans = gp - SU * vs - FSA
t_noadj = ans + under; t_sign = ans + 2 * under
t_var = SU * (price - vm - vs) - FOH - FSA
q("b2.2-13", T, S, 3, "calc", 4,
  f"Delta Kayaks sets its fixed overhead rate on normal capacity of {num(norm)} units; budgeted and actual fixed manufacturing overhead were both {money(FOH)}. This year it produced {num(PR)} and sold {num(SU)} units at {money(price)}; no opening inventory. Variable manufacturing cost {money(vm)}, variable selling {money(vs,2)} per unit sold, fixed selling and administration {money(FSA)}. Any under- or overapplied overhead is closed to cost of goods sold. What is absorption costing operating profit?",
  money(ans),
  [(money(t_noadj), "av-volume-variance", f"Didn't adjust COGS for the {money(under)} underapplied FMOH (production below normal capacity)."),
   (money(t_sign), "jc-underover-direction", "Deducted the underapplied overhead from COGS. Underapplied overhead is ADDED to COGS."),
   (money(t_var), "av-wrong-method", "That's variable costing profit. Absorption also defers FMOH in the 1,000 units of closing inventory.")],
  [f"FMOH rate = {money(FOH)} ÷ {num(norm)} = {money(rate)}. Applied = {num(PR)} × {money(rate)} = {money(PR*rate)}; underapplied = {money(FOH)} − {money(PR*rate)} = {money(under)}.",
   f"COGS at standard = {num(SU)} × ({money(vm)} + {money(rate)}) = {money(SU*(vm+rate))}; add underapplied → {money(SU*(vm+rate)+under)}.",
   f"Gross profit = {money(SU*price)} − {money(SU*(vm+rate)+under)} = {money(gp)}.",
   f"Operating profit = {money(gp)} − {money(SU*vs)} − {money(FSA)} = <b>{money(ans)}</b>. (Check: variable profit {money(t_var)} + {num(PR-SU)} × {money(rate)} = {money(t_var+(PR-SU)*rate)}.)"])

# Q14 difference in closing inventory value (2 steps)
CL, FOH, PR, vs = 1750, 264000, 16500, 1.80
rate = FOH / PR; ans = CL * rate
q("b2.2-14", T, S, 2, "calc", 2,
  f"Fixed manufacturing overhead of {money(FOH)} was incurred to produce {num(PR)} units. {num(PR-CL)} units were sold and there was no opening inventory. Variable selling cost is {money(vs,2)} per unit. By how much does closing inventory under absorption costing exceed closing inventory under variable costing?",
  money(ans),
  [(money(CL * FOH / (PR - CL)), "av-fmoh-rate-denominator", f"Spread FMOH over the {num(PR-CL)} units sold. Use units produced ({num(PR)})."),
   (money(FOH), "av-total-fmoh", "That's all FMOH incurred. Only the FMOH attached to the unsold units sits in inventory."),
   (money(CL * (rate + vs)), "av-varsell-inventoried", "Added variable selling cost. Selling costs are never in inventory under either method.")],
  [f"FMOH per unit = {money(FOH)} ÷ {num(PR)} = {money(rate)}.",
   f"Closing inventory {num(CL)} units × {money(rate)} = <b>{money(ans)}</b>. That's the FMOH deferred under absorption costing."])

# Q15 two-year FIFO with rate change (3 steps)
FOH, P1, S1, P2, S2 = 240000, 12000, 10000, 10000, 12000
r1, r2 = FOH / P1, FOH / P2; ans_v = (S2 - P2) * r1
q("b2.2-15", T, S, 3, "calc", 3,
  f"Fixed manufacturing overhead is {money(FOH)} in each of Years 1 and 2, applied over actual production. Year 1: produced {num(P1)}, sold {num(S1)}. Year 2: produced {num(P2)}, sold {num(S2)}. No opening inventory in Year 1; FIFO. How does Year 2 absorption costing profit compare with variable costing profit?",
  f"{money(ans_v)} lower",
  [(f"{money((S2 - P2) * r2)} lower", "av-current-rate-opening", f"Valued the {num(S2-P2)} units from Year 1 at Year 2's {money(r2)} rate. They were costed at {money(r1)}."),
   (f"{money(ans_v)} higher", "av-wrong-direction", "Inventory fell in Year 2, so FMOH deferred in Year 1 is released and absorption profit is LOWER."),
   ("The same, because fixed overhead is $240,000 in both years", "av-ignore-opening", "FMOH incurred is the same, but absorption also expenses the Year 1 FMOH carried in opening inventory.")],
  [f"Year 1 rate = {money(FOH)} ÷ {num(P1)} = {money(r1)}; closing Year 1 = {num(P1-S1)} units carrying {money((P1-S1)*r1)}.",
   f"Year 2: production {num(P2)}, sales {num(S2)}, so all {num(P1-S1)} opening units are sold and closing inventory is nil.",
   f"Absorption profit = variable profit − FMOH released from opening inventory ({num(P1-S1)} × {money(r1)}) → <b>{money(ans_v)} lower</b>."])
