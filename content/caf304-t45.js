// ===== CAF304 · Topic 4: Budgets, plans and forecasts · Topic 5: Variance analysis =====
SUBJ = "MA";

// ---------- 4.1 Budgeting ----------
C("ma4-01", 4, 1, "4.1", "The key difference between a budget and a forecast is that:",
  ["A budget sets targets; a forecast is the best estimate of the likely outcome and doesn't reset targets", "A forecast sets targets; a budget estimates the likely outcome", "Budgets are updated monthly; forecasts once a year", "Forecasts need board approval; budgets do not"],
  "Budgets set targets, allocate resources and communicate expectations, are prepared annually and approved by the board. Forecasts are updated regularly (monthly/quarterly), are higher level and highlight gaps between plan and likely outcome.");
C("ma4-02", 4, 1, "4.1", "A rolling forecast:",
  ["Is updated regularly and always extends a fixed period ahead, adding a new period as each one ends", "Is prepared once at the start of the year and never changed", "Starts every cost from zero each period", "Is set by senior management and imposed on departments"],
  "As each period ends, a new period is added, keeping a continuous forward view (e.g. 12–18 months). It improves responsiveness compared with a static annual budget prepared well in advance.");
C("ma4-03", 4, 1, "4.1", "Applying a uniform 4% increase to every line of last year's budget is:",
  ["Incremental (traditional) budgeting", "Zero-based budgeting", "Activity-based budgeting", "Participative budgeting"],
  "Incremental budgeting starts from the prior period and applies a percentage adjustment. It's quick and cheap but assumes all costs move proportionately, which rarely holds (rent may not change at all).");
C("ma4-04", 4, 2, "4.1", "The main weakness of incremental budgeting is that it:",
  ["Assumes all revenues and costs change proportionately, perpetuating inefficient spending", "Requires every activity to be justified from scratch", "Is too time-consuming for stable businesses", "Ignores prior period figures"],
  "Uniform adjustments ignore cost behaviour (fixed vs variable) and keep funding low-priority activities. It's still suitable for stable, simple operations.");
C("ma4-05", 4, 2, "4.1", "Zero-based budgeting is most appropriate:",
  ["For new projects, major cost reviews or periods of significant change", "Every year in every department as routine", "Where the environment is stable and trends continue", "When the budget must be prepared quickly"],
  "ZBB requires each activity to be justified from zero, which is costly and time-intensive. Organisations apply it selectively: new products or streams, significant market change, or to reinvigorate budgeting.");
C("ma4-06", 4, 2, "4.1", "Budget slack is most associated with:",
  ["Participative (bottom-up) budgeting", "Top-down budgeting", "Zero-based budgeting", "Rolling forecasts"],
  "When managers prepare their own budgets, they may overstate costs or understate revenues to make targets easier. Participative budgeting otherwise improves accuracy, ownership and motivation.");
C("ma4-07", 4, 2, "4.1", "Top-down budgeting is best suited to:",
  ["Smaller organisations with centralised decision-making", "Large, geographically separated organisations", "Organisations seeking maximum manager ownership of budgets", "Situations where local knowledge is critical"],
  "Top-down is quick and strategically aligned but limits line-manager input and ownership. It suits smaller or highly centralised organisations. Participative budgeting suits larger, decentralised or geographically spread organisations.");
C("ma4-08", 4, 2, "4.1", "Activity-based budgeting determines budgeted costs by:",
  ["Estimating the volume of each activity and applying the cost per unit of its driver", "Adjusting last year's departmental totals by inflation", "Justifying each department's spending from zero", "Allocating head office costs on headcount"],
  "ABB extends ABC to budgeting: identify activities and drivers, estimate activity volumes from planned output, then apply activity cost rates. It's more responsive to demand but data-hungry.");
C("ma4-09", 4, 1, "4.1", "A flexible budget adjusts ______ to actual activity, while ______ stay unchanged.",
  ["Revenues and variable costs; fixed costs", "Fixed costs; variable costs", "All costs; revenues", "Revenues; all costs"],
  "A flexible budget recalculates revenue and variable costs at the actual activity level, keeping budgeted prices and fixed costs. This separates volume effects from price and efficiency effects.");
C("ma4-10", 4, 2, "4.1", "Why is a static budget unsuitable for evaluating cost control when actual volume differs from plan?",
  ["Variable costs naturally rise or fall with volume, masking efficiency", "Static budgets exclude fixed costs", "Static budgets are prepared after the period ends", "Static budgets use actual prices rather than standards"],
  "If volume is higher, variable costs rise even with good control; if lower, costs fall and can hide inefficiency. A flexible budget fixes this.");
C("ma4-11", 4, 2, "4.1", "Which is a common behavioural criticism of budgeting?",
  ["Gaming and budget slack, and an excessive focus on short-term targets", "Budgets cannot include non-financial measures", "Budgets make planning impossible", "Budgets prevent comparison of actual with plan"],
  "Criticisms include time and effort, short-term focus, behavioural distortions (gaming, slack) and reduced flexibility. Organisations supplement budgets with rolling forecasts, flexible budgets and non-financial indicators.");

// ---------- 4.2 Master budget ----------
C("ma4-20", 4, 1, "4.2", "The master budget normally begins with the:",
  ["Sales budget", "Cash budget", "Production budget", "Budgeted balance sheet"],
  "Forecast sales drive production, materials, labour, overhead and selling budgets, so the sales budget comes first. Unrealistic sales assumptions distort everything after it.");
C("ma4-21", 4, 1, "4.2", "Which is a FINANCIAL budget rather than an operating budget?",
  ["Cash budget", "Direct labour budget", "Production budget", "Selling and administration budget"],
  "Operating budgets cover day-to-day activities (sales, production, materials, labour, overhead, selling and admin). Financial budgets cover position and liquidity: cash budget, capital expenditure budget, financing budget and budgeted financial statements.");
C("ma4-22", 4, 2, "4.2", "Which item appears in the cash budget but NOT in the budgeted income statement?",
  ["Purchase of new equipment", "Depreciation of plant", "Accrued wages expense", "Cost of goods sold"],
  "Capital expenditure, loan repayments and dividends are cash outflows but not expenses. Depreciation is the reverse: an expense with no cash flow, so it's excluded from cash disbursements.");
C("ma4-23", 4, 2, "4.2", "In the cash budget, manufacturing overhead disbursements are:",
  ["Budgeted overhead less non-cash items such as depreciation", "Equal to budgeted overhead including depreciation", "Only the variable overhead", "Only the fixed overhead"],
  "Depreciation is non-cash. In the readings' example, $12,000 of monthly depreciation is deducted from the overhead budget to get the cash paid.");
C("ma4-24", 4, 2, "4.2", "The production budget calculates units to produce as:",
  ["Budgeted sales + target ending inventory − beginning inventory", "Budgeted sales − target ending inventory + beginning inventory", "Budgeted sales + beginning inventory", "Target ending inventory − beginning inventory"],
  "Units needed = sales + desired closing stock; subtract what's already on hand. Retailers use the same format for purchases.");
C("ma4-25", 4, 2, "4.2", "The COGM budget differs from the COGS budget because COGS also adjusts for:",
  ["Changes in finished goods inventory", "Changes in raw materials inventory", "Selling and administrative expenses", "Capital expenditure"],
  "COGM is the cost of goods completed in the period. COGS = opening finished goods + COGM − closing finished goods.");
C("ma4-26", 4, 1, "4.2", "If the cash budget shows a deficiency, management should first consider:",
  ["Short-term financing such as an overdraft or short-term borrowing", "Paying a special dividend", "Investing in short-term deposits", "Buying back shares"],
  "A forecast shortfall calls for short-term financing (and any minimum cash balance policy). Dividends, deposits and buy-backs are uses of excess cash.");

// ---------- 5 Variance analysis ----------
C("ma5-01", 5, 1, "5.1", "A favourable variance means:",
  ["The variance increases profit, by raising revenue or lowering cost", "Performance was definitely good", "Actual amounts were higher than budget", "The variance doesn't need investigating"],
  "F/U describe the effect on profit, not whether performance was good. A favourable maintenance variance from underspending may create future risk, so favourable variances deserve investigation too.");
C("ma5-02", 5, 2, "5.1", "Ideal standards differ from practical standards in that ideal standards:",
  ["Assume perfect conditions and are rarely achievable", "Allow for normal downtime and waste", "Are the most widely used for variance analysis", "Are set by line managers only"],
  "Ideal (perfection) standards assume no breakdowns, waste or inefficiency and can demotivate. Practical (attainable) standards allow normal inefficiencies and are more widely used.");
C("ma5-03", 5, 2, "5.1", "Under a standard costing system, direct materials and labour are recorded at:",
  ["Standard cost", "Actual cost", "Actual cost with a predetermined overhead rate", "Replacement cost"],
  "Actual costing: everything at actual. Normal costing: DM and DL at actual, overhead at a predetermined rate. Standard costing: DM, DL and overhead at standard, with variance analysis as a core feature.");
C("ma5-04", 5, 2, "5.1", "The sales volume variance (at contribution level) measures:",
  ["The effect on profit of selling a different number of units, holding budgeted prices and costs constant", "The effect of selling at a different price", "The difference between actual results and the flexible budget", "The effect of paying different input prices"],
  "Sales volume variance = flexible budget − static budget = (AQ − SQ) × budgeted unit contribution. The flexible budget variance captures price, rate and efficiency effects at actual volume.");
C("ma5-05", 5, 2, "5.1", "Under CA ANZ terminology, the 'rate' variance relates to ______ and the 'price' variance to ______.",
  ["Labour; materials", "Materials; labour", "Overhead; sales", "Sales; overhead"],
  "The formula sheet notes: price variance relates to materials; rate variance relates to labour (and variable overhead uses rate too).");
C("ma5-06", 5, 2, "5.1", "The direct materials price variance is usually calculated on the quantity:",
  ["Purchased, because it arises at the point of purchase", "Used in production", "Allowed for actual output", "In ending inventory"],
  "Calculating at purchase supports timely action by the purchasing team. Note responsibility may sit elsewhere (rush orders from poor planning or overselling).");
C("ma5-07", 5, 2, "5.1", "A company buys cheaper, lower-quality materials. The most likely result is:",
  ["Favourable materials price variance and unfavourable efficiency variance", "Unfavourable price variance and favourable efficiency variance", "Favourable price and efficiency variances", "No effect on efficiency"],
  "Lower prices give a favourable price variance, but poor quality often increases waste and usage, giving an unfavourable efficiency variance. Variances interact, so avoid single-cause explanations.");
C("ma5-08", 5, 2, "5.1", "Variable overhead is applied on direct labour hours. An unfavourable labour efficiency variance will usually be accompanied by:",
  ["An unfavourable variable overhead efficiency variance", "A favourable variable overhead efficiency variance", "A favourable labour rate variance", "A favourable sales volume variance"],
  "If overhead is driven by labour hours, extra hours consume extra overhead, so both efficiency variances move together.");
C("ma5-09", 5, 2, "5.1", "The fixed overhead production volume variance arises because:",
  ["Actual output differed from the denominator level used to set the fixed overhead rate", "Actual fixed overhead spending differed from budget", "Fixed overhead changes with production volume", "Variable overhead was overapplied"],
  "Production volume variance = budgeted FOH − applied FOH. It reflects under- or over-application when output differs from the planned level; it doesn't mean fixed costs change with volume. The spending variance compares actual with budgeted FOH.");
C("ma5-10", 5, 1, "5.1", "For fixed overhead, the static budget equals the flexible budget because:",
  ["Total fixed costs don't change with output in the short term", "Fixed costs are always applied at standard", "There is no flexible budget for fixed costs", "Fixed costs are excluded from variance analysis"],
  "Fixed costs are the same at any activity level within the relevant range, so flexing the budget leaves them unchanged.");
C("ma5-11", 5, 2, "5.1", "Which is NOT a criterion the readings list for deciding which variances to investigate?",
  ["Whether the variance is favourable", "Materiality", "Persistence", "Controllability"],
  "The criteria are materiality, persistence (frequency), controllability and strategic relevance. Favourable variances should be examined as carefully as unfavourable ones.");
C("ma5-12", 5, 2, "5.1", "A small net variance can be misleading because:",
  ["It may conceal large offsetting favourable and unfavourable components", "Small variances are always caused by errors", "It shows that standards are too loose", "It means the flexible budget was wrong"],
  "E.g. a higher labour rate offset by better efficiency, or higher selling prices offset by lower volume, which could signal emerging risks.");
C("ma5-13", 5, 2, "5.1", "Management by exception means:",
  ["Focusing on material departures from standard instead of reviewing every result", "Ignoring all unfavourable variances", "Excluding non-financial measures from reports", "Investigating every variance in detail"],
  "Managers focus attention on significant deviations, often supported by dashboards with tolerance thresholds and exception alerts.");
C("ma5-14", 5, 3, "5.1", "In lean or continuous improvement environments, excessive emphasis on standard cost variances can:",
  ["Encourage behaviour that conflicts with flow, quality and customer value", "Improve flow and quality automatically", "Eliminate the need for operational measures", "Prevent short-term cost cutting"],
  "Chasing favourable variances (e.g. long runs to boost efficiency) can conflict with lean goals, so organisations supplement variance dashboards with operational measures.");
C("ma5-15", 5, 2, "5.1", "Which statement about normal costing is correct?",
  ["Overhead is applied with a predetermined rate, so applied overhead can be compared with actual", "All costs are recorded at standard", "Unit costs are highly volatile", "Costs are only available after the period ends"],
  "Normal costing gives timely, stable unit costs and allows comparison of applied with actual overhead (under/overapplied). Actual costing is volatile and late; standard costing records everything at standard.");

// ---------- Topic 4 generated calculations ----------
N({ id: "mn4-prod", set: "calc", subj: "MA", t: 4, d: 1, src: "4.2", title: "Production budget",
  gen: function (r) {
    var s1 = ri(r, 30, 120) * 100, s2 = ri(r, 30, 120) * 100, pc = pick(r, [10, 15, 20, 25]), open = Math.round(s1 * pc / 100);
    var close = Math.round(s2 * pc / 100), ans = s1 + close - open; if (close === open) return null;
    return { kind: "num", unit: "n", q: "Budgeted sales are " + fn(s1) + " units in March and " + fn(s2) + " units in April. Closing finished goods each month must be " + pc + "% of the next month's sales. Opening inventory for March is " + fn(open) + " units. How many units must be produced in March?",
      ans: ans, traps: [{ v: s1 - close + open, why: "Reversed the inventory adjustments." }, { v: s1 + close, why: "Forgot to deduct opening inventory." }, { v: s1 + Math.round(s1 * pc / 100) - open, why: "Based closing inventory on March sales instead of April." }],
      hints: ["You need enough for sales plus the stock you want left over, less what you start with.", "Closing inventory = " + pc + "% of April sales.", "Production = sales + closing − opening"],
      x: "Closing = " + pc + "% × " + fn(s2) + " = " + fn(close) + ". Production = " + fn(s1) + " + " + fn(close) + " − " + fn(open) + " = <b>" + fn(ans) + "</b>." };
  } });
N({ id: "mn4-mat", set: "calc", subj: "MA", t: 4, d: 2, src: "4.2", title: "Direct materials purchases budget",
  gen: function (r) {
    var p1 = ri(r, 10, 40) * 100, p2 = ri(r, 10, 40) * 100, kg = ri(r, 2, 8), pc = pick(r, [10, 15, 20]), cost = ri(r, 3, 25), open = Math.round(p1 * kg * pc / 100 * (0.8 + r() * 0.4));
    var close = p2 * kg * pc / 100, qty = p1 * kg + close - open, ans = qty * cost;
    return { kind: "num", q: "Planned production is " + fn(p1) + " units this quarter and " + fn(p2) + " next quarter. Each unit needs " + kg + " kg of material costing " + fm(cost) + " per kg. Closing raw materials must be " + pc + "% of next quarter's production needs. Opening raw materials are " + fn(open) + " kg. What is the budgeted cost of materials purchases this quarter?",
      ans: ans, traps: [{ v: p1 * kg * cost, why: "Used production needs only, ignoring the inventory adjustments." }, { v: (p1 * kg - close + open) * cost, why: "Reversed the inventory adjustments." }, { v: (p1 * kg + p1 * kg * pc / 100 - open) * cost, why: "Based closing inventory on this quarter's production instead of next quarter's." }],
      steps: [{ label: "Materials needed for production (kg)", v: p1 * kg, unit: "n" }, { label: "Purchases (kg)", v: qty, unit: "n" }],
      hints: ["Purchases cover production needs plus closing stock, less opening stock.", "Closing stock = " + pc + "% × next quarter's production × kg per unit.", "Purchases $ = (needs + closing − opening) × cost per kg"],
      x: "Needs = " + fn(p1) + " × " + kg + " = " + fn(p1 * kg) + " kg. Closing = " + fn(close) + " kg. Purchases = " + fn(p1 * kg) + " + " + fn(close) + " − " + fn(open) + " = " + fn(qty) + " kg × " + fm(cost) + " = <b>" + fm(ans) + "</b>." };
  } });
N({ id: "mn4-coll", set: "calc", subj: "MA", t: 4, d: 2, src: "4.2", title: "Cash collections from customers",
  gen: function (r) {
    var a = pick(r, [50, 60, 70]), b = pick(r, [20, 25, 30]), c = 100 - a - b; if (c <= 0) return null;
    var m1 = ri(r, 20, 80) * 1000, m2 = ri(r, 20, 80) * 1000, m3 = ri(r, 20, 80) * 1000, ans = m3 * a / 100 + m2 * b / 100 + m1 * c / 100;
    return { kind: "num", q: "All sales are on credit. " + a + "% is collected in the month of sale, " + b + "% the following month and " + c + "% the month after that. Sales: January " + fm(m1) + ", February " + fm(m2) + ", March " + fm(m3) + ". How much cash is collected in March?",
      ans: ans, traps: [{ v: m3, why: "Assumed March sales are collected in full in March." }, { v: m3 * a / 100 + m2 * b / 100, why: "Left out the January sales collected in March." }, { v: m1 * a / 100 + m2 * b / 100 + m3 * c / 100, why: "Applied the percentages to the wrong months." }],
      hints: ["March collections come from March, February and January sales.", "March sales × " + a + "%; February × " + b + "%; January × " + c + "%.", "Add the three pieces"],
      x: fm(m3) + " × " + a + "% + " + fm(m2) + " × " + b + "% + " + fm(m1) + " × " + c + "% = <b>" + fm(ans) + "</b>." };
  } });
N({ id: "mn4-cash", set: "calc", subj: "MA", t: 4, d: 2, src: "4.2", title: "Closing cash balance",
  gen: function (r) {
    var open = ri(r, 10, 80) * 1000, rec = ri(r, 200, 700) * 1000, mat = ri(r, 80, 250) * 1000, lab = ri(r, 40, 120) * 1000, oh = ri(r, 40, 100) * 1000, dep = ri(r, 5, 20) * 1000, sga = ri(r, 30, 120) * 1000, capex = pick(r, [0, ri(r, 5, 20) * 10000]), div = pick(r, [0, ri(r, 1, 5) * 5000]);
    var ans = open + rec - mat - lab - (oh - dep) - sga - capex - div;
    return { kind: "num", allowNeg: true, q: "Opening cash " + fm(open) + ". Cash collected from customers " + fm(rec) + ". Payments: materials " + fm(mat) + ", direct labour " + fm(lab) + ". Manufacturing overhead is " + fm(oh) + ", including " + fm(dep) + " depreciation. Selling and admin paid " + fm(sga) + "." + (capex ? " Equipment bought for cash " + fm(capex) + "." : "") + (div ? " Dividend paid " + fm(div) + "." : "") + " What is the closing cash balance?",
      ans: ans, traps: [{ v: ans - dep, why: "Deducted depreciation. It's a non-cash expense." }, { v: capex ? ans + capex : ans - 5000, why: capex ? "Left out the equipment purchase; capex is a cash outflow even though it's not an expense." : "Made an arithmetic slip." }, { v: rec - mat - lab - (oh - dep) - sga - capex - div, why: "Left out the opening cash balance." }],
      hints: ["The cash budget includes cash flows only.", "Remove non-cash items (depreciation); include capex and dividends.", "Closing = opening + receipts − cash payments"],
      x: "Overhead paid = " + fm(oh) + " − " + fm(dep) + " = " + fm(oh - dep) + ". Closing = " + fm(open) + " + " + fm(rec) + " − " + fm(mat) + " − " + fm(lab) + " − " + fm(oh - dep) + " − " + fm(sga) + (capex ? " − " + fm(capex) : "") + (div ? " − " + fm(div) : "") + " = <b>" + fm(ans) + "</b>." };
  } });
N({ id: "mn4-flex", set: "calc", subj: "MA", t: 4, d: 1, src: "4.1", title: "Flexible budget profit",
  gen: function (r) {
    var bu = ri(r, 8, 30) * 100, au = bu + ri(r, -6, 8) * 100, p = ri(r, 5, 40), vc = Math.round(p * (0.3 + r() * 0.4) * 100) / 100, F = ri(r, 5, 40) * 500; if (au === bu || au <= 0) return null;
    var ans = au * (p - vc) - F;
    return { kind: "num", cents: true, allowNeg: true, q: "A business budgeted to sell " + fn(bu) + " units at " + fm(p) + " each, with variable cost of " + fm(vc, true) + " per unit and fixed costs of " + fm(F) + ". It actually sold " + fn(au) + " units. What is the flexible budget operating profit?",
      ans: ans, traps: [{ v: bu * (p - vc) - F, why: "That's the static budget profit at the planned volume." }, { v: au * (p - vc) - F * au / bu, why: "Flexed the fixed costs. Fixed costs stay unchanged in a flexible budget." }, { v: au * p - bu * vc - F, why: "Flexed revenue but not variable costs." }],
      hints: ["Flex revenue and variable costs to actual volume.", "Keep budgeted prices and fixed costs.", "Flexible profit = actual units × budgeted CM − budgeted fixed costs"],
      x: "CM per unit = " + fm(p) + " − " + fm(vc, true) + " = " + fm(p - vc, true) + ". Flexible profit = " + fn(au) + " × " + fm(p - vc, true) + " − " + fm(F) + " = <b>" + fm(ans, true) + "</b>." };
  } });
N({ id: "mn4-labour", set: "calc", subj: "MA", t: 4, d: 1, src: "4.2", title: "Direct labour budget",
  gen: function (r) {
    var u = ri(r, 10, 60) * 100, mins = pick(r, [12, 15, 20, 30, 45]), rate = ri(r, 25, 45);
    var hrs = u * mins / 60, ans = hrs * rate;
    return { kind: "num", q: "Production of " + fn(u) + " units is planned. Each unit takes " + mins + " minutes of direct labour at " + fm(rate) + " per hour. What is the direct labour budget?",
      ans: ans, traps: [{ v: u * 60 / mins * rate, why: "Converted the wrong way: units × 60 ÷ minutes. Hours = units × minutes ÷ 60." }, { v: u * rate, why: "Assumed one hour per unit." }, { v: u * mins / 100 * rate, why: "Treated minutes as decimal hours (e.g. 15 min as 0.15 h). Divide minutes by 60." }],
      steps: [{ label: "Direct labour hours", v: hrs, unit: "n" }],
      hints: ["Convert minutes to hours first.", "Hours = units × minutes ÷ 60.", "Budget = hours × rate"],
      x: fn(u) + " × " + mins + " ÷ 60 = " + fn(hrs) + " hours × " + fm(rate) + " = <b>" + fm(ans) + "</b>." };
  } });

// ---------- Topic 5 generated calculations ----------
function vsetup(r) {
  var out = ri(r, 10, 60) * 1000, sq = pick(r, [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5]), sp = ri(r, 400, 3000) / 100;
  var std = out * sq, aq = Math.round(std * (0.92 + r() * 0.16)), ap = Math.round(sp * (0.93 + r() * 0.14) * 100) / 100;
  if (Math.abs(aq - std) < 0.02 * std || Math.abs(ap - sp) < 0.02 * sp) return null;
  return { out: out, sq: sq, sp: sp, std: std, aq: aq, ap: ap };
}
function FU(v) { return Math.abs(v) < 0.005 ? "nil" : (v > 0 ? "U" : "F"); }
N({ id: "mn5-mprice", set: "calc", subj: "MA", t: 5, d: 1, src: "5.1", title: "Direct materials price variance",
  gen: function (r) { var v = vsetup(r); if (!v) return null; var ans = (v.ap - v.sp) * v.aq;
    return { kind: "num", cents: true, allowNeg: true, q: "Standard: " + v.sq + " kg per unit at " + fm(v.sp, true) + " per kg. Actual output " + fn(v.out) + " units; " + fn(v.aq) + " kg purchased and used at " + fm(v.ap, true) + " per kg. What is the materials price variance? (positive = unfavourable, negative = favourable)",
      ans: ans, traps: [{ v: (v.ap - v.sp) * v.std, why: "Multiplied by the standard quantity. The price variance uses the actual quantity." }, { v: -ans, why: "Reversed the sign: (SP − AP). Paying more than standard is unfavourable." }, { v: (v.aq - v.std) * v.sp, why: "That's the efficiency (usage) variance." }],
      hints: ["Price variance isolates the price difference, holding quantity at actual.", "(AP − SP) × AQ.", "Positive = paid more than standard = U"],
      x: "(" + fm(v.ap, true) + " − " + fm(v.sp, true) + ") × " + fn(v.aq) + " = <b>" + fm(ans, true) + "</b> " + FU(ans) + "." }; } });
N({ id: "mn5-meff", set: "calc", subj: "MA", t: 5, d: 2, src: "5.1", title: "Direct materials efficiency variance",
  gen: function (r) { var v = vsetup(r); if (!v) return null; var ans = (v.aq - v.std) * v.sp;
    return { kind: "num", cents: true, allowNeg: true, q: "Standard: " + v.sq + " kg per unit at " + fm(v.sp, true) + " per kg. Actual output " + fn(v.out) + " units; " + fn(v.aq) + " kg used at an actual price of " + fm(v.ap, true) + " per kg. What is the materials efficiency (usage) variance? (positive = U, negative = F)",
      ans: ans, traps: [{ v: (v.aq - v.std) * v.ap, why: "Valued the quantity difference at actual price. Efficiency uses the standard price." }, { v: -ans, why: "Reversed the sign. Using more than standard is unfavourable." }, { v: v.aq * v.ap - v.std * v.sp, why: "That's the total materials flexible budget variance (price + efficiency)." }],
      steps: [{ label: "Standard quantity allowed for actual output (kg)", v: v.std, unit: "n" }],
      hints: ["First find the standard quantity allowed for the actual output.", "SQ = actual output × standard kg per unit.", "(AQ − SQ) × SP"],
      x: "SQ = " + fn(v.out) + " × " + v.sq + " = " + fn(v.std) + " kg. Variance = (" + fn(v.aq) + " − " + fn(v.std) + ") × " + fm(v.sp, true) + " = <b>" + fm(ans, true) + "</b> " + FU(ans) + "." }; } });
N({ id: "mn5-lrate", set: "calc", subj: "MA", t: 5, d: 1, src: "5.1", title: "Direct labour rate variance",
  gen: function (r) { var out = ri(r, 10, 80) * 1000, sh = pick(r, [0.25, 0.4, 0.45, 0.5, 0.75]), sr = ri(r, 26, 40), std = out * sh, ah = Math.round(std * (0.92 + r() * 0.16)), cost = Math.round(ah * sr * (0.95 + r() * 0.1)); var ar = cost / ah, ans = cost - ah * sr; if (Math.abs(ans) < 0.015 * cost || Math.abs(ah - std) < 0.02 * std) return null;
    return { kind: "num", cents: true, allowNeg: true, q: "Standard: " + sh + " labour hours per unit at " + fm(sr) + " per hour. Actual output " + fn(out) + " units. Actual labour: " + fn(ah) + " hours costing " + fm(cost) + " in total. What is the labour rate variance? (positive = U, negative = F)",
      ans: ans, traps: [{ v: (ar - sr) * std, why: "Used standard hours. The rate variance uses actual hours." }, { v: cost - std * sr, why: "That's the total flexible budget variance (rate + efficiency)." }, { v: -ans, why: "Reversed the sign." }],
      steps: [{ label: "Actual rate per hour", v: ar, unit: "$c" }],
      hints: ["Rate variance = (AR − SR) × AH, or actual cost − AH × SR.", "Use actual hours worked.", "Positive = paid more per hour = U"],
      x: "AH × SR = " + fn(ah) + " × " + fm(sr) + " = " + fm(ah * sr) + ". Rate variance = " + fm(cost) + " − " + fm(ah * sr) + " = <b>" + fm(ans, true) + "</b> " + FU(ans) + "." }; } });
N({ id: "mn5-leff", set: "calc", subj: "MA", t: 5, d: 2, src: "5.1", title: "Direct labour efficiency variance",
  gen: function (r) { var out = ri(r, 10, 80) * 1000, sh = pick(r, [0.25, 0.4, 0.45, 0.5, 0.75]), sr = ri(r, 26, 40), std = out * sh, ah = Math.round(std * (0.92 + r() * 0.16)), ar = sr + ri(r, -3, 3); var ans = (ah - std) * sr; if (Math.abs(ans) < 500) return null;
    return { kind: "num", allowNeg: true, q: "Standard: " + sh + " labour hours per unit at " + fm(sr) + " per hour. Actual output " + fn(out) + " units using " + fn(ah) + " hours at an actual rate of " + fm(ar) + " per hour. What is the labour efficiency variance? (positive = U, negative = F)",
      ans: ans, traps: [{ v: (ah - std) * ar, why: "Valued the hours at the actual rate. Efficiency uses the standard rate." }, { v: ah * ar - std * sr, why: "That's the total labour flexible budget variance (rate + efficiency)." }, { v: -ans, why: "Reversed the sign. More hours than standard is unfavourable." }],
      steps: [{ label: "Standard hours allowed", v: std, unit: "n" }],
      hints: ["Standard hours allowed = actual output × standard hours per unit.", "(AH − SH allowed) × SR.", "Positive = more hours than allowed = U"],
      x: "SH = " + fn(out) + " × " + sh + " = " + fn(std) + ". Variance = (" + fn(ah) + " − " + fn(std) + ") × " + fm(sr) + " = <b>" + fm(ans) + "</b> " + FU(ans) + "." }; } });
N({ id: "mn5-voh", set: "calc", subj: "MA", t: 5, d: 2, src: "5.1", title: "Variable overhead rate and efficiency",
  gen: function (r) { var out = ri(r, 10, 60) * 1000, sh = pick(r, [0.4, 0.5, 0.75]), sr = ri(r, 8, 24), std = out * sh, ah = Math.round(std * (0.92 + r() * 0.16)), act = Math.round(ah * sr * (0.95 + r() * 0.1)); var rate = act - ah * sr, eff = (ah - std) * sr, which = r() < 0.5;
    if (Math.abs(rate) < 300 || Math.abs(eff) < 300) return null; var ans = which ? rate : eff;
    return { kind: "num", allowNeg: true, q: "Variable overhead is applied at " + fm(sr) + " per direct labour hour; the standard is " + sh + " hours per unit. Actual output " + fn(out) + " units, " + fn(ah) + " labour hours worked, actual variable overhead " + fm(act) + ". What is the variable overhead " + (which ? "RATE" : "EFFICIENCY") + " variance? (positive = U, negative = F)",
      ans: ans, traps: [{ v: which ? eff : rate, why: which ? "That's the efficiency variance (B − C)." : "That's the rate variance (A − B)." }, { v: rate + eff, why: "That's the total flexible budget variance." }, { v: -ans, why: "Reversed the sign." }],
      hints: ["A = actual cost; B = AH × SR; C = SH allowed × SR.", "Rate = A − B; efficiency = B − C.", "SH allowed = output × standard hours per unit"],
      x: "A = " + fm(act) + "; B = " + fn(ah) + " × " + fm(sr) + " = " + fm(ah * sr) + "; C = " + fn(std) + " × " + fm(sr) + " = " + fm(std * sr) + ". Rate = " + fm(rate) + " " + FU(rate) + "; efficiency = " + fm(eff) + " " + FU(eff) + ". Answer: <b>" + fm(ans) + " " + FU(ans) + "</b>." }; } });
N({ id: "mn5-foh", set: "calc", subj: "MA", t: 5, d: 3, src: "5.1", title: "Fixed overhead production volume variance",
  gen: function (r) { var plan = ri(r, 20, 80) * 1000, sh = pick(r, [0.25, 0.5, 0.75, 1]), rate = ri(r, 4, 24), bud = rate * plan * sh, act = plan + ri(r, -10, 10) * 500, actF = Math.round(bud * (0.95 + r() * 0.1) / 1000) * 1000;
    if (act === plan) return null; var applied = act * sh * rate, pv = bud - applied, sp = actF - bud; if (Math.abs(sp) < 500) return null;
    return { kind: "num", allowNeg: true, q: "Budgeted fixed overhead is " + fm(bud) + ", based on planned production of " + fn(plan) + " units at " + sh + " direct labour hours each. Actual production was " + fn(act) + " units; actual fixed overhead was " + fm(actF) + ". What is the fixed overhead PRODUCTION VOLUME variance? (positive = U, negative = F)",
      ans: pv, traps: [{ v: sp, why: "That's the spending (budget) variance: actual − budgeted." }, { v: actF - applied, why: "That's the total under/overapplied overhead (spending + volume)." }, { v: -pv, why: "Reversed the sign: applied − budgeted." }],
      steps: [{ label: "Standard fixed overhead rate per DLH", v: rate, unit: "$c" }, { label: "Fixed overhead applied", v: applied, unit: "$" }],
      hints: ["Rate = budgeted FOH ÷ planned hours. Applied = rate × standard hours for actual output.", "Production volume variance = budgeted − applied.", "Lower output than planned → underapplied → U"],
      x: "Rate = " + fm(bud) + " ÷ " + fn(plan * sh) + " h = " + fm(rate, true) + ". Applied = " + fn(act * sh) + " h × " + fm(rate, true) + " = " + fm(applied) + ". Volume variance = " + fm(bud) + " − " + fm(applied) + " = <b>" + fm(pv) + " " + FU(pv) + "</b>. Spending variance = " + fm(sp) + " " + FU(sp) + "." }; } });
N({ id: "mn5-svol", set: "calc", subj: "MA", t: 5, d: 2, src: "5.1", title: "Sales volume variance (contribution)",
  gen: function (r) { var bu = ri(r, 20, 80) * 1000, au = bu + ri(r, -12, 12) * 500, p = ri(r, 30, 120), vc = Math.round(p * (0.4 + r() * 0.3)), ap = p + ri(r, -5, 5); if (au === bu) return null;
    var cm = p - vc, ans = (au - bu) * cm;
    return { kind: "num", allowNeg: true, q: "Budget: " + fn(bu) + " units at " + fm(p) + ", standard variable cost " + fm(vc) + " per unit. Actual: " + fn(au) + " units sold at " + fm(ap) + ". What is the sales volume variance at the contribution margin level? (positive = F, negative = U)",
      ans: ans, traps: [{ v: (au - bu) * p, why: "Valued the volume difference at selling price. At contribution level use the budgeted CM per unit." }, { v: (au - bu) * (ap - vc), why: "Used the actual selling price. Volume variance holds budgeted prices constant." }, { v: (ap - p) * au, why: "That's the selling price variance." }],
      steps: [{ label: "Budgeted CM per unit", v: cm, unit: "$" }],
      hints: ["Hold budgeted prices and costs constant; only volume changes.", "Budgeted CM per unit = budgeted price − standard variable cost.", "(AQ − SQ) × budgeted CM per unit"],
      x: "(" + fn(au) + " − " + fn(bu) + ") × " + fm(cm) + " = <b>" + fm(ans) + "</b> " + (ans > 0 ? "F" : "U") + "." }; } });
N({ id: "mn5-sprice", set: "calc", subj: "MA", t: 5, d: 1, src: "5.1", title: "Selling price variance",
  gen: function (r) { var bu = ri(r, 20, 80) * 1000, au = bu + ri(r, -12, 12) * 500, p = ri(r, 30, 120), ap = p + ri(r, -6, 6); if (ap === p || au === bu) return null;
    var ans = (ap - p) * au;
    return { kind: "num", allowNeg: true, q: "Budget: " + fn(bu) + " units at " + fm(p) + " each. Actual: " + fn(au) + " units at " + fm(ap) + " each. What is the selling price variance? (positive = F, negative = U)",
      ans: ans, traps: [{ v: (ap - p) * bu, why: "Used budgeted units. The selling price variance uses actual units sold." }, { v: (au - bu) * p, why: "That's the sales volume variance in revenue terms." }, { v: au * ap - bu * p, why: "That's the total static budget revenue variance." }],
      hints: ["Isolate the price effect at actual volume.", "(AP − SP) × AQ.", "Higher actual price = F"],
      x: "(" + fm(ap) + " − " + fm(p) + ") × " + fn(au) + " = <b>" + fm(ans) + "</b> " + (ans > 0 ? "F" : "U") + "." }; } });

// ---------- Glossary ----------
G("mg-01", 1, "Management accounting", "Using financial and non-financial information to support internal short-term and long-term decisions that help an organisation reach its goals.", "Numbers and insight for the people running the business, not outsiders.");
G("mg-02", 1, "Beyond Budgeting", "A philosophy replacing fixed annual budgets with rolling forecasts, relative performance measures and decentralised decision-making.", "Ditch the rigid annual budget; plan continuously and push decisions down.");
G("mg-03", 1, "Faithful representation", "Information that reflects the underlying economic reality, using reasonable assumptions and unbiased estimates where needed.", "The numbers tell the truth about what's really going on.");
G("mg-04", 1, "Attention directing", "Identifying and presenting the information that highlights issues needing management focus.", "Pointing managers at what matters.");
G("mg-05", 1, "Primary stakeholder", "A party directly affected by an organisation's decision.", "Someone who feels the decision first-hand.");
G("mg-06", 1, "Resource-based view", "Internal analysis that tests whether resources are valuable, rare, inimitable, non-substitutable and exploitable.", "Which of our assets can rivals not copy?");
G("mg-07", 1, "Backward integration", "Acquiring a supplier of inputs (vertical integration upstream).", "Buying the people who supply you.");
G("mg-08", 1, "Forward integration", "Acquiring businesses in the distribution chain (vertical integration downstream).", "Buying the people who sell your product.");
G("mg-09", 1, "Best-cost provider", "A strategy giving superior value by offering high quality at a lower cost profile than rivals.", "Good stuff, cheaper than you'd expect.");
G("mg-10", 1, "Focus strategy", "Narrowing the target market and applying either cost leadership or differentiation to that niche.", "Pick a niche and dominate it.");
G("mg-11", 1, "Goal incongruence", "When managers' incentives lead them to decisions that help their unit but harm the organisation.", "What's good for my department isn't good for the company.");
G("mg-12", 1, "Investment centre", "A responsibility centre accountable for revenues, costs and investment decisions.", "A division judged on returns on the money it uses.");
G("mg-13", 1, "Residual income", "Operating income minus the required rate of return multiplied by investment.", "Profit left after paying for the capital used.");
G("mg-14", 1, "Strategy map", "A visual tool showing the assumed cause-and-effect links between strategic objectives across perspectives.", "A diagram of how capability turns into profit.");
G("mg-15", 1, "Lead indicator", "A predictive, input-focused measure that signals future performance.", "An early warning light.");
G("mg-16", 1, "Management by objectives", "A participative approach where managers and employees jointly agree objectives, measures and time frames.", "Agreeing goals together and checking in regularly.");
G("mg-17", 1, "Intrinsic reward", "A reward arising from the work itself, such as achievement, autonomy or growth.", "The satisfaction of doing the job well.");
G("mg-20", 2, "Cost object", "Anything for which cost information is wanted, such as a product, customer or department.", "The thing you're trying to cost.");
G("mg-21", 2, "Cost pool", "An accumulation of costs with a common cause, before assignment to cost objects.", "A bucket of costs waiting to be shared out.");
G("mg-22", 2, "Period cost", "A non-manufacturing cost (selling, distribution, administration) expensed in the period incurred.", "A cost that never sits in inventory.");
G("mg-23", 2, "Relevant range", "The range of activity over which assumed cost behaviour holds.", "The volume band where your cost assumptions are valid.");
G("mg-24", 2, "Step fixed cost", "A cost that is constant over a wide range of activity, then jumps when capacity is expanded.", "Fixed until you need another factory.");
G("mg-25", 2, "Mixed cost", "A cost with both a fixed and a variable component.", "A base charge plus a usage charge.");
G("mg-26", 2, "High–low method", "Estimating fixed and variable cost using the highest and lowest activity observations.", "Draw a line through the busiest and quietest months.");
G("mg-27", 2, "Absorption costing", "A costing method that includes fixed manufacturing overhead in product cost.", "Full manufacturing cost goes into inventory.");
G("mg-28", 2, "Variable costing", "A costing method that treats fixed manufacturing overhead as a period cost.", "Only variable manufacturing cost goes into inventory.");
G("mg-29", 2, "Normal costing", "Actual direct materials and labour, with overhead applied using a predetermined rate.", "Real direct costs, estimated overhead.");
G("mg-30", 2, "Predetermined overhead rate", "Estimated manufacturing overhead divided by the estimated level of the cost driver.", "The overhead price tag set at the start of the year.");
G("mg-31", 2, "Underapplied overhead", "When actual overhead incurred exceeds overhead applied to production.", "You didn't charge enough overhead to the jobs.");
G("mg-32", 2, "Equivalent units", "Partially completed units expressed as an equivalent number of fully completed units.", "Two half-finished units count as one.");
G("mg-33", 2, "Conversion costs", "Direct labour plus manufacturing overhead.", "The cost of turning materials into product.");
G("mg-34", 2, "Abnormal spoilage", "Spoilage from inefficient or unusual conditions, expensed as a period loss.", "Waste that shouldn't have happened.");
G("mg-35", 2, "Batch-level activity", "An activity performed once for each batch, regardless of batch size.", "A cost you pay per production run.");
G("mg-36", 2, "Activity rate", "Total cost of an activity divided by total cost-driver units.", "The cost of doing an activity once.");
G("mg-40", 3, "Contribution margin", "Selling price less all variable costs.", "What each sale chips in towards fixed costs and profit.");
G("mg-41", 3, "Margin of safety", "The amount by which expected sales exceed break-even sales.", "How far sales can drop before you lose money.");
G("mg-42", 3, "Degree of operating leverage", "Contribution margin divided by operating profit.", "How hard profit swings when sales move.");
G("mg-43", 3, "Limiting factor", "A scarce resource that constrains output, such as machine hours.", "The bottleneck.");
G("mg-44", 3, "Relevant cost", "A future cost that differs between alternatives.", "A cost the decision actually changes.");
G("mg-45", 3, "Sunk cost", "A cost already incurred that cannot be changed by any decision.", "Water under the bridge.");
G("mg-46", 3, "Opportunity cost", "The benefit forgone by choosing one option over the next best alternative.", "What you give up.");
G("mg-47", 3, "Avoidable cost", "A cost that would be eliminated if an activity or segment were discontinued.", "A cost that goes away if you stop.");
G("mg-48", 3, "Price skimming", "Setting a high launch price, then lowering it as competitors enter.", "Charge early adopters a premium.");
G("mg-49", 3, "Penetration pricing", "Setting a low launch price to gain market share.", "Start cheap to win customers.");
G("mg-50", 3, "Target cost", "Target price less the required margin.", "What the product must cost to hit the price and margin.");
G("mg-51", 3, "Mark-up", "Profit expressed as a percentage of cost.", "How much you add on top of cost.");
G("mg-52", 3, "Margin", "Profit expressed as a percentage of selling price.", "How much of the price is profit.");
G("mg-53", 3, "Price elasticity of demand", "The responsiveness of demand to changes in price.", "Do customers walk away if you raise the price?");
G("mg-54", 3, "Quick ratio", "(Cash + short-term investments + trade receivables) ÷ current liabilities.", "Can you pay short-term bills without selling stock?");
G("mg-55", 3, "Working capital days", "Receivables days plus inventory days minus payables days.", "How long cash is tied up in the trading cycle.");
G("mg-56", 3, "Free cash flow", "Net cash from operating activities less dividends paid and payments for PP&E (CA ANZ).", "Cash left after investing and paying owners.");
G("mg-60", 4, "Rolling forecast", "A forecast updated regularly that always extends a fixed period ahead.", "A plan that keeps rolling forward.");
G("mg-61", 4, "Zero-based budgeting", "Budgeting where every cost must be justified from zero each period.", "Start from nothing and justify everything.");
G("mg-62", 4, "Budget slack", "Deliberately overstating costs or understating revenues so targets are easy to meet.", "Padding the budget.");
G("mg-63", 4, "Flexible budget", "A budget adjusting revenues and variable costs to the actual activity level.", "What the budget would have been at the real volume.");
G("mg-64", 4, "Master budget", "The integrated set of operating and financial budgets for the period.", "The whole budget pack in one.");
G("mg-65", 4, "Cash budget", "A forecast of cash inflows and outflows to identify surpluses or shortfalls.", "Will we run out of cash?");
G("mg-70", 5, "Practical standard", "A high but achievable standard allowing for normal inefficiencies.", "Tough but realistic.");
G("mg-71", 5, "Ideal standard", "A standard assuming perfect operating conditions.", "Perfection: rarely achieved.");
G("mg-72", 5, "Efficiency variance", "(Actual quantity of input − standard quantity allowed for actual output) × standard price.", "Did you use more or less input than you should have?");
G("mg-73", 5, "Production volume variance", "Budgeted fixed overhead less fixed overhead applied to production.", "Fixed overhead under- or over-recovered because output differed from plan.");
G("mg-74", 5, "Management by exception", "Focusing management attention on significant deviations from plan.", "Only look at what's gone off track.");

// ---------- Course cards (lists to recall) ----------
K("mk-01", 1, 1, "1.2", "Name the five stages in the cycle of control.", "Plan → Execute → Monitor → Evaluate → Correct.");
K("mk-02", 1, 1, "1.2", "Name Porter's five forces.", "Threat of new entrants; bargaining power of suppliers; bargaining power of buyers; threat of substitutes; rivalry among existing competitors (the other four feed into rivalry).");
K("mk-03", 1, 1, "1.2", "What does PESTEL stand for?", "Political, Economic, Social, Technological, Environmental, Legal.");
K("mk-04", 1, 1, "1.2", "List the four steps of the readings' strategic planning model.", "1 Define the destination (vision, leadership). 2 Environmental analysis (internal and external). 3 Generate alternatives. 4 Select the best, implement and monitor (choice, resource allocation, evaluation and control, feedback).");
K("mk-05", 1, 1, "1.3", "Name the four responsibility centres and what each manager is accountable for.", "Revenue centre: revenue. Cost centre: costs. Profit centre: revenue and costs. Investment centre: revenue, costs and investment.");
K("mk-06", 1, 1, "1.3", "Name the four BSC perspectives and the cause-and-effect order.", "Learning and growth → internal business processes → customer → financial.");
K("mk-07", 1, 2, "1.3", "List the six performance measure areas in the readings.", "Financial; customer and stakeholder; internal business process; people, capability and innovation; risk, compliance and governance; social and environmental impact.");
K("mk-08", 1, 2, "1.1", "List the eight ASX Corporate Governance principles.", "1 Solid foundations for management and oversight. 2 Effective board structure. 3 Lawful, ethical and responsible culture. 4 Integrity of corporate reports. 5 Timely and balanced disclosure. 6 Rights of security holders. 7 Recognise and manage risk. 8 Remunerate fairly and responsibly.");
K("mk-09", 1, 1, "1.3", "What three categories of action close the performance measurement loop?", "Improving measurement; resetting expectations (targets/standards); improving performance (behaviour, processes, capability).");
K("mk-10", 2, 1, "2.4", "Name the four levels of activity in ABC with an example of each.", "Unit-level (machining per unit); batch-level (set-ups, batch inspection); product-level (design, specifications); facility-level (rent, general admin — usually not allocated).");
K("mk-11", 2, 1, "2.3", "List the five steps in process costing.", "1 Physical units to account for. 2 Equivalent units. 3 Total costs to account for. 4 Cost per EU. 5 Assign costs to completed units and ending WIP.");
K("mk-12", 2, 2, "2.3", "Name the four denominator activity levels for an overhead rate and one drawback of each.", "Actual (late, rarely used); estimated/budgeted (death spiral risk); average/normal (ignores short-term demand); practical capacity (doesn't ensure fixed cost recovery for pricing).");
K("mk-13", 3, 1, "3.1", "List the nine CVP assumptions.", "Volume is the only driver; single product or constant mix; costs split into fixed and variable; marginal (not absorption) costing; linear revenues and costs; relevant range only; short term only; what is produced is sold; constant sales mix in multi-product firms.");
K("mk-14", 3, 1, "3.1", "What are the four stages of contribution per limiting factor analysis?", "1 CM per unit of limiting factor. 2 Rank products. 3 Allocate capacity by rank. 4 Calculate profit from the optimal mix.");
K("mk-15", 3, 1, "3.2", "Give the six steps for a special order decision.", "1 Identify the order and capacity conditions. 2 Relevant revenues. 3 Relevant costs (incl. opportunity cost). 4 Exclude irrelevant costs. 5 Incremental contribution / lowest acceptable price. 6 Decide, considering qualitative factors.");
K("mk-16", 3, 2, "3.3", "List the five steps of target pricing (Bhimani et al.).", "1 Develop a product meeting customer needs. 2 Choose a target price based on expected competitor actions. 3 Target cost = target price − margin. 4 Cost analysis. 5 Value engineering.");
K("mk-17", 3, 1, "3.3", "Name the five product lifecycle stages.", "Development, introduction, growth, maturity, decline.");
K("mk-18", 4, 1, "4.2", "List the operating budgets in the master budget, in order.", "Sales → production → direct materials, direct labour, manufacturing overhead → COGM → COGS; plus selling and administration.");
K("mk-19", 5, 1, "5.1", "Give the A–B–C layout for variable cost variances.", "A = AQ × AP (actual). B = AQ × SP (midpoint). C = SQ for actual output × SP (flexible budget). Price/rate = A − B; efficiency = B − C; flexible budget variance = A − C.");
K("mk-20", 5, 1, "5.1", "Give the three fixed overhead variances.", "Spending = actual FOH − budgeted FOH. Production volume = budgeted FOH − applied FOH. Total under/overapplied = actual − applied.");
K("mk-21", 5, 1, "5.1", "List the four criteria for deciding which variances to investigate.", "Materiality; persistence; controllability; strategic relevance.");
