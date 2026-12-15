"""CAF304 2.3 Job costing and process costing (weighted average only; FIFO process costing is out of scope)."""
from bank_lib import q, money, num, table

T, S = 2, "2.3"

# ---------------- concept (6) ----------------
q("b2.3-01", T, S, 2, "concept", 1,
  "Under weighted-average process costing, how is the cost of NORMAL spoilage treated?",
  "Added to the cost of good units transferred out",
  [("Expensed in the period as a loss", "pc-normal-expensed", "That's the treatment for ABNORMAL spoilage. Normal spoilage is part of the cost of producing good units."),
   ("Excluded from equivalent units so its cost is spread over all output", "pc-ignore-spoilage-eu", "Spoiled units are counted in equivalent units and costed. Their cost is then attached to good units transferred out."),
   ("Carried as a separate inventory asset until scrapped", "pc-spoil-asset", "Spoiled units have no future benefit, so they aren't an asset.")],
  ["Normal spoilage is expected under efficient operations, so it's a cost of the good output.",
   "Cost it like any other output (EUs × cost per EU), then add it to the cost transferred to finished goods.",
   "Abnormal spoilage is the one excluded from inventory and expensed."])

q("b2.3-02", T, S, 2, "concept", 1,
  "Materials are added at the start of a process. Conversion costs are incurred evenly. Units are inspected when 60% converted, and spoiled units are discarded at that point. For each spoiled unit, equivalent units are:",
  "100% for materials; 60% for conversion",
  [("100% for materials; 100% for conversion", "pc-spoil-full-conversion", "Spoiled units are discarded at inspection, so they only received 60% of conversion."),
   ("60% for materials; 60% for conversion", "pc-same-eu", "Materials go in at the start, so spoiled units have all their materials. Work out each cost element separately."),
   ("0% for materials; 0% for conversion", "pc-ignore-spoilage-eu", "Spoiled units consumed resources before they were discarded and must be costed.")],
  ["Materials: added at the start → every unit, including spoiled ones, is 100% complete.",
   "Conversion: spoiled units stop at the inspection point → 60%."])

q("b2.3-03", T, S, 3, "concept", 1,
  "Inspection occurs at 30% of conversion. Opening WIP is 70% converted; ending WIP is 20% converted. Normal spoilage is 5% of good units that pass inspection THIS period. Which base should be used?",
  "Units completed this period minus opening WIP units",
  [("All units completed this period", "pc-normal-base", "Opening WIP at 70% passed inspection LAST period, so those units aren't in this period's base."),
   ("Units completed this period plus ending WIP units", "pc-normal-base", "Ending WIP at 20% hasn't reached the 30% inspection point, so it hasn't passed inspection yet."),
   ("Units started this period", "pc-normal-base", "Units started include spoiled units and ending WIP that hasn't reached inspection. The base is GOOD units passing inspection.")],
  ["Ask which good units passed the inspection point this period.",
   "Opening WIP (70%) was already past 30% → passed last period → exclude.",
   "Ending WIP (20%) hasn't reached 30% → exclude. Base = completed − opening WIP."])

q("b2.3-04", T, S, 2, "concept", 1,
  "At year end, manufacturing overhead is underapplied and the amount is immaterial. What's the usual treatment?",
  "Close it to cost of goods sold, increasing COGS",
  [("Close it to cost of goods sold, reducing COGS", "jc-underover-direction", "Underapplied means too little overhead was charged to jobs, so COGS must go UP."),
   ("Prorate it across WIP, finished goods and COGS", "jc-proration", "Proration is used when the amount is MATERIAL. Immaterial amounts go straight to COGS."),
   ("Carry it forward to next year's predetermined rate", "jc-proration", "Under/overapplied overhead is cleared each period, not carried forward.")],
  ["Underapplied: actual overhead > applied, so job costs were understated.",
   "Immaterial → close to COGS (add the shortfall). Material → prorate across WIP, FG and COGS."])

q("b2.3-05", T, S, 2, "concept", 1,
  "In a job costing system, cost of goods manufactured (COGM) for a period is:",
  "The total cost of jobs completed during the period, including costs incurred on them in earlier periods",
  [("All manufacturing costs added during the period to any job", "jc-cogm-unfinished", "Costs added to jobs still in progress stay in closing WIP; they aren't part of COGM."),
   ("Costs added this period to the jobs completed this period", "jc-cogm-excl-opening-wip", "A completed job's opening WIP costs (incurred last period) are part of its full cost and of COGM."),
   ("The cost of jobs sold during the period", "jc-cogm-vs-cogs", "That's COGS. COGM is jobs completed, whether sold or not.")],
  ["COGM = opening WIP + manufacturing costs added − closing WIP.",
   "Equivalently: the full cost of every job completed during the period."])

q("b2.3-06", T, S, 3, "concept", 1,
  "Under normal costing, Job 88 was started last year and finished this year. How is overhead applied to Job 88 THIS year?",
  "This year's predetermined rate × the activity used on it this year",
  [("Last year's predetermined rate × all activity used on the job", "jc-prior-rate", "This year's activity is charged at this year's rate. Last year's overhead is already in opening WIP."),
   ("This year's predetermined rate × all activity used on the job, including last year's", "jc-applied-prior", "Last year's hours were charged last year. Re-applying them double counts."),
   ("Actual overhead for the year ÷ actual activity × activity used this year", "jc-actual-oh", "Normal costing applies a PREDETERMINED rate so job costs are available as work happens.")],
  ["Opening WIP already includes overhead applied last year.",
   "This year, apply this year's predetermined rate to the activity used this year only."])

# ---------------- calculation: job costing (4) ----------------
# Q7 COGM (4 steps)
rate = 42
J = {"J101": dict(op=38400, dm=12600, dl=9800, mh=260, st="completed and sold"),
     "J102": dict(op=0, dm=31500, dl=22400, mh=540, st="completed, still in finished goods at period end"),
     "J103": dict(op=0, dm=18200, dl=6300, mh=180, st="unfinished at period end")}
cost = {k: v["op"] + v["dm"] + v["dl"] + v["mh"] * rate for k, v in J.items()}
ans = cost["J101"] + cost["J102"]
q("b2.3-07", T, S, 3, "calc", 4,
  f"Cobalt Fabrication applies overhead at {money(rate)} per machine hour. Job J099 ($27,300) was in opening finished goods and is still unsold. This period:" +
  table(["Job", "Opening WIP", "Direct materials", "Direct labour", "Machine hours", "Status"],
        [(k, money(v["op"]) if v["op"] else "–", money(v["dm"]), money(v["dl"]), num(v["mh"]), v["st"]) for k, v in J.items()]) +
  "What is cost of goods manufactured for the period?",
  money(ans),
  [(money(ans + cost["J103"]), "jc-cogm-unfinished", "Included J103, which is unfinished. Its costs stay in closing WIP."),
   (money(ans - J["J101"]["op"]), "jc-cogm-excl-opening-wip", f"Left out J101's {money(J['J101']['op'])} of opening WIP. A completed job's full cost includes costs from earlier periods."),
   (money(ans + 27300), "jc-cogm-opening-fg", "Added J099 from opening finished goods. It was completed last period, so it was in last period's COGM, not this period's.")],
  [f"J101: {money(38400)} + {money(12600)} + {money(9800)} + 260 × {money(rate)} ({money(260*rate)}) = {money(cost['J101'])}.",
   f"J102: {money(31500)} + {money(22400)} + 540 × {money(rate)} ({money(540*rate)}) = {money(cost['J102'])}.",
   "J103 is unfinished → closing WIP. J099 was finished last period → not in this period's COGM.",
   f"COGM = {money(cost['J101'])} + {money(cost['J102'])} = <b>{money(ans)}</b>."])

# Q8 COGS with underapplied overhead (4 steps)
rate, wage = 36, 45
K = {"K21": dict(op=22500, dm=8400, h=310, st="completed and sold"), "K22": dict(op=0, dm=16800, h=520, st="completed and sold"),
     "K23": dict(op=0, dm=9900, h=240, st="unfinished")}
fg_sold = 19600; fg_unsold = 14300; actual = 41200
kc = {k: v["op"] + v["dm"] + v["h"] * (wage + rate) for k, v in K.items()}
applied = rate * sum(v["h"] for v in K.values()); under = actual - applied
base_cogs = fg_sold + kc["K21"] + kc["K22"]; ans = base_cogs + under
appl_x = rate * (K["K21"]["h"] + K["K22"]["h"]); under_x = actual - appl_x
q("b2.3-08", T, S, 3, "calc", 4,
  f"Stellar Signs pays direct labour {money(wage)} an hour and applies overhead at {money(rate)} per direct labour hour. Opening finished goods held two jobs: K19 ({money(fg_sold)}), delivered and sold this period, and K18 ({money(fg_unsold)}), which is awaiting collection. Work this period:" +
  table(["Job", "Opening WIP", "Direct materials", "DL hours", "Status"], [(k, money(v["op"]) if v["op"] else "–", money(v["dm"]), num(v["h"]), v["st"]) for k, v in K.items()]) +
  f"Actual overhead was {money(actual)}. Under- or overapplied overhead is closed to cost of goods sold. What is adjusted cost of goods sold?",
  money(ans),
  [(money(base_cogs - under), "jc-underover-direction", f"Overhead is UNDERapplied by {money(under)}, so it's added to COGS, not deducted."),
   (money(base_cogs + under_x), "jc-applied-excl-unfinished", "Calculated applied overhead on completed jobs only. Overhead is applied to every job worked on, including K23."),
   (money(ans + fg_unsold), "jc-opening-fg-sold", "Included K18. It's still in finished goods awaiting collection, and nothing says it was sold, so it isn't in COGS.")],
  [f"K21 = {money(22500)} + {money(8400)} + 310 × ({money(wage)} + {money(rate)}) = {money(kc['K21'])}. K22 = {money(16800)} + 520 × {money(wage+rate)} = {money(kc['K22'])}.",
   f"Unadjusted COGS = K19 {money(fg_sold)} + K21 + K22 = {money(base_cogs)}. K18 stays in finished goods.",
   f"Applied overhead = {money(rate)} × (310 + 520 + 240) = {money(applied)}; actual {money(actual)} → underapplied {money(under)}.",
   f"Adjusted COGS = {money(base_cogs)} + {money(under)} = <b>{money(ans)}</b>."])

# Q9 rate, applied, over/under (3 steps) — text options
estOH, estMH, actMH, actOH = 864000, 24000, 25300, 889000
rate = estOH / estMH; applied = rate * actMH; diff = applied - actOH
q("b2.3-09", T, S, 2, "calc", 3,
  f"Granite Works estimated overhead of {money(estOH)} and {num(estMH)} machine hours for the year. Actual machine hours were {num(actMH)} and actual overhead {money(actOH)}. Which is correct?",
  f"Overapplied by {money(diff)}; cost of goods sold is reduced",
  [(f"Underapplied by {money(diff)}; cost of goods sold is increased", "jc-underover-direction", f"Applied ({money(applied)}) exceeds actual ({money(actOH)}), so overhead is OVERapplied and COGS is reduced."),
   (f"Underapplied by {money(actOH-estOH)}; cost of goods sold is increased", "jc-actual-vs-estimated", "Compared actual with ESTIMATED overhead. Compare actual with APPLIED overhead."),
   (f"Overapplied by {money(applied-estOH)}; cost of goods sold is reduced", "jc-applied-vs-budget", "Compared applied with budgeted overhead. Under/overapplied is applied versus ACTUAL.")],
  [f"Predetermined rate = {money(estOH)} ÷ {num(estMH)} = {money(rate)} per MH.",
   f"Applied = {num(actMH)} × {money(rate)} = {money(applied)}.",
   f"Applied − actual = {money(applied)} − {money(actOH)} = {money(diff)} → <b>overapplied</b>; job costs were overstated, so COGS is reduced."])

# Q10 job cost with this year's rate (2-3 steps)
old, estOH, estMH, dm, dl, mh, aOH, aMH = 28, 1083000, 38000, 7450, 5200, 145, 1121400, 37380
rate = estOH / estMH; ans = dm + dl + rate * mh
q("b2.3-10", T, S, 2, "calc", 3,
  f"Last year Ridge Engineering's overhead rate was {money(old)} per machine hour. For this year it estimates overhead of {money(estOH)} and {num(estMH)} machine hours. Job 512 used direct materials of {money(dm)}, direct labour of {money(dl)} and {mh} machine hours this year. At year end, actual overhead was {money(aOH)} for {num(aMH)} hours. Under normal costing, what is the cost recorded for Job 512?",
  money(ans, 2),
  [(money(dm + dl + old * mh, 2), "jc-prior-rate", f"Used last year's {money(old)} rate. Set this year's rate from this year's estimates."),
   (money(dm + dl + aOH / aMH * mh, 2), "jc-actual-oh", "Used actual overhead ÷ actual hours. Normal costing applies the predetermined rate."),
   (money(dm + rate * mh, 2), "jc-omit-cost", "Left out direct labour.")],
  [f"Predetermined rate = {money(estOH)} ÷ {num(estMH)} = {money(rate,2)} per MH.",
   f"Overhead applied = {mh} × {money(rate,2)} = {money(rate*mh,2)}.",
   f"Job cost = {money(dm)} + {money(dl)} + {money(rate*mh,2)} = <b>{money(ans,2)}</b>."])

# ---------------- calculation: process costing (5) ----------------
# Q11 EUs with materials added part-way (2 steps) — text options
comp, wip, pc = 46000, 8000, 0.40
q("b2.3-11", T, S, 2, "calc", 2,
  f"In the finishing department, materials are added when units are 50% converted; conversion costs are incurred evenly. {num(comp)} units were completed and {num(wip)} units are in ending WIP, {int(pc*100)}% converted. Under the weighted average method, what are the equivalent units?",
  f"Materials {num(comp)}; conversion {num(comp + wip*pc)}",
  [(f"Materials {num(comp+wip)}; conversion {num(comp + wip*pc)}", "pc-dm-timing", "Assumed materials go in at the start. Ending WIP at 40% hasn't reached the 50% point, so it has no materials yet."),
   (f"Materials {num(comp + wip*pc)}; conversion {num(comp + wip*pc)}", "pc-same-eu", "Applied the conversion % to materials. Work out each cost element from when it's added."),
   (f"Materials {num(comp)}; conversion {num(comp+wip)}", "pc-wip-full", "Counted ending WIP as fully converted.")],
  [f"Materials: completed units have them ({num(comp)}); ending WIP at 40% < 50% has none → {num(comp)}.",
   f"Conversion: {num(comp)} + {num(wip)} × 40% = {num(comp + wip*pc)}."])

# Q12 weighted average transferred out (4 steps)
opn, comp, wip, pc = 5000, 36000, 6000, 0.35
dmO, dmA = 42500, 314500; ccO, ccA = 18900, 354480
euDM, euCC = comp + wip, comp + wip * pc
rDM, rCC = (dmO + dmA) / euDM, (ccO + ccA) / euCC
ans = comp * (rDM + rCC)
t_same = comp * ((dmO + dmA) / euCC + rCC)
t_open = comp * (dmA / euDM + ccA / euCC)
t_full = comp * (rDM + (ccO + ccA) / (comp + wip))
q("b2.3-12", T, S, 3, "calc", 4,
  f"Willow Paints uses weighted average process costing. Materials are added at the start; conversion costs are incurred evenly. Opening WIP was {num(opn)} units. {num(comp)} units were completed and {num(wip)} remain in ending WIP, {int(pc*100)}% converted. No spoilage." +
  table(["", "Direct materials", "Conversion"], [("Opening WIP costs", money(dmO), money(ccO)), ("Costs added this period", money(dmA), money(ccA))]) +
  "What is the cost of units completed and transferred out?",
  money(ans),
  [(money(t_same), "pc-same-eu", f"Used conversion EUs ({num(euCC)}) for materials. Materials are added at the start, so materials EUs are {num(euDM)}."),
   (money(t_open), "pc-omit-opening", "Left out opening WIP costs. Weighted average adds opening WIP costs to costs added this period."),
   (money(t_full), "pc-wip-full", "Counted ending WIP as fully converted.")],
  [f"EUs: materials {num(comp)} + {num(wip)} = {num(euDM)}; conversion {num(comp)} + {num(wip)} × 35% = {num(euCC)}.",
   f"Materials per EU = ({money(dmO)} + {money(dmA)}) ÷ {num(euDM)} = {money(rDM,2)}.",
   f"Conversion per EU = ({money(ccO)} + {money(ccA)}) ÷ {num(euCC)} = {money(rCC,2)}.",
   f"Transferred out = {num(comp)} × ({money(rDM,2)} + {money(rCC,2)}) = <b>{money(ans)}</b>."])

# Q13 abnormal spoilage cost with inspection part-way (4 steps)
opn, opc, start, good, wip, wpc, insp, nr = 2400, 0.60, 31600, 27000, 3800, 0.30, 0.50, 0.08
total = opn + start
base = good - opn
normal = base * nr; abn = total - good - normal - wip
dmTot, ccTot = 340000, 371750
euDM = total
euCC = good + (normal + abn) * insp + wip * wpc
rDM, rCC = dmTot / euDM, ccTot / euCC
ans = abn * (rDM + rCC * insp)
euCC_full = good + (normal + abn) + wip * wpc; rCCf = ccTot / euCC_full
t_full = abn * (rDM + rCCf)
normal_b = good * nr; abn_b = total - good - normal_b - wip
t_base = abn_b * (rDM + rCC * insp)
t_exp = (normal + abn) * (rDM + rCC * insp)
assert abs(normal - round(normal)) < 1e-9
q("b2.3-13", T, S, 3, "calc", 4,
  f"Apex Moulding adds all materials at the start; conversion costs are incurred evenly. Units are inspected at 50% conversion. Normal spoilage is 8% of good units passing inspection this period. Opening WIP: {num(opn)} units, 60% converted. Started: {num(start)}. Completed (good): {num(good)}. Ending WIP: {num(wip)}, 30% converted. Total costs to account for (opening WIP plus added) are {money(dmTot)} for materials and {money(ccTot)} for conversion. Under the weighted average method, what is the cost of ABNORMAL spoilage?",
  money(ans),
  [(money(t_full), "pc-spoil-full-conversion", "Gave spoiled units 100% conversion. They were discarded at the 50% inspection point."),
   (money(t_base), "pc-normal-base", f"Based normal spoilage on all {num(good)} good units. Opening WIP (60%) passed inspection last period, so the base is {num(base)}."),
   (money(t_exp), "pc-normal-expensed", "Costed normal and abnormal spoilage together. Only abnormal spoilage is the loss; normal spoilage goes to transferred-out cost.")],
  [f"Base passing inspection this period = {num(good)} − {num(opn)} = {num(base)}; normal = 8% × {num(base)} = {num(normal)}.",
   f"Abnormal = {num(total)} − {num(good)} − {num(normal)} − {num(wip)} = {num(abn)} units.",
   f"EUs: materials {num(euDM)}; conversion {num(good)} + {num(normal+abn)} × 50% + {num(wip)} × 30% = {num(euCC)}. Costs per EU: materials {money(rDM,2)}, conversion {money(rCC,2)}.",
   f"Abnormal spoilage = {num(abn)} × ({money(rDM,2)} + 50% × {money(rCC,2)}) = <b>{money(ans)}</b>, expensed as a loss."])

# Q14 transferred to finished goods including normal spoilage (4 steps)
opn, start, good, wip, wpc, insp, nr = 4000, 21000, 20000, 2500, 0.45, 0.70, 0.08
total = opn + start; base = good - opn; normal = base * nr; abn = total - good - normal - wip
dmTot = 300000; euDM = total; rDM = dmTot / euDM
euCC = good + (normal + abn) * insp + wip * wpc; rCC = 14.0; ccTot = euCC * rCC
spoil_u = rDM + rCC * insp
ans = good * (rDM + rCC) + normal * spoil_u
t_exp = good * (rDM + rCC)
t_ab = ans + abn * spoil_u
normal_b = good * nr; t_base = good * (rDM + rCC) + normal_b * spoil_u
q("b2.3-14", T, S, 3, "calc", 4,
  f"Birch Glassware adds materials at the start; conversion costs are incurred evenly. Inspection is at 70% conversion. Normal spoilage is 8% of good units passing inspection this period. Opening WIP: {num(opn)} units, 80% converted. Started: {num(start)}. Completed (good): {num(good)}. Ending WIP: {num(wip)}, 45% converted. Under the weighted average method, total materials cost to account for is {money(dmTot)} and total conversion cost {money(ccTot)}. What is the total cost transferred to finished goods?",
  money(ans),
  [(money(t_exp), "pc-normal-expensed", "Transferred only the good units. Normal spoilage cost is added to the cost transferred out."),
   (money(t_ab), "pc-abnormal-in-inventory", "Also transferred abnormal spoilage. Abnormal spoilage is expensed as a loss, not inventoried."),
   (money(t_base), "pc-normal-base", f"Based normal spoilage on all {num(good)} completed units. Opening WIP (80%) passed inspection last period; the base is {num(base)}.")],
  [f"Normal = 8% × ({num(good)} − {num(opn)}) = {num(normal)}; abnormal = {num(total)} − {num(good)} − {num(normal)} − {num(wip)} = {num(abn)}.",
   f"EUs: materials {num(euDM)} → {money(rDM,2)}/EU; conversion {num(good)} + {num(normal+abn)} × 70% + {num(wip)} × 45% = {num(euCC)} → {money(ccTot)} ÷ {num(euCC)} = {money(rCC,2)}/EU.",
   f"Good units: {num(good)} × ({money(rDM,2)} + {money(rCC,2)}) = {money(good*(rDM+rCC))}. Normal spoilage: {num(normal)} × ({money(rDM,2)} + 70% × {money(rCC,2)}) = {money(normal*spoil_u)}.",
   f"Transferred to finished goods = <b>{money(ans)}</b>. Abnormal spoilage ({money(abn*spoil_u)}) is expensed."])

# Q15 applied overhead for the period (2 steps)
rate, h_done, h_wip, h_prior, actual = 55, 1240, 380, 210, 94300
ans = rate * (h_done + h_wip)
q("b2.3-15", T, S, 2, "calc", 2,
  f"Lantern Studio applies overhead at {money(rate)} per direct labour hour. This month staff worked {num(h_done)} hours on jobs completed and {num(h_wip)} hours on jobs still in progress. Some completed jobs were in opening WIP and had {num(h_prior)} hours worked on them last month. Actual overhead this month was {money(actual)}. How much overhead was applied this month?",
  money(ans),
  [(money(rate * (h_done + h_wip + h_prior)), "jc-applied-prior", "Included last month's 210 hours. Those were applied last month and sit in opening WIP."),
   (money(rate * h_done), "jc-applied-excl-unfinished", "Left out hours on unfinished jobs. Overhead is applied as work is done, finished or not."),
   (money(actual), "jc-actual-oh", "That's actual overhead. Applied overhead = predetermined rate × actual activity.")],
  [f"Hours worked this month = {num(h_done)} + {num(h_wip)} = {num(h_done+h_wip)}.",
   f"Applied = {num(h_done+h_wip)} × {money(rate)} = <b>{money(ans)}</b>."])
