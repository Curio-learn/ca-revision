// ===== CAF304 · Topic 2: Costing fundamentals =====
SUBJ = "MA";

// ---------- 2.1 Cost classification and behaviour ----------
C("ma2-01", 2, 1, "2.1", "A cost that can be traced to a cost object in an economically feasible way is a:",
  ["Direct cost", "Fixed cost", "Period cost", "Variable cost"],
  "Direct vs indirect is about traceability to the cost object. Fixed vs variable is about behaviour; product vs period is about function. Note 'economically feasible': glue in furniture is physically traceable but usually treated as indirect.");
C("ma2-02", 2, 2, "2.1", "A production supervisor's salary is:",
  ["Indirect to individual units but direct to the production department", "Direct to individual units and indirect to the department", "Always a period cost because it is a salary", "A variable cost because it supports production"],
  "Direct/indirect depends on the cost object. The supervisor supports many units (indirect to each unit) but is traceable to the department. It's a product cost (manufacturing overhead) and typically fixed.");
C("ma2-03", 2, 1, "2.1", "Which of these is a period cost for a manufacturer?",
  ["Sales team commissions", "Depreciation of factory machines", "Factory rent", "Wages of production-line staff"],
  "Period costs relate to selling, distribution and administration and are expensed when incurred. Factory depreciation and rent are manufacturing overhead; production wages are direct labour, all product costs held in inventory until sold.");
C("ma2-04", 2, 2, "2.1", "Product costs are expensed as cost of goods sold:",
  ["When the goods are sold, which may be a later period", "In the period the costs are incurred", "When production of the goods is completed", "When the costs are paid in cash"],
  "Product costs flow from raw materials to WIP to finished goods inventory, and are only expensed (as COGS) when the goods are sold. Period costs are expensed in the period incurred.");
C("ma2-05", 2, 1, "2.1", "As output rises within the relevant range, fixed cost per unit:",
  ["Falls, because the same total is spread over more units", "Stays constant, because fixed costs don't change", "Rises, because more capacity is used", "Falls in total and per unit"],
  "Total fixed cost is constant within the relevant range; the per-unit figure is just an average and falls as volume rises. Variable cost is the reverse: constant per unit, changing in total.");
C("ma2-06", 2, 2, "2.1", "Factory workers are paid for a standard 40-hour week regardless of output. In the short term, their direct labour cost behaves as a:",
  ["Fixed cost", "Variable cost", "Mixed cost", "Step variable cost"],
  "Direct labour is only variable if hours (and pay) change with production. Guaranteed weekly pay regardless of output makes it fixed in the short term.");
C("ma2-07", 2, 1, "2.1", "A waste contract charges $3,600 a month plus $28 per bin collected. This cost is:",
  ["Mixed (semi-variable)", "Step fixed", "Purely variable", "A period cost that is sunk"],
  "A fixed component plus a per-unit charge is a mixed cost: a straight line with a positive intercept.");
C("ma2-08", 2, 2, "2.1", "A business must hire an extra supervisor for every 10 production workers. Supervision cost is best described as:",
  ["A step variable cost", "A step fixed cost", "A mixed cost", "A purely variable cost"],
  "Step variable costs rise in small steps over narrow activity ranges (one supervisor per 10 workers). Step fixed costs jump over wide ranges, such as leasing a second factory.");
C("ma2-09", 2, 2, "2.1", "The relevant range is:",
  ["The range of activity over which assumed cost behaviour holds", "The range of costs relevant to a particular decision", "The difference between the high and low activity points", "The range of prices customers are willing to pay"],
  "Fixed, variable and mixed cost descriptions are only valid within a relevant range. Outside it, capacity limits, discounts, overtime or contract thresholds change cost behaviour.");
C("ma2-10", 2, 2, "2.1", "Which is the main weakness of the high–low method?",
  ["It uses only two observations, which may be abnormal", "It requires specialised statistical software", "It cannot separate fixed and variable costs", "It always overstates the fixed cost"],
  "High–low uses just the highest and lowest activity points, so an abnormal month (breakdown, strike, promotion) can distort the estimate. The readings advise excluding abnormal periods and checking both points are in the same relevant range.");
C("ma2-11", 2, 1, "2.1", "When applying the high–low method, the two observations are selected based on the highest and lowest:",
  ["Activity levels", "Total costs", "Costs per unit", "Variable costs"],
  "Select by activity (the cost driver), not by cost. The highest-cost month isn't necessarily the highest-activity month.");
C("ma2-12", 2, 2, "2.1", "In the linear cost function TC = a + bX, 'a' represents:",
  ["Fixed cost (the cost at zero activity)", "Variable cost per unit of activity", "Total variable cost", "Average cost per unit"],
  "The intercept is fixed cost; the slope (b) is variable cost per unit of activity; X is the activity level.");
C("ma2-13", 2, 2, "2.1", "A cost pool is:",
  ["An accumulation of costs that share a common cause, before they are assigned to cost objects", "Anything for which a separate measurement of cost is wanted", "A cost that varies with the number of batches produced", "The total of all period costs for a month"],
  "A cost pool accumulates costs (such as manufacturing overhead) that are then allocated to cost objects with a cost driver. A cost object is anything for which cost information is wanted.");

// ---------- 2.2 Variable vs absorption costing ----------
C("ma2-20", 2, 1, "2.2", "The only difference between variable costing and absorption costing is the treatment of:",
  ["Fixed manufacturing overhead", "Variable manufacturing overhead", "Variable selling costs", "Fixed selling and administrative costs"],
  "Both methods treat direct materials, direct labour and variable manufacturing overhead as product costs, and all selling and admin costs as period costs. Fixed manufacturing overhead is a product cost under absorption costing and a period cost under variable costing.");
C("ma2-21", 2, 1, "2.2", "When production exceeds sales (and there is no opening inventory), absorption costing profit is:",
  ["Higher than variable costing profit", "Lower than variable costing profit", "Equal to variable costing profit", "Higher only if selling prices rise"],
  "Some fixed overhead is deferred in closing inventory under absorption costing, so less is expensed this period and profit is higher. When sales exceed production, inventory falls and absorption profit is lower.");
C("ma2-22", 2, 2, "2.2", "Under variable costing, sales commissions are:",
  ["Expensed as incurred, below production costs but deducted before contribution margin", "Included in the inventory value of unsold units", "Treated as fixed costs below contribution margin", "Excluded from the income statement entirely"],
  "Commissions are variable non-manufacturing costs. They are deducted to arrive at contribution margin but are never inventoried under either method.");
C("ma2-23", 2, 2, "2.2", "Which is an argument AGAINST absorption costing for evaluating managers?",
  ["Managers can increase reported profit by overproducing and deferring fixed costs in inventory", "It is not permitted for external reporting under IFRS", "It ignores fixed manufacturing overhead completely", "It makes contribution margin too easy to see"],
  "Because fixed overhead is capitalised in inventory, producing more than you sell defers costs and boosts profit without any real improvement. Absorption costing is required for external reporting; variable costing is not permitted under IFRS.");
C("ma2-24", 2, 2, "2.2", "Variable costing is preferred for short-term decisions mainly because:",
  ["Profit follows sales and contribution margin is clearly shown", "It is required by accounting standards", "Inventory values include the full cost of production", "It recovers all costs in long-term pricing"],
  "Variable costing links profit to sales, shows contribution margin and keeps fixed costs visible, aligning with CVP, special orders, product mix and make-or-buy. It can understate inventory and isn't suited to long-term pricing where all costs must be recovered.");
C("ma2-25", 2, 2, "2.2", "The absorption costing income statement shows ______, while the variable costing statement shows ______.",
  ["Gross profit; contribution margin", "Contribution margin; gross profit", "Operating profit; gross profit", "Contribution margin; segment margin"],
  "Absorption costing uses the external (functional) format: sales − COGS = gross profit. Variable costing uses the contribution format: sales − all variable costs = contribution margin.");

// ---------- 2.3 Job and process costing ----------
C("ma2-30", 2, 1, "2.3", "Which business is most likely to use job costing?",
  ["A firm building custom kitchen cabinetry", "A cement manufacturer", "A bottled spring water producer", "An oil refinery"],
  "Job costing suits customised, discrete outputs where each job uses different resources (custom cabinetry, legal cases, aircraft maintenance). Process costing suits continuous, homogeneous production (cement, bottled water, refining).");
C("ma2-31", 2, 1, "2.3", "Under a normal costing system, manufacturing overhead is applied to jobs using:",
  ["A predetermined overhead rate based on estimated overhead and activity", "Actual overhead divided by actual activity at period end", "Standard costs set by engineering studies", "The direct materials cost of each job"],
  "Normal costing records direct materials and labour at actual, but applies overhead with a predetermined rate (estimated overhead ÷ estimated activity) so job costs are available in real time.");
C("ma2-32", 2, 2, "2.3", "In a capital-intensive injection-moulding plant, the most appropriate overhead cost driver is likely to be:",
  ["Machine hours", "Direct labour hours", "Direct labour cost", "Number of employees"],
  "The driver should reflect cause and effect. Machine-driven production suits machine hours; labour-intensive craft or service work (e.g. a car repair workshop) suits labour hours or labour cost.");
C("ma2-33", 2, 2, "2.3", "Overhead is underapplied when:",
  ["Actual overhead incurred exceeds overhead applied to jobs", "Overhead applied to jobs exceeds actual overhead incurred", "The predetermined rate was set too high", "Actual activity was lower than expected and costs were lower"],
  "Underapplied = actual > applied, so job costs were understated (rate too low, or costs/activity higher than expected). Overapplied = applied > actual, so job costs were overstated.");
C("ma2-34", 2, 2, "2.3", "If underapplied overhead at year end is immaterial, it is usually:",
  ["Closed entirely to cost of goods sold", "Prorated across WIP, finished goods and COGS", "Carried forward to next year's overhead rate", "Written off against retained earnings"],
  "Immaterial variances go to COGS. Material variances are prorated across WIP, finished goods and COGS in proportion to the applied overhead in each.");
C("ma2-35", 2, 3, "2.3", "Which denominator activity level highlights unused capacity, but does NOT ensure fixed costs are recovered in cost-based pricing?",
  ["Practical capacity", "Estimated (budgeted) activity", "Average (normal) activity", "Actual activity"],
  "Practical capacity gives a stable rate and makes idle capacity visible, but it isn't suited to cost-based pricing because it doesn't ensure recovery of fixed costs. Estimated activity can cause a 'death spiral'; actual activity is rarely used due to delays.");
C("ma2-36", 2, 3, "2.3", "Using budgeted activity as the denominator can create a 'death spiral' because:",
  ["Falling demand raises unit costs and prices, which reduces demand further", "Rising demand lowers prices until the product makes a loss", "It records costs too late to be used for pricing", "It ignores fixed overhead in product costs"],
  "If demand falls, the same fixed overhead is spread over fewer units, raising unit cost; if prices follow cost up, demand falls again.");
C("ma2-37", 2, 1, "2.3", "In process costing, equivalent units are used to:",
  ["Express partially completed units as an equivalent number of fully completed units", "Count the physical units that were spoiled in the period", "Convert job costs into an average cost per batch", "Allocate overhead between departments"],
  "Two units 50% complete = one equivalent unit. EUs allow costs to be allocated consistently between completed units and ending WIP.");
C("ma2-38", 2, 2, "2.3", "Under the weighted average method, equivalent units equal:",
  ["Units completed + equivalent units in ending WIP", "Units started + equivalent units in opening WIP", "Units completed − equivalent units in opening WIP", "Units started − units in ending WIP"],
  "Weighted average EUs = completed and transferred out + EUs in ending WIP. Costs in opening WIP are added to current costs. (FIFO, which separates opening WIP work, is out of scope for CAF304.)");
C("ma2-39", 2, 2, "2.3", "Materials are added at the start of a process and conversion costs evenly. Ending WIP is 40% converted. For direct materials, ending WIP is:",
  ["100% complete", "40% complete", "60% complete", "0% complete"],
  "Materials added at the start means every unit in WIP already has all its materials, so WIP is 100% complete for materials even though only 40% converted.");
C("ma2-40", 2, 1, "2.3", "Conversion costs are:",
  ["Direct labour plus manufacturing overhead", "Direct materials plus direct labour", "Direct materials plus manufacturing overhead", "All manufacturing and selling costs"],
  "Conversion costs are the costs of converting materials into product: direct labour and manufacturing overhead.");
C("ma2-41", 2, 2, "2.3", "In process costing, the cost of NORMAL spoilage is:",
  ["Included in the cost of good units produced", "Expensed separately as a period loss", "Credited to revenue", "Written off directly to retained earnings"],
  "Normal spoilage is expected under efficient conditions and is part of the cost of producing good units, raising their unit cost slightly. Abnormal spoilage is excluded from inventory and expensed as a loss to draw attention to it.");
C("ma2-42", 2, 2, "2.3", "Which is an example of ABNORMAL spoilage?",
  ["Units ruined by an equipment breakdown", "Evaporation losses inherent in the chemical process", "Trimming waste in food manufacturing", "Breakage within the expected tolerance level"],
  "Abnormal spoilage arises from inefficient or unusual conditions (breakdowns, operator error beyond tolerance, poor materials, accidents). The other three are inherent, expected losses (normal spoilage).");
C("ma2-43", 2, 1, "2.3", "Which is the primary document used to accumulate costs in a job costing system?",
  ["Job cost sheet", "Departmental production report", "Equivalent units schedule", "Materials usage budget"],
  "Each job has a job cost sheet recording direct materials, direct labour and applied overhead. Process costing uses departmental production reports.");

// ---------- 2.4 Activity-based costing ----------
C("ma2-50", 2, 1, "2.4", "Machine set-ups for a production run and batch quality inspections are examples of:",
  ["Batch-level activities", "Unit-level activities", "Product-level activities", "Facility-level activities"],
  "Batch-level activities are performed once per batch, regardless of batch size. Unit-level are per unit (machining, assembly, packaging); product-level support a product line (design, specifications); facility-level support the whole organisation.");
C("ma2-51", 2, 1, "2.4", "Designing a new lamp model and maintaining its specifications are:",
  ["Product-level activities", "Batch-level activities", "Unit-level activities", "Facility-level activities"],
  "Product-level activities support a product line, regardless of the number of units or batches made.");
C("ma2-52", 2, 2, "2.4", "Under ABC, facility-level costs such as general administration are typically:",
  ["Excluded from product costs and treated as period costs", "Allocated using number of units produced", "Allocated using direct labour hours", "Split equally between all products"],
  "Facility-level costs have no clear cause-and-effect link with individual products, so the readings exclude them from product-level ABC allocation and treat them as period costs.");
C("ma2-53", 2, 2, "2.4", "Compared with volume-based costing, ABC typically shows that:",
  ["Low-volume, complex products were under-costed", "High-volume, simple products were under-costed", "All products were over-costed equally", "Direct materials were misallocated"],
  "A single volume-based driver spreads batch- and product-level costs across volume, so high-volume simple products absorb too much and low-volume complex products too little. ABC corrects this.");
C("ma2-54", 2, 2, "2.4", "ABC is most likely to be worthwhile where:",
  ["Indirect costs are a large share of total costs and resource use varies across products", "Overhead is small and products consume resources in the same way", "The organisation makes a single homogeneous product", "External reporting requires it"],
  "ABC's cost–benefit is strongest when overhead is significant and products differ in how they consume activities. ABC may not conform to IFRS and can require parallel systems.");
C("ma2-55", 2, 1, "2.4", "The correct order of the five ABC steps is:",
  ["Identify cost objects; identify activities and pools; select drivers; calculate activity rates; assign costs", "Select drivers; identify cost objects; calculate rates; identify activities; assign costs", "Identify activities; calculate rates; identify cost objects; select drivers; assign costs", "Calculate rates; select drivers; identify activities; assign costs; identify cost objects"],
  "1 Cost objects (and trace direct costs). 2 Activities and activity cost pools. 3 Cost driver for each activity. 4 Activity rate = activity cost ÷ total driver units. 5 Assign to cost objects by driver usage.");
C("ma2-56", 2, 2, "2.4", "Which is a limitation of ABC listed in the readings?",
  ["It can be costly to implement and maintain, and may not conform to IFRS", "It ignores cause-and-effect relationships", "It uses only one cost driver for all overhead", "It cannot be used by service organisations"],
  "ABC needs a resource-intensive review of activities and drivers, ongoing data collection, may not conform to external reporting (requiring parallel systems) and can distract from broader strategy.");

// ---------- Topic 2 generated calculations ----------
N({ id: "mn2-hilo-v", set: "calc", subj: "MA", t: 2, d: 1, src: "2.1", title: "High–low: variable cost per unit",
  gen: function (r) {
    var v = ri(r, 12, 60) / 2, F = ri(r, 20, 90) * 1000, months = ["Jan", "Feb", "Mar", "Apr", "May"], hrs = shuffleR(r, [ri(r, 9, 11), ri(r, 12, 13), ri(r, 14, 15), ri(r, 16, 17), ri(r, 18, 20)]).map(function (x) { return x * 100; });
    var costs = hrs.map(function (h) { return Math.round((F + v * h + ri(r, -6, 6) * 100) / 100) * 100; });
    var hi = hrs.indexOf(Math.max.apply(null, hrs)), lo = hrs.indexOf(Math.min.apply(null, hrs));
    var ans = (costs[hi] - costs[lo]) / (hrs[hi] - hrs[lo]);
    var chi = costs.indexOf(Math.max.apply(null, costs)), clo = costs.indexOf(Math.min.apply(null, costs));
    var t1 = (costs[chi] - costs[clo]) / ((hrs[chi] - hrs[clo]) || 1);
    return { kind: "num", cents: true, q: "Monthly overhead and machine hours:" + tbl(["Month", "Machine hours", "Overhead"], months.map(function (m, i) { return [m, fn(hrs[i]), fm(costs[i])]; })) + "Using the high–low method, what is the variable overhead cost per machine hour?",
      ans: ans, traps: [{ v: costs[hi] / hrs[hi], why: "Divided total cost by activity at the high point. That's average cost, which includes fixed cost." }, { v: (costs[hi] - costs[lo]) / hrs[hi], why: "Divided the cost change by the high activity level instead of the change in activity." }, { v: Math.abs(t1 - ans) > 0.3 ? t1 : costs[lo] / hrs[lo], why: Math.abs(t1 - ans) > 0.3 ? "Selected the high and low points by cost. Select by activity." : "Used average cost at the low point." }],
      hints: ["Pick the months with the highest and lowest ACTIVITY, not cost.", "Variable rate = change in cost ÷ change in activity.", "v = (C_high − C_low) ÷ (X_high − X_low)"],
      x: "High activity " + months[hi] + " (" + fn(hrs[hi]) + " h, " + fm(costs[hi]) + "); low " + months[lo] + " (" + fn(hrs[lo]) + " h, " + fm(costs[lo]) + "). v = " + fm(costs[hi] - costs[lo]) + " ÷ " + fn(hrs[hi] - hrs[lo]) + " = <b>" + fm(ans, true) + "</b> per machine hour." };
  } });
N({ id: "mn2-hilo-f", set: "calc", subj: "MA", t: 2, d: 2, src: "2.1", title: "High–low: forecast total cost",
  gen: function (r) {
    var v = ri(r, 4, 30), F = ri(r, 15, 80) * 1000, xl_ = ri(r, 8, 12) * 100, xh = ri(r, 18, 24) * 100, cl = F + v * xl_, ch = F + v * xh, xf = ri(r, 13, 17) * 100;
    var ans = F + v * xf;
    return { kind: "num", q: "A delivery business recorded vehicle costs of " + fm(ch) + " in its busiest month (" + fn(xh) + " deliveries) and " + fm(cl) + " in its quietest month (" + fn(xl_) + " deliveries). Using the high–low method, estimate total vehicle cost for a month with " + fn(xf) + " deliveries.",
      ans: ans, traps: [{ v: ch / xh * xf, why: "Scaled average cost. That treats fixed cost as if it were variable." }, { v: v * xf, why: "Left out the fixed cost." }, { v: F + (ch - cl) / xh * xf, why: "Divided the cost change by the high activity, not the change in activity." }],
      steps: [{ label: "Variable cost per delivery", v: v, unit: "$c" }, { label: "Fixed cost per month", v: F, unit: "$" }],
      hints: ["First split the cost into fixed and variable using the two points.", "v = (C_high − C_low) ÷ (X_high − X_low); F = C_high − v × X_high.", "Forecast = F + v × X"],
      x: "v = (" + fm(ch) + " − " + fm(cl) + ") ÷ (" + fn(xh) + " − " + fn(xl_) + ") = " + fm(v) + ". F = " + fm(ch) + " − " + fm(v) + " × " + fn(xh) + " = " + fm(F) + ". Forecast = " + fm(F) + " + " + fm(v) + " × " + fn(xf) + " = <b>" + fm(ans) + "</b>." };
  } });
N({ id: "mn2-avg", set: "calc", subj: "MA", t: 2, d: 1, src: "2.1", title: "Average cost per unit from a cost function",
  gen: function (r) {
    var v = ri(r, 20, 120) * 5, F = ri(r, 50, 300) * 1000, x = ri(r, 4, 20) * 100;
    var ans = (F + v * x) / x;
    return { kind: "num", cents: true, q: "A manufacturer's cost function is TC = " + fm(F) + " + " + fm(v) + "X, valid from 300 to 2,500 units. What is the average cost per unit at " + fn(x) + " units?",
      ans: ans, traps: [{ v: v, why: "That's variable cost per unit only." }, { v: F / x, why: "That's fixed cost per unit only." }, { v: (F + v * x) / (x * 2), why: "Divided by twice the units." }],
      hints: ["Average cost = total cost ÷ units.", "Total cost = F + vX.", "Average = (F + vX) ÷ X"],
      x: "TC = " + fm(F) + " + " + fm(v) + " × " + fn(x) + " = " + fm(F + v * x) + ". Average = " + fm(F + v * x) + " ÷ " + fn(x) + " = <b>" + fm(ans, true) + "</b>. Average cost falls as volume rises because fixed cost is spread over more units." };
  } });
N({ id: "mn2-absunit", set: "calc", subj: "MA", t: 2, d: 1, src: "2.2", title: "Absorption cost per unit",
  gen: function (r) {
    var dm = ri(r, 10, 40), dl = ri(r, 5, 25), voh = ri(r, 2, 10), com = ri(r, 1, 5), u = ri(r, 8, 30) * 100, FOH = u * ri(r, 3, 15), FSA = ri(r, 4, 20) * 1000;
    var ans = dm + dl + voh + FOH / u;
    return { kind: "num", cents: true, q: "A company produced " + fn(u) + " units. Per unit: direct materials " + fm(dm) + ", direct labour " + fm(dl) + ", variable manufacturing overhead " + fm(voh) + ", sales commission " + fm(com) + ". Fixed manufacturing overhead was " + fm(FOH) + " and fixed selling and admin " + fm(FSA) + ". What is the product cost per unit under absorption costing?",
      ans: ans, traps: [{ v: dm + dl + voh, why: "That's the variable costing product cost. Absorption costing adds fixed manufacturing overhead." }, { v: ans + com, why: "Included the sales commission. Selling costs are never inventoried." }, { v: ans + FSA / u, why: "Included fixed selling and admin. Only manufacturing costs are product costs." }],
      hints: ["Absorption costing includes ALL manufacturing costs, fixed and variable, and nothing else.", "Fixed manufacturing overhead per unit = total ÷ units produced.", "DM + DL + VOH + FOH/units"],
      x: "Variable manufacturing cost = " + fm(dm + dl + voh) + ". FOH per unit = " + fm(FOH) + " ÷ " + fn(u) + " = " + fm(FOH / u, true) + ". Absorption cost = <b>" + fm(ans, true) + "</b>. Commission and fixed S&A are period costs." };
  } });
N({ id: "mn2-recon", set: "calc", subj: "MA", t: 2, d: 2, src: "2.2", title: "Absorption vs variable profit difference",
  gen: function (r) {
    var rate = ri(r, 3, 15), op = ri(r, 0, 6) * 100, prod = ri(r, 10, 40) * 100, sold = prod + ri(r, -8, 8) * 100 ; var cl = op + prod - sold; if (cl < 0 || cl === op) return null;
    var vp = ri(r, 20, 120) * 1000, ans = vp + (cl - op) * rate;
    return { kind: "num", q: "Fixed manufacturing overhead is applied at " + fm(rate) + " per unit (unchanged from last year). Opening finished goods: " + fn(op) + " units. Produced: " + fn(prod) + ". Sold: " + fn(sold) + ". Variable costing operating profit is " + fm(vp) + ". What is absorption costing operating profit?",
      ans: ans, traps: [{ v: vp - (cl - op) * rate, why: "Reversed the sign. If inventory rises, absorption profit is higher." }, { v: vp + cl * rate, why: "Only added the fixed overhead in closing inventory and forgot to deduct opening inventory's." }, { v: vp + (prod - op) * rate, why: "Used production instead of the change in inventory." }],
      steps: [{ label: "Closing inventory (units)", v: cl, unit: "n" }, { label: "Change in fixed OH held in inventory", v: (cl - op) * rate, unit: "$±" }],
      hints: ["The difference is the fixed overhead deferred in (or released from) inventory.", "Closing units = opening + produced − sold. Difference = (closing − opening) × FOH rate.", "Absorption profit = variable profit + FOH in closing inv − FOH in opening inv"],
      x: "Closing inventory = " + fn(op) + " + " + fn(prod) + " − " + fn(sold) + " = " + fn(cl) + " units. Change = " + fn(cl - op) + " × " + fm(rate) + " = " + fm((cl - op) * rate) + ". Absorption profit = " + fm(vp) + (cl > op ? " + " : " − ") + fm(Math.abs((cl - op) * rate)) + " = <b>" + fm(ans) + "</b>." };
  } });
N({ id: "mn2-ohrate", set: "calc", subj: "MA", t: 2, d: 1, src: "2.3", title: "Job cost with a predetermined overhead rate",
  gen: function (r) {
    var hrs = ri(r, 80, 250) * 1000, ffix = ri(r, 5, 20) * hrs, vr = ri(r, 2, 8), dm = ri(r, 5, 30) * 50, dl = ri(r, 4, 20) * 50, mh = ri(r, 20, 120);
    var est = ffix + vr * hrs, rate = est / hrs; var ans = dm + dl + rate * mh;
    return { kind: "num", cents: true, q: "A job shop estimates " + fn(hrs) + " machine hours for the year, fixed manufacturing overhead of " + fm(ffix) + " and variable manufacturing overhead of " + fm(vr) + " per machine hour. Job 418 used direct materials of " + fm(dm) + ", direct labour of " + fm(dl) + " and " + mh + " machine hours. What is the total manufacturing cost of Job 418?",
      ans: ans, traps: [{ v: dm + dl + (ffix / hrs) * mh, why: "Left out variable overhead from the rate." }, { v: dm + dl + vr * mh, why: "Applied only variable overhead." }, { v: dm + rate * mh, why: "Left out direct labour." }],
      steps: [{ label: "Predetermined overhead rate per MH", v: rate, unit: "$c" }, { label: "Overhead applied to Job 418", v: rate * mh, unit: "$c" }],
      hints: ["Estimate total overhead (fixed + variable) first.", "Rate = estimated total overhead ÷ estimated machine hours. Applied = rate × job's MH.", "Job cost = DM + DL + rate × MH"],
      x: "Estimated overhead = " + fm(ffix) + " + " + fm(vr) + " × " + fn(hrs) + " = " + fm(est) + ". Rate = " + fm(est) + " ÷ " + fn(hrs) + " = " + fm(rate, true) + "/MH. Applied = " + mh + " × " + fm(rate, true) + " = " + fm(rate * mh, true) + ". Job cost = " + fm(dm) + " + " + fm(dl) + " + " + fm(rate * mh, true) + " = <b>" + fm(ans, true) + "</b>." };
  } });
N({ id: "mn2-underover", set: "calc", subj: "MA", t: 2, d: 2, src: "2.3", title: "Under- or overapplied overhead",
  gen: function (r) {
    var rate = ri(r, 8, 40), estH = ri(r, 20, 60) * 1000, actH = estH + ri(r, -8, 8) * 500, actOH = Math.round(rate * estH * (0.9 + r() * 0.2) / 1000) * 1000;
    var applied = rate * actH, ans = actOH - applied; if (Math.abs(ans) < 2000) return null;
    return { kind: "num", allowNeg: true, q: "Overhead is applied at " + fm(rate) + " per direct labour hour, based on " + fn(estH) + " estimated hours. Actual hours worked were " + fn(actH) + " and actual overhead was " + fm(actOH) + ". Calculate actual minus applied overhead (positive = underapplied, negative = overapplied).",
      ans: ans, traps: [{ v: actOH - rate * estH, why: "Applied overhead uses ACTUAL hours × the predetermined rate, not estimated hours." }, { v: -ans, why: "Reversed the sign: applied minus actual." }, { v: rate * estH - applied, why: "Compared applied overhead with BUDGETED overhead. Under/overapplied compares applied with ACTUAL overhead." }],
      steps: [{ label: "Overhead applied", v: applied, unit: "$" }],
      hints: ["Applied overhead = predetermined rate × actual activity.", "Compare with actual overhead incurred.", "Actual − applied: positive = underapplied"],
      x: "Applied = " + fm(rate) + " × " + fn(actH) + " = " + fm(applied) + ". Actual − applied = " + fm(actOH) + " − " + fm(applied) + " = <b>" + fm(ans) + "</b>, so overhead is " + (ans > 0 ? "underapplied (job costs were understated)." : "overapplied (job costs were overstated).") };
  } });
N({ id: "mn2-euconv", set: "calc", subj: "MA", t: 2, d: 2, src: "2.3", title: "Weighted average: conversion cost per EU",
  gen: function (r) {
    var comp = ri(r, 30, 90) * 1000, wip = ri(r, 5, 20) * 1000, pct_ = pick(r, [20, 25, 30, 40, 50, 60, 75]), eu = comp + wip * pct_ / 100;
    var cpe = ri(r, 400, 1600) / 100, tot = Math.round(cpe * eu), openc = Math.round(tot * (0.05 + r() * 0.1) / 100) * 100, added = tot - openc;
    var ans = tot / eu;
    return { kind: "num", cents: true, q: "A department uses the weighted average method. Conversion costs are incurred evenly. Data for the month:<ul class=\"ql\"><li>Units completed and transferred out: " + fn(comp) + "</li><li>Ending WIP: " + fn(wip) + " units, " + pct_ + "% complete for conversion</li><li>Conversion costs in opening WIP: " + fm(openc) + "</li><li>Conversion costs added this month: " + fm(added) + "</li></ul>What is the conversion cost per equivalent unit?",
      ans: ans, traps: [{ v: added / eu, why: "Left out the opening WIP costs. Weighted average combines opening and current costs." }, { v: tot / (comp + wip), why: "Counted ending WIP as fully converted." }, { v: tot / comp, why: "Ignored ending WIP entirely." }],
      steps: [{ label: "Equivalent units (conversion)", v: eu, unit: "n" }, { label: "Total conversion costs", v: tot, unit: "$" }],
      hints: ["Weighted average: EUs = completed + ending WIP × % complete.", "Total cost = opening WIP cost + costs added.", "Cost per EU = total cost ÷ EUs"],
      x: "EUs = " + fn(comp) + " + " + fn(wip) + " × " + pct_ + "% = " + fn(eu) + ". Total = " + fm(openc) + " + " + fm(added) + " = " + fm(tot) + ". Cost per EU = <b>" + fm(ans, true) + "</b>." };
  } });
N({ id: "mn2-wipval", set: "calc", subj: "MA", t: 2, d: 3, src: "2.3", title: "Weighted average: value of ending WIP",
  gen: function (r) {
    var comp = ri(r, 30, 90) * 1000, wip = ri(r, 5, 20) * 1000, pc = pick(r, [20, 25, 40, 50, 60, 75]), dmr = ri(r, 300, 900) / 100, ccr = ri(r, 300, 1200) / 100;
    var ans = wip * dmr + wip * pc / 100 * ccr;
    return { kind: "num", cents: true, q: "Materials are added at the start of the process; conversion costs are incurred evenly. Ending WIP is " + fn(wip) + " units, " + pc + "% complete for conversion. Using the weighted average method, cost per EU is " + fm(dmr, true) + " for direct materials and " + fm(ccr, true) + " for conversion. What is the cost of ending WIP?",
      ans: ans, traps: [{ v: wip * pc / 100 * (dmr + ccr), why: "Applied the conversion % to materials too. Materials are added at the start, so WIP is 100% complete for materials." }, { v: wip * (dmr + ccr), why: "Treated WIP as 100% converted." }, { v: wip * dmr, why: "Left out the conversion costs." }],
      steps: [{ label: "Materials cost in WIP", v: wip * dmr, unit: "$c" }, { label: "Conversion cost in WIP", v: wip * pc / 100 * ccr, unit: "$c" }],
      hints: ["Work out EUs in WIP separately for each cost element.", "DM EUs = WIP × 100%; conversion EUs = WIP × % complete.", "WIP cost = DM EUs × DM rate + CC EUs × CC rate"],
      x: "DM: " + fn(wip) + " × " + fm(dmr, true) + " = " + fm(wip * dmr, true) + ". Conversion: " + fn(wip * pc / 100) + " EUs × " + fm(ccr, true) + " = " + fm(wip * pc / 100 * ccr, true) + ". Ending WIP = <b>" + fm(ans, true) + "</b>." };
  } });
N({ id: "mn2-abspoil", set: "calc", subj: "MA", t: 2, d: 2, src: "2.3", title: "Abnormal spoilage units",
  gen: function (r) {
    var open = ri(r, 2, 6) * 500, start = ri(r, 20, 50) * 1000, end = ri(r, 3, 8) * 500, nr = pick(r, [5, 8, 10]), good = start + open - end - ri(r, 15, 40) * 100;
    var normal = Math.round(good * nr / 100), ab = open + start - good - normal - end; if (ab <= 50) return null;
    return { kind: "num", unit: "n", q: "A process had " + fn(open) + " units in opening WIP and started " + fn(start) + " units. " + fn(good) + " good units were completed and transferred out, and " + fn(end) + " units remain in ending WIP. Normal spoilage is " + nr + "% of good units transferred out. How many units of abnormal spoilage were there?",
      ans: ab, traps: [{ v: ab + normal, why: "That's total spoilage. Deduct the normal spoilage." }, { v: normal, why: "That's the normal spoilage." }, { v: start - good - normal - end, why: "Left out the opening WIP units." }],
      steps: [{ label: "Normal spoilage units", v: normal, unit: "n" }],
      hints: ["Every unit must end up as good output, normal spoilage, abnormal spoilage or ending WIP.", "Normal spoilage = rate × good units.", "Abnormal = opening WIP + started − transferred − normal − ending WIP"],
      x: "Normal = " + nr + "% × " + fn(good) + " = " + fn(normal) + ". Abnormal = " + fn(open) + " + " + fn(start) + " − " + fn(good) + " − " + fn(normal) + " − " + fn(end) + " = <b>" + fn(ab) + "</b> units, expensed as a period loss." };
  } });
N({ id: "mn2-abc", set: "calc", subj: "MA", t: 2, d: 2, src: "2.4", title: "ABC overhead assigned to a product",
  gen: function (r) {
    var acts = [["Set-ups", "set-ups", ri(r, 100, 400), ri(r, 3, 12) * 100], ["Inspections", "inspections", ri(r, 200, 800), ri(r, 1, 6) * 50], ["Material moves", "moves", ri(r, 500, 2000), ri(r, 1, 4) * 20], ["Machining", "machine hours", ri(r, 10, 40) * 1000, ri(r, 1, 5) * 10]];
    var rows = [], ans = 0, vol = 0, prodUse = [];
    acts.forEach(function (a) { var pool = a[2] * a[3], use = Math.max(1, Math.round(a[2] * (0.1 + r() * 0.5))); rows.push([a[0], fm(pool), fn(a[2]) + " " + a[1], fn(use)]); ans += use * a[3]; prodUse.push(use); vol += pool; });
    var share = prodUse[3] / acts[3][2];
    return { kind: "num", q: "A manufacturer uses ABC. Activity cost pools, total driver volumes and Product P's usage:" + tbl(["Activity", "Cost pool", "Total driver volume", "Product P usage"], rows) + "How much overhead is assigned to Product P?",
      ans: ans, traps: [{ v: Math.round(vol * share), why: "Allocated all overhead on machine hours only. That's the traditional single-driver approach." }, { v: Math.round(vol / 4), why: "Split overhead equally across activities instead of by usage." }, { v: ans - prodUse[0] * acts[0][3], why: "Left out the set-up cost." }],
      hints: ["Each activity has its own rate.", "Activity rate = cost pool ÷ total driver volume; assign rate × product usage.", "Overhead = Σ (rate × usage)"],
      x: acts.map(function (a, i) { return a[0] + ": " + fm(a[3]) + " × " + fn(prodUse[i]) + " = " + fm(a[3] * prodUse[i]); }).join("; ") + ". Total = <b>" + fm(ans) + "</b>." };
  } });
