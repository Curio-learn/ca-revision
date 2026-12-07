// ===== CAF304 · Topic 3: Decision making =====
SUBJ = "MA";

// ---------- 3.1 CVP analysis ----------
C("ma3-01", 3, 1, "3.1", "Contribution margin per unit is:",
  ["Selling price minus all variable costs per unit, manufacturing and non-manufacturing", "Selling price minus variable manufacturing costs only", "Selling price minus full absorption cost per unit", "Sales revenue minus fixed costs"],
  "All variable costs, including variable selling and admin costs, are deducted to get contribution. Fixed costs are excluded.");
C("ma3-02", 3, 1, "3.1", "Which is NOT an assumption of CVP analysis?",
  ["Profit is measured on an absorption costing basis", "Costs can be split into fixed and variable elements", "The sales mix is constant", "Revenues and costs are linear within the relevant range"],
  "CVP assumes profit is determined on a marginal (variable) costing basis, not absorption. Other assumptions: volume is the only driver, single product or constant mix, linear relationships, relevant range only, short term, and everything produced is sold.");
C("ma3-03", 3, 2, "3.1", "When calculating break-even units, CA ANZ says you should:",
  ["Always round up to the next whole unit", "Round to the nearest whole unit", "Always round down to the previous whole unit", "Leave the answer to two decimal places"],
  "You can't sell part of a unit, and rounding down would leave the business short of break-even, so always round up.");
C("ma3-04", 3, 2, "3.1", "A company replaces commission-based sales pay with fixed salaries. Other things equal, this will:",
  ["Increase operating leverage and raise the break-even point", "Decrease operating leverage and lower the break-even point", "Increase operating leverage and lower the break-even point", "Leave operating leverage unchanged"],
  "Swapping variable for fixed costs raises fixed costs and the contribution margin per unit; break-even (F ÷ CM) usually rises and profit becomes more sensitive to volume (higher DOL). The readings' example shows the reverse change lowering DOL from 2.0 to 1.67.");
C("ma3-05", 3, 2, "3.1", "A degree of operating leverage of 3.0 means that a 10% increase in sales volume will increase operating profit by about:",
  ["30%", "3%", "10%", "13%"],
  "DOL = contribution margin ÷ operating profit. % change in profit ≈ DOL × % change in sales = 3 × 10% = 30%.");
C("ma3-06", 3, 2, "3.1", "A larger margin of safety indicates:",
  ["Lower operating risk, as sales can fall further before losses occur", "Higher operating leverage and greater profit volatility", "That the business is operating below break-even", "That fixed costs are a larger share of total costs"],
  "Margin of safety measures how far expected sales can fall before break-even. A larger margin means lower risk. It is often used alongside sensitivity analysis.");
C("ma3-07", 3, 2, "3.1", "In a multi-product business, if the sales mix shifts towards products with LOWER contribution margins, the break-even point will:",
  ["Increase", "Decrease", "Stay the same", "Fall to zero"],
  "The weighted average contribution margin falls, so more units (or dollars) are needed to cover the same fixed costs. CVP assumes a constant mix for this reason.");
C("ma3-08", 3, 2, "3.1", "When a single resource is in short supply, products should be ranked by:",
  ["Contribution per unit of the limiting factor", "Contribution margin per unit", "Contribution margin ratio", "Selling price per unit"],
  "With one constraint, maximise contribution per unit of the scarce resource (e.g. per machine hour). Ranking by CM per unit can give the wrong mix. With more than one constraint, linear programming is needed (out of scope).");
C("ma3-09", 3, 2, "3.1", "Sensitivity analysis differs from trend analysis in that sensitivity analysis:",
  ["Examines discrete, short-term changes in individual assumptions", "Looks at sustained changes in prices and costs over time", "Is used only for multi-product businesses", "Requires historical data over several years"],
  "Sensitivity analysis tests one-off 'what if' changes to single variables. Trend analysis looks at sustained or anticipated changes over time, such as ongoing price pressure or rising input costs.");
C("ma3-10", 3, 1, "3.1", "The contribution margin format income statement classifies costs by:",
  ["Behaviour (variable vs fixed)", "Function (manufacturing vs selling)", "Traceability (direct vs indirect)", "Controllability (controllable vs not)"],
  "The contribution format separates variable from fixed costs. The traditional format classifies costs by function (COGS, selling, admin).");

// ---------- 3.2 Relevant costs ----------
C("ma3-20", 3, 1, "3.2", "For a cost to be relevant to a decision, it must be:",
  ["Future and differential between alternatives", "Recorded in the accounting system", "Fixed and avoidable", "Historical and verifiable"],
  "Relevant costs (and revenues) are future amounts that differ between the alternatives. Past (sunk) costs and costs that are the same under every option are irrelevant.");
C("ma3-21", 3, 1, "3.2", "$120,000 has already been spent developing software. Management must decide whether to launch it. The $120,000 is:",
  ["A sunk cost and irrelevant to the decision", "A relevant cost because it was large", "An opportunity cost of launching", "Relevant only if the launch makes a loss"],
  "Sunk costs can't be changed by any future decision. Letting them influence the choice is the sunk cost fallacy. Compare only future revenues and costs.");
C("ma3-22", 3, 2, "3.2", "An opportunity cost is:",
  ["The benefit forgone by choosing one option over the next best alternative", "A cost already paid that cannot be recovered", "An allocated fixed overhead that will not change", "A cash payment to an external supplier"],
  "Opportunity costs involve no cash outlay and aren't recorded in the accounts, but they are relevant, especially when capacity is constrained.");
C("ma3-23", 3, 2, "3.2", "A firm with spare capacity receives a one-off special order. Which cost is IRRELEVANT?",
  ["Allocated fixed manufacturing overhead", "Direct materials for the order", "Variable manufacturing overhead", "A one-off set-up cost for the order"],
  "With spare capacity, allocated fixed overhead is incurred anyway. Materials, variable overhead and order-specific fixed costs (set-up, programming) change because of the order and are relevant.");
C("ma3-24", 3, 2, "3.2", "When capacity is FULLY used, the lowest acceptable price for a special order is:",
  ["Relevant costs plus the contribution forgone on displaced sales", "Variable costs only", "Full absorption cost per unit", "Relevant costs only, ignoring displaced sales"],
  "If the order displaces existing sales, the lost contribution is an opportunity cost and must be covered. Lowest acceptable price = relevant costs + opportunity cost.");
C("ma3-25", 3, 2, "3.2", "Operators are on fixed annual salaries, with no overtime needed, and there is spare capacity. For a special order, direct labour is:",
  ["Irrelevant, because no extra labour cost is incurred", "Relevant, because it is a direct cost", "Relevant, because labour is always variable", "An opportunity cost of the order"],
  "Relevance depends on whether the cost changes. Fixed salaries are paid either way, so labour is irrelevant here, even though it's a direct product cost.");
C("ma3-26", 3, 2, "3.2", "In a decision to drop a product line, which costs are relevant?",
  ["Lost contribution and the fixed costs that would be avoided", "All fixed costs allocated to the product line", "Head office costs allocated to the line", "The product line's share of company-wide depreciation"],
  "Compare the contribution lost with the avoidable fixed costs saved (plus any effect on other products or released capacity). Allocated, unavoidable fixed costs continue regardless and are irrelevant.");
C("ma3-27", 3, 2, "3.2", "A segment reports an operating loss after allocated costs, but its segment margin (contribution less avoidable fixed costs) is positive. Dropping it, with no other effects, would:",
  ["Reduce company profit by the amount of the segment margin", "Increase company profit by the amount of the reported loss", "Have no effect on company profit", "Increase company profit by the amount of allocated costs"],
  "If the segment margin is positive, the segment is covering its avoidable costs and contributing to common costs. Dropping it loses that margin; the unavoidable allocated costs stay.");
C("ma3-28", 3, 2, "3.2", "In a make-or-buy decision, which item is relevant to the 'make' option?",
  ["Fixed overhead that would be eliminated if production stopped", "Depreciation on machinery already purchased", "Allocated head office costs", "The historical cost of materials already in inventory with no other use"],
  "Relevant make costs are variable production costs plus avoidable fixed costs. Sunk costs (machinery already bought, materials with no alternative use) and unavoidable allocations are irrelevant.");
C("ma3-29", 3, 2, "3.2", "Outsourcing a component would free capacity to make a product with $300,000 of contribution. In the make-or-buy analysis, this $300,000 is:",
  ["An opportunity cost of making (a benefit of buying)", "Irrelevant because it relates to a different product", "A sunk cost", "Only relevant if the supplier is cheaper"],
  "Released capacity that can earn contribution elsewhere is relevant. In the readings' example it turns a $140,000 cost disadvantage of buying into a $160,000 net benefit of outsourcing.");
C("ma3-30", 3, 2, "3.2", "Why does the readings warn against 'unitising' fixed costs in decision-making?",
  ["Fixed costs per unit look variable, so managers may wrongly treat them as relevant", "Unit costs are not allowed under IFRS", "It makes fixed costs disappear from the analysis", "It always understates product costs"],
  "Spreading fixed costs over units makes them look like they change with volume. Managers then reject options because the price doesn't 'cover' full unit cost, even when the incremental contribution is positive.");
C("ma3-31", 3, 1, "3.2", "Which is a QUALITATIVE factor in a special order decision?",
  ["Risk that regular customers will expect the same discount", "The incremental contribution of the order", "The order's direct materials cost", "Whether there is spare capacity"],
  "Pricing expectations, quality, reputation and customer relationships are qualitative. Contribution, materials cost and capacity are quantitative inputs.");
C("ma3-32", 3, 2, "3.2", "A manufacturer keeps making a component in-house despite a cheaper supplier quote, to protect quality and just-in-time supply. This shows:",
  ["Qualitative factors can outweigh the quantitative result", "The supplier quote was a sunk cost", "The in-house cost must have been understated", "Relevant costing does not apply to components"],
  "The readings give exactly this example: strategic factors such as quality control and supply reliability can justify a decision the numbers alone wouldn't support.");

// ---------- 3.3 Pricing ----------
C("ma3-40", 3, 1, "3.3", "The 'three Cs' that drive price-setting are:",
  ["Customers, competitors and costs", "Capacity, costs and capital", "Customers, channels and campaigns", "Competition, compliance and costs"],
  "Customers (willingness to pay, demand), competitors (their offerings and prices) and costs (must be covered long term). Other influences include time horizon, supply constraints, corporate strategy, regulation and customer psychology.");
C("ma3-41", 3, 1, "3.3", "Demand for a product falls sharply after a small price increase. The product is:",
  ["Price-elastic", "Price-inelastic", "A Giffen good", "Perfectly inelastic"],
  "Elasticity measures responsiveness of demand to price. Large response to a small change = elastic; little response = inelastic.");
C("ma3-42", 3, 2, "3.3", "Launching a new product at a high price to capture early adopters, then cutting price as competitors enter, is:",
  ["Price skimming", "Penetration pricing", "Predatory pricing", "Target pricing"],
  "Skimming charges a premium at launch (e.g. Tesla Model S) and lowers price over time. Penetration sets a low launch price to win share (e.g. introductory airfares on a new route).");
C("ma3-43", 3, 2, "3.3", "Penetration pricing becomes illegal predatory pricing when:",
  ["The low price is designed to drive competitors out of the market", "The price is below the competitor's price", "The product is sold below full absorption cost", "The price is lowered during the growth stage"],
  "Low introductory prices to encourage trial are legitimate. Pricing well below commercial levels to force competitors out, then raising prices, is predatory pricing.");
C("ma3-44", 3, 2, "3.3", "According to the readings, most of a product's costs are locked in during which lifecycle stage?",
  ["Development", "Introduction", "Growth", "Maturity"],
  "Once design and the production process are set, materials and processes are hard to change, so the development stage is critical for cost management.");
C("ma3-45", 3, 2, "3.3", "In the decline stage, a remaining producer may be able to RAISE prices because:",
  ["Fewer competitors remain and the remaining customers are loyal", "Demand for the product is growing again", "Costs fall sharply as volume declines", "Regulators require higher prices"],
  "The readings' example: Fujifilm raised film prices 20–25% after Kodak exited, because enthusiasts had few alternatives.");
C("ma3-46", 3, 2, "3.3", "A small number of dominant firms with interdependent pricing and high entry barriers describes:",
  ["Oligopoly", "Monopoly", "Perfect competition", "Monopolistic competition"],
  "Oligopoly: few dominant firms, interdependent pricing (e.g. Australian supermarkets). Monopoly: single firm. Perfect competition: many firms, identical products, price takers. Monopolistic competition: many firms differentiating through branding.");
C("ma3-47", 3, 1, "3.3", "Many fast-food outlets competing through menu variety and branding, with low entry barriers, is an example of:",
  ["Monopolistic competition", "Oligopoly", "Perfect competition", "Monopoly"],
  "Many firms with differentiated products and low barriers is monopolistic competition; firms have some pricing discretion.");
C("ma3-48", 3, 2, "3.3", "Pricing based on manufacturing (absorption) cost needs a ______ mark-up than pricing based on full cost, to earn the same profit.",
  ["Higher", "Lower", "Identical", "Negative"],
  "Manufacturing cost is only part of full cost, so the mark-up must also cover selling and admin costs as well as profit.");
C("ma3-49", 3, 2, "3.3", "Which statement about mark-up and margin is correct?",
  ["Mark-up is based on cost; margin is based on selling price", "Mark-up and margin percentages are always equal", "Margin is based on cost; mark-up is based on selling price", "A 50% mark-up gives a 50% margin"],
  "Mark-up % = (price − cost) ÷ cost. Margin % = (price − cost) ÷ price. The dollar profit is the same, but a 50% mark-up gives only a 33.3% margin.");
C("ma3-50", 3, 2, "3.3", "Airlines charging less for tickets booked well in advance is an example of:",
  ["Demand-based pricing using customer segmentation", "Cost-plus pricing", "Predatory pricing", "Target ROI pricing"],
  "Demand-based (value-oriented) pricing segments customers by willingness to pay. It suits industries with high fixed capacity costs, distinct segments and perishable capacity (airlines, hotels).");
C("ma3-51", 3, 2, "3.3", "Charging extra for checked luggage, in-flight meals and seat selection is:",
  ["Value chain pricing", "Price skimming", "Target sales pricing", "Penetration pricing"],
  "Value chain pricing breaks a product into elements: a basic product at a base price, with value-adding options for extra cost.");
C("ma3-52", 3, 2, "3.3", "In target pricing, the target cost is found by:",
  ["Subtracting the required margin from the target price", "Adding a mark-up to the current product cost", "Dividing fixed costs by expected volume", "Adding the competitor's margin to our cost"],
  "Target cost = target price − required margin. Cost analysis and value engineering then work to achieve it. Target pricing suits high-capital industries such as vehicle manufacturing.");
C("ma3-53", 3, 2, "3.3", "Short-term pricing decisions, such as a one-off order using spare capacity, should focus mainly on:",
  ["Costs that vary in the short term, typically variable costs", "Full cost including allocated head office overheads", "Historical costs from last year's financial statements", "The highest price the market has ever paid"],
  "In the short term, capacity and cost structures can't change, so short-term pricing focuses on variable (relevant) costs. Long-term pricing must recover all costs.");
C("ma3-54", 3, 1, "3.3", "An agreement between competitors to set the prices of their common products is:",
  ["Price-fixing", "Predatory pricing", "Penetration pricing", "Value chain pricing"],
  "Price-fixing (collusion between competitors) is illegal under competition law in Australia and New Zealand.");

// ---------- 3.4 Financial analysis ----------
C("ma3-60", 3, 1, "3.4", "Which ratio is most relevant to a trade creditor assessing whether a customer can pay its bills in the next few months?",
  ["Quick ratio", "Price-earnings ratio", "Return on equity", "Dividend payout ratio"],
  "Creditors focus on short-term liquidity and cash flow. The quick ratio measures liquid assets against current liabilities. P/E, ROE and payout ratios interest investors.");
C("ma3-61", 3, 1, "3.4", "The quick ratio differs from the current ratio mainly because it excludes:",
  ["Inventory (and other current assets not readily converted to cash)", "Cash and cash equivalents", "Trade receivables", "Current liabilities"],
  "CA ANZ's quick ratio = (cash and equivalents + short-term investments + trade and other receivables) ÷ current liabilities.");
C("ma3-62", 3, 2, "3.4", "CA ANZ's formula for return on assets (ROA) uses which numerator?",
  ["EBIT", "Net profit after tax", "Operating cash flow", "Gross profit"],
  "ROA = EBIT ÷ average total assets × 100. EBIT shows the return generated by the assets regardless of how they are financed. Use the CA ANZ formula in the exam.");
C("ma3-63", 3, 2, "3.4", "CA ANZ calculates the debt-to-equity ratio as:",
  ["Total liabilities ÷ shareholders' equity", "Long-term borrowings ÷ shareholders' equity", "Total liabilities ÷ total assets", "Interest-bearing debt ÷ total capital"],
  "Use total liabilities ÷ shareholders' equity unless told otherwise. Total liabilities ÷ total assets is the debt ratio.");
C("ma3-64", 3, 2, "3.4", "Inventory turnover uses cost of goods sold rather than sales because:",
  ["Inventory is recorded at cost, whereas sales are at selling price", "Sales figures are not disclosed in the financial statements", "COGS is always larger than sales", "Accounting standards require it"],
  "Using COGS keeps numerator and denominator on the same (cost) basis.");
C("ma3-65", 3, 2, "3.4", "A rising receivables days figure most likely indicates:",
  ["Customers are taking longer to pay", "Credit policy has become more restrictive", "Inventory is selling more quickly", "The business is paying suppliers faster"],
  "More receivables days means slower collection: possible billing delays, weak follow-up or poor credit assessment. Very low receivables days may mean overly restrictive credit.");
C("ma3-66", 3, 2, "3.4", "An increase in payables days could indicate:",
  ["Either better use of supplier credit or cash flow difficulties", "Only that the business is in financial distress", "Only that the business is managing cash well", "That receivables are being collected faster"],
  "The readings stress both interpretations: holding cash longer at no extra cost, or delaying payment because of liquidity problems (risking supplier relationships and lost discounts).");
C("ma3-67", 3, 2, "3.4", "Working capital days (the cash conversion cycle) is calculated as:",
  ["Receivables days + inventory days − payables days", "Receivables days + payables days − inventory days", "Inventory days − receivables days + payables days", "Current assets − current liabilities"],
  "Cash is tied up while inventory is held and receivables are collected, offset by the credit taken from suppliers.");
C("ma3-68", 3, 2, "3.4", "A business can report a high ROE that partly reflects:",
  ["Heavy reliance on debt, which also increases financial risk", "Low leverage and a conservative capital structure", "A high current ratio", "High dividend payments"],
  "Leverage magnifies ROE. The readings warn ROE should be read alongside leverage and solvency measures.");
C("ma3-69", 3, 2, "3.4", "Which is a LIMITATION of ratio analysis listed in the readings?",
  ["Ratios are based on historical information and can't by themselves predict the future", "Ratios cannot compare businesses of different sizes", "Ratios can only be calculated by management", "Ratios ignore the statement of financial position"],
  "Limitations include inconsistent formulas, oversimplification, summarised data, differing accounting policies, historical data affected by inflation, and past performance not guaranteeing the future. Comparing entities of different sizes is a benefit of ratios.");
C("ma3-70", 3, 1, "3.4", "Expressing each expense as a percentage of sales is:",
  ["Vertical analysis", "Horizontal (trend) analysis", "Benchmarking", "Ratio analysis of liquidity"],
  "Vertical analysis expresses each item as a percentage of a base figure (sales, or total assets). Horizontal (trend) analysis compares the same items over several periods.");
C("ma3-71", 3, 2, "3.4", "Permanent (core) working capital should generally be financed with:",
  ["Long-term funding", "Short-term funding", "Trade credit only", "Bank overdrafts"],
  "Permanent working capital is needed continuously, so it's matched with long-term funding. Temporary (seasonal) working capital is financed short term.");
C("ma3-72", 3, 2, "3.4", "Which is an example of EXCESSIVE working capital management?",
  ["Stopping supplier payments or stretching them beyond agreed terms", "Invoicing promptly when goods are delivered", "Using an aged receivables report to chase overdue accounts", "Matching invoices to purchase orders before payment"],
  "Over-aggressive actions (no inventory, cash-only sales, not paying suppliers) disrupt operations: lost sales or suppliers stopping supply. The others are sound practices.");
C("ma3-73", 3, 2, "3.4", "The three categories of inventory cost that inventory management tries to balance are:",
  ["Ordering, carrying and stock-out costs", "Purchase, storage and disposal costs", "Fixed, variable and mixed costs", "Direct, indirect and period costs"],
  "Ordering costs (placing and receiving orders), carrying costs (storage, insurance, financing, obsolescence) and stock-out costs (lost sales, disruption). The aim is to minimise their total.");
C("ma3-74", 3, 2, "3.4", "CA ANZ's free cash flow formula is:",
  ["Net cash from operating activities − dividends paid − payments for PP&E", "Net profit + depreciation − capital expenditure", "Operating cash flow − interest − tax", "EBIT − capital expenditure − change in working capital"],
  "Use the formula in the readings and the formula sheet: OCF − dividends paid − PP&E payments. Other definitions exist, but the exam uses this one.");

// ---------- Topic 3 generated calculations ----------
N({ id: "mn3-beu", set: "calc", subj: "MA", t: 3, d: 1, src: "3.1", title: "Break-even in units",
  gen: function (r) {
    var p = ri(r, 20, 120), vc = Math.round(p * (0.4 + r() * 0.35)), vsa = ri(r, 1, 4), F = ri(r, 50, 600) * 1000;
    var cm = p - vc - vsa; if (cm <= 2) return null; var ans = Math.ceil(F / cm);
    return { kind: "num", unit: "n", q: "A product sells for " + fm(p) + ". Variable manufacturing cost is " + fm(vc) + " per unit and variable selling cost " + fm(vsa) + " per unit. Annual fixed costs are " + fm(F) + ". What is the break-even point in units?",
      ans: ans, traps: [{ v: Math.ceil(F / (p - vc)), why: "Left out the variable selling cost. Contribution deducts ALL variable costs." }, { v: Math.ceil(F / p), why: "Divided by selling price, not contribution margin." }, { v: Math.ceil(F / vc), why: "Divided by variable cost." }],
      steps: [{ label: "Contribution margin per unit", v: cm, unit: "$c" }],
      hints: ["Break-even is where total contribution exactly covers fixed costs.", "CM per unit = price − all variable costs per unit.", "BE units = F ÷ CM per unit (round up)"],
      x: "CM = " + fm(p) + " − " + fm(vc) + " − " + fm(vsa) + " = " + fm(cm) + ". BE = " + fm(F) + " ÷ " + fm(cm) + " = " + (F / cm).toFixed(2) + ", rounded up to <b>" + fn(ans) + "</b> units." };
  } });
N({ id: "mn3-bed", set: "calc", subj: "MA", t: 3, d: 1, src: "3.1", title: "Break-even in dollars",
  gen: function (r) {
    var cmr = pick(r, [20, 25, 30, 35, 40, 45, 50, 60]), F = ri(r, 40, 900) * 1000, ans = F / (cmr / 100);
    return { kind: "num", q: "A retailer's contribution margin ratio is " + cmr + "% and its fixed costs are " + fm(F) + " a year. What sales revenue is needed to break even?",
      ans: ans, traps: [{ v: F / (1 - cmr / 100), why: "Divided by the variable cost ratio instead of the CM ratio." }, { v: F * (1 + cmr / 100), why: "Added a mark-up to fixed costs." }, { v: F * cmr / 100, why: "Multiplied by the CM ratio instead of dividing." }],
      hints: ["Each dollar of sales contributes the CM ratio towards fixed costs.", "BE $ = fixed costs ÷ CM ratio.", "BE $ = F ÷ CMR"],
      x: "BE $ = " + fm(F) + " ÷ " + cmr + "% = <b>" + fm(ans) + "</b>." };
  } });
N({ id: "mn3-tp", set: "calc", subj: "MA", t: 3, d: 2, src: "3.1", title: "Units for an after-tax target profit",
  gen: function (r) {
    var p = ri(r, 30, 200), vc = Math.round(p * (0.4 + r() * 0.3)), F = ri(r, 100, 900) * 1000, tax = 30, at = ri(r, 7, 70) * 10000;
    var cm = p - vc, bt = at / 0.7, ans = Math.ceil((F + bt) / cm);
    return { kind: "num", unit: "n", q: "A company sells a product for " + fm(p) + " with variable costs of " + fm(vc) + " per unit. Fixed costs are " + fm(F) + ". The tax rate is " + tax + "%. How many units must be sold to earn a profit AFTER tax of " + fm(at) + "?",
      ans: ans, traps: [{ v: Math.ceil((F + at) / cm), why: "Used the after-tax profit directly. Gross it up: ÷ (1 − tax rate)." }, { v: Math.ceil((F + at * 1.3) / cm), why: "Grossed up by × 1.3 instead of ÷ 0.7." }, { v: Math.ceil(F / cm), why: "That's break-even; the target profit was left out." }],
      steps: [{ label: "Required profit before tax", v: bt, unit: "$" }, { label: "CM per unit", v: cm, unit: "$" }],
      hints: ["Convert the after-tax target to a before-tax profit first.", "Before-tax profit = after-tax ÷ (1 − tax rate).", "Units = (F + before-tax profit) ÷ CM (round up)"],
      x: "Before-tax profit = " + fm(at) + " ÷ 0.70 = " + fm(bt) + ". CM = " + fm(cm) + ". Units = (" + fm(F) + " + " + fm(bt) + ") ÷ " + fm(cm) + " = " + ((F + bt) / cm).toFixed(2) + " → <b>" + fn(ans) + "</b>." };
  } });
N({ id: "mn3-mos", set: "calc", subj: "MA", t: 3, d: 1, src: "3.1", title: "Margin of safety %",
  gen: function (r) {
    var p = ri(r, 20, 100), cm = Math.round(p * (0.2 + r() * 0.4)), F = ri(r, 40, 400) * 1000, be = Math.ceil(F / cm), exp_ = Math.round(be * (1.1 + r() * 0.6) / 100) * 100; if (exp_ <= be) return null;
    var ans = (exp_ - be) / exp_ * 100;
    return { kind: "num", unit: "%", dp: 1, q: "A product sells for " + fm(p) + " with a contribution margin of " + fm(cm) + " per unit. Fixed costs are " + fm(F) + ". Expected sales are " + fn(exp_) + " units. What is the margin of safety as a percentage of expected sales? (one decimal place)",
      ans: ans, traps: [{ v: (exp_ - be) / be * 100, why: "Divided by break-even sales. The margin of safety % uses expected sales as the base." }, { v: be / exp_ * 100, why: "That's break-even as a % of expected sales, not the margin of safety." }, { v: cm / p * 100, why: "That's the CM ratio." }],
      steps: [{ label: "Break-even units", v: be, unit: "n" }],
      hints: ["Margin of safety is how far sales can fall before you reach break-even.", "BE = F ÷ CM (round up). MOS units = expected − BE.", "MOS % = (expected − BE) ÷ expected × 100"],
      x: "BE = " + fm(F) + " ÷ " + fm(cm) + " → " + fn(be) + " units. MOS = " + fn(exp_ - be) + " units. MOS % = " + fn(exp_ - be) + " ÷ " + fn(exp_) + " = <b>" + ans.toFixed(1) + "%</b>." };
  } });
N({ id: "mn3-dol", set: "calc", subj: "MA", t: 3, d: 2, src: "3.1", title: "Degree of operating leverage",
  gen: function (r) {
    var S_ = ri(r, 50, 400) * 10000, vcr = 0.4 + r() * 0.3, VC = Math.round(S_ * vcr / 1000) * 1000, CM = S_ - VC, F = Math.round(CM * (0.4 + r() * 0.45) / 1000) * 1000, OP = CM - F;
    var ans = CM / OP, chg = pick(r, [5, 8, 10, 12, 15]);
    return { kind: "num", unit: "x", dp: 2, q: "Sales " + fm(S_) + ", variable costs " + fm(VC) + ", fixed costs " + fm(F) + ". What is the degree of operating leverage? (two decimal places)",
      ans: ans, traps: [{ v: S_ / OP, why: "Used sales instead of contribution margin in the numerator." }, { v: OP / CM, why: "Inverted the ratio." }, { v: CM / F, why: "Divided by fixed costs instead of operating profit." }],
      steps: [{ label: "Contribution margin", v: CM, unit: "$" }, { label: "Operating profit", v: OP, unit: "$" }],
      hints: ["DOL measures how sensitive profit is to a change in sales.", "Contribution = sales − variable costs; profit = contribution − fixed costs.", "DOL = contribution margin ÷ operating profit"],
      x: "CM = " + fm(CM) + "; OP = " + fm(OP) + ". DOL = <b>" + ans.toFixed(2) + "</b>. A " + chg + "% rise in sales would lift profit by about " + (ans * chg).toFixed(1) + "%." };
  } });
N({ id: "mn3-wacm", set: "calc", subj: "MA", t: 3, d: 3, src: "3.1", title: "Multi-product break-even (sales mix)",
  gen: function (r) {
    var a = ri(r, 2, 5), b = 1, pa = ri(r, 40, 160), pb = ri(r, 60, 260), cma = Math.round(pa * (0.2 + r() * 0.3)), cmb = Math.round(pb * (0.2 + r() * 0.3)), F = ri(r, 10, 90) * 100000;
    var batch = a * cma + b * cmb, nb = Math.ceil(F / batch), ans = nb * a;
    return { kind: "num", unit: "n", q: "A firm sells two products in a constant mix of " + a + " units of X for every 1 unit of Y. X: price " + fm(pa) + ", CM " + fm(cma) + ". Y: price " + fm(pb) + ", CM " + fm(cmb) + ". Fixed costs are " + fm(F) + ". How many units of X must be sold to break even? (round batches up)",
      ans: ans, traps: [{ v: nb, why: "That's the number of batches. Multiply by X's share of each batch." }, { v: Math.ceil(F / cma), why: "Ignored the sales mix: treated X as the only product." }, { v: Math.round(Math.ceil(F / ((cma + cmb) / 2)) * a / (a + 1)), why: "Used a simple average CM instead of weighting by the mix." }],
      steps: [{ label: "Contribution per batch", v: batch, unit: "$" }, { label: "Break-even batches", v: nb, unit: "n" }],
      hints: ["Think in standard batches of the sales mix.", "Batch CM = " + a + " × CM(X) + 1 × CM(Y). BE batches = F ÷ batch CM.", "Units of X = BE batches × " + a],
      x: "Batch CM = " + a + " × " + fm(cma) + " + " + fm(cmb) + " = " + fm(batch) + ". BE batches = " + fm(F) + " ÷ " + fm(batch) + " → " + fn(nb) + ". Units of X = " + fn(nb) + " × " + a + " = <b>" + fn(ans) + "</b>." };
  } });
N({ id: "mn3-lim", set: "calc", subj: "MA", t: 3, d: 3, src: "3.1", title: "Optimal mix with one limiting factor",
  gen: function (r) {
    var P = [{ n: "Standard", cm: ri(r, 20, 40), h: ri(r, 1, 3), d: ri(r, 6, 12) * 100 }, { n: "Advanced", cm: ri(r, 30, 60), h: ri(r, 2, 4), d: ri(r, 3, 8) * 100 }, { n: "Premier", cm: ri(r, 45, 90), h: ri(r, 2, 5), d: ri(r, 2, 6) * 100 }];
    P.forEach(function (p) { p.r = p.cm / p.h; }); var rs = P.map(function (p) { return p.r; }); if (new Set(rs).size < 3) return null;
    var need = P.reduce(function (s, p) { return s + p.h * p.d; }, 0), H = Math.round(need * (0.5 + r() * 0.3) / 100) * 100;
    var ord = P.slice().sort(function (x, y) { return y.r - x.r; }), left = H, tot = 0;
    ord.forEach(function (p) { var u = Math.min(p.d, Math.floor(left / p.h)); tot += u * p.cm; left -= u * p.h; });
    var ord2 = P.slice().sort(function (x, y) { return y.cm - x.cm; }), l2 = H, t2 = 0; ord2.forEach(function (p) { var u = Math.min(p.d, Math.floor(l2 / p.h)); t2 += u * p.cm; l2 -= u * p.h; });
    if (Math.abs(t2 - tot) < 0.03 * tot) return null;
    var full = P.reduce(function (s, p) { return s + p.cm * p.d; }, 0);
    return { kind: "num", q: "Machine hours are limited to " + fn(H) + " this month." + tbl(["Product", "CM per unit", "Machine hours per unit", "Demand (units)"], P.map(function (p) { return [p.n, fm(p.cm), p.h, fn(p.d)]; })) + "What is the maximum total contribution achievable?",
      ans: tot, traps: [{ v: t2, why: "Ranked by contribution per unit. With a constraint, rank by contribution per machine hour." }, { v: full, why: "Ignored the machine-hour limit and assumed all demand can be met." }, { v: Math.round(H * Math.max.apply(null, rs)), why: "Assumed every hour can go to the top-ranked product, ignoring its demand limit." }],
      hints: ["Rank products by contribution per unit of the scarce resource.", "CM per machine hour = CM ÷ hours per unit. Fill demand in ranking order until hours run out.", "Total = Σ units made × CM"],
      x: "CM per hour: " + P.map(function (p) { return p.n + " " + fm(p.r, true); }).join(", ") + ". Produce in order " + ord.map(function (p) { return p.n; }).join(" → ") + " until " + fn(H) + " hours are used. Total contribution = <b>" + fm(tot) + "</b>." };
  } });
N({ id: "mn3-spec", set: "calc", subj: "MA", t: 3, d: 2, src: "3.2", title: "Special order: lowest acceptable price",
  gen: function (r) {
    var dm = ri(r, 20, 80), dl = ri(r, 10, 40), voh = ri(r, 4, 20), foh = ri(r, 10, 40), q = ri(r, 2, 10) * 500, setup = ri(r, 0, 4) * 2500, salaried = r() < 0.5;
    var rel = dm + voh + (salaried ? 0 : dl) + setup / q;
    var lab = salaried ? "Direct labour is paid as fixed salaries and no overtime is needed." : "Direct labour is paid per hour worked.";
    return { kind: "num", cents: true, q: "A manufacturer with ample spare capacity is offered a one-off order for " + fn(q) + " units. Normal cost per unit: direct materials " + fm(dm) + ", direct labour " + fm(dl) + ", variable overhead " + fm(voh) + ", allocated fixed overhead " + fm(foh) + ". " + lab + (setup ? " The order needs a one-off set-up costing " + fm(setup) + "." : " No extra fixed costs are needed.") + " What is the lowest acceptable price per unit?",
      ans: rel, traps: [{ v: rel + foh, why: "Included allocated fixed overhead. With spare capacity it's incurred anyway." }, { v: salaried ? rel + dl : rel - dl, why: salaried ? "Included salaried labour. It doesn't change, so it's irrelevant." : "Left out hourly labour, which is a genuine incremental cost." }, { v: setup ? rel - setup / q : rel + 5, why: setup ? "Left out the order-specific set-up cost." : "Added a margin; the lowest acceptable price just covers relevant costs." }],
      hints: ["Include only costs that change because the order is accepted.", "Spare capacity → no opportunity cost; allocated fixed overhead is irrelevant.", "Price = relevant variable costs + order-specific fixed costs ÷ units"],
      x: "Relevant: materials " + fm(dm) + ", variable overhead " + fm(voh) + (salaried ? "" : ", hourly labour " + fm(dl)) + (setup ? ", set-up " + fm(setup) + " ÷ " + fn(q) + " = " + fm(setup / q, true) : "") + ". Lowest price = <b>" + fm(rel, true) + "</b>." + (salaried ? " Salaried labour and allocated fixed overhead are irrelevant." : " Allocated fixed overhead is irrelevant.") };
  } });
N({ id: "mn3-specfull", set: "calc", subj: "MA", t: 3, d: 3, src: "3.2", title: "Special order at full capacity",
  gen: function (r) {
    var vc = ri(r, 20, 60), p = vc + ri(r, 10, 40), q = ri(r, 2, 8) * 500;
    var ans = vc + (p - vc);
    var off = Math.round((vc + (p - vc) * 0.5));
    return { kind: "num", cents: true, q: "A firm is at full capacity. Its normal product sells for " + fm(p) + " with variable costs of " + fm(vc) + " per unit. A customer wants a one-off order of " + fn(q) + " units, which would displace the same number of normal sales. Variable cost per unit on the order is the same. What is the lowest acceptable price per unit for the order?",
      ans: ans, traps: [{ v: vc, why: "Ignored the contribution lost on displaced sales (the opportunity cost)." }, { v: p - vc, why: "That's the lost contribution alone; add the variable cost." }, { v: off, why: "Included only half the displaced contribution." }],
      hints: ["At full capacity, accepting the order means giving up normal sales.", "Opportunity cost per unit = contribution lost on each displaced sale.", "Price = variable cost + lost contribution"],
      x: "Variable cost " + fm(vc) + " + lost contribution (" + fm(p) + " − " + fm(vc) + ") = <b>" + fm(ans, true) + "</b>, i.e. the normal selling price. Anything less makes the firm worse off." };
  } });
N({ id: "mn3-mob", set: "calc", subj: "MA", t: 3, d: 2, src: "3.2", title: "Make or buy: annual cost difference",
  gen: function (r) {
    var q = ri(r, 10, 80) * 1000, dm = ri(r, 3, 12), dl = ri(r, 2, 8), voh = ri(r, 1, 4), fohu = ri(r, 2, 6), avoid = Math.round(q * fohu * (0.2 + r() * 0.5) / 1000) * 1000, buy = dm + dl + voh + ri(r, 1, 5);
    var make = (dm + dl + voh) * q + avoid, ans = buy * q - make; if (Math.abs(ans) < 2000) return null;
    return { kind: "num", allowNeg: true, q: "A company makes " + fn(q) + " brackets a year. Unit costs: materials " + fm(dm) + ", labour " + fm(dl) + ", variable overhead " + fm(voh) + ", allocated fixed overhead " + fm(fohu) + ". If it buys the bracket at " + fm(buy) + " each, " + fm(avoid) + " of fixed overhead would be avoided; the rest continues. By how much would annual costs rise if it buys? (negative = buying saves money)",
      ans: ans, traps: [{ v: buy * q - (dm + dl + voh + fohu) * q, why: "Treated all allocated fixed overhead as avoidable." }, { v: buy * q - (dm + dl + voh) * q, why: "Ignored the avoidable fixed overhead." }, { v: -ans, why: "Reversed the comparison (make − buy)." }],
      steps: [{ label: "Relevant cost of making (total)", v: make, unit: "$" }, { label: "Cost of buying (total)", v: buy * q, unit: "$" }],
      hints: ["Relevant make costs = variable costs + only the fixed costs that would be avoided.", "Compare total relevant make cost with total buy cost.", "Increase = buy total − (variable × units + avoidable fixed)"],
      x: "Make: (" + fm(dm + dl + voh) + " × " + fn(q) + ") + " + fm(avoid) + " = " + fm(make) + ". Buy: " + fm(buy) + " × " + fn(q) + " = " + fm(buy * q) + ". Difference = <b>" + fm(ans) + "</b>" + (ans > 0 ? " more if bought, so keep making (unless released capacity has a valuable use)." : " saved by buying.") };
  } });
N({ id: "mn3-drop", set: "calc", subj: "MA", t: 3, d: 2, src: "3.2", title: "Effect of dropping a segment",
  gen: function (r) {
    var rev = ri(r, 20, 60) * 10000, cmr = 0.2 + r() * 0.3, cm = Math.round(rev * cmr / 1000) * 1000, fixed = Math.round(cm * (1.05 + r() * 0.4) / 1000) * 1000, av = Math.round(fixed * (0.3 + r() * 0.5) / 1000) * 1000;
    var ans = av - cm; if (Math.abs(ans) < 2000) return null;
    return { kind: "num", allowNeg: true, q: "A service line has revenue of " + fm(rev) + ", variable costs of " + fm(rev - cm) + " and allocated fixed costs of " + fm(fixed) + ", so it reports a loss of " + fm(fixed - cm) + ". If it is dropped, " + fm(av) + " of the fixed costs would be avoided. There are no other effects. What is the change in company profit if it is dropped? (negative = profit falls)",
      ans: ans, traps: [{ v: fixed - cm, why: "Assumed all allocated fixed costs disappear. Only the avoidable part does." }, { v: -cm, why: "Ignored the avoidable fixed costs saved." }, { v: av, why: "Counted the savings but forgot the lost contribution." }],
      steps: [{ label: "Contribution lost", v: cm, unit: "$" }],
      hints: ["Dropping the line loses its contribution and saves only its avoidable fixed costs.", "Unavoidable allocated costs stay with the company.", "Change = avoidable fixed costs − lost contribution"],
      x: "Lost contribution " + fm(cm) + "; avoidable fixed costs saved " + fm(av) + ". Change in profit = " + fm(av) + " − " + fm(cm) + " = <b>" + fm(ans) + "</b>." + (ans < 0 ? " Profit falls: keep the line despite its reported loss." : " Profit rises: dropping it helps.") };
  } });
N({ id: "mn3-margin", set: "calc", subj: "MA", t: 3, d: 1, src: "3.3", title: "Price for a target margin",
  gen: function (r) {
    var cost = ri(r, 20, 200), m = pick(r, [20, 25, 30, 35, 40, 50, 60]);
    var ans = cost / (1 - m / 100);
    return { kind: "num", cents: true, q: "A product costs " + fm(cost) + ". Management wants a " + m + "% MARGIN on selling price. What selling price is needed?",
      ans: ans, traps: [{ v: cost * (1 + m / 100), why: "Applied the % as a mark-up on cost. That gives a smaller margin." }, { v: cost * (1 - m / 100), why: "Deducted the margin from cost." }, { v: cost / (m / 100), why: "Divided cost by the margin %." }],
      hints: ["Margin is profit as a % of SELLING PRICE.", "If margin is m, cost is (1 − m) of price.", "Price = cost ÷ (1 − margin)"],
      x: "Price = " + fm(cost) + " ÷ (1 − " + m + "%) = <b>" + fm(ans, true) + "</b>. Check: profit " + fm(ans - cost, true) + " ÷ " + fm(ans, true) + " = " + m + "%. A " + m + "% mark-up would only give a " + (m / (100 + m) * 100).toFixed(1) + "% margin." };
  } });
N({ id: "mn3-markup", set: "calc", subj: "MA", t: 3, d: 1, src: "3.3", title: "Mark-up % from price and cost",
  gen: function (r) {
    var cost = ri(r, 20, 300), price = Math.round(cost * (1.15 + r() * 1.2));
    var ans = (price - cost) / cost * 100;
    return { kind: "num", unit: "%", dp: 1, q: "A product costs " + fm(cost) + " and sells for " + fm(price) + ". What is the mark-up percentage? (one decimal place)",
      ans: ans, traps: [{ v: (price - cost) / price * 100, why: "That's the margin (based on selling price), not the mark-up (based on cost)." }, { v: price / cost * 100, why: "Divided price by cost without deducting cost first." }, { v: cost / price * 100, why: "That's the cost ratio." }],
      hints: ["Mark-up is based on cost.", "Profit per unit = price − cost.", "Mark-up % = (price − cost) ÷ cost × 100"],
      x: "Mark-up = (" + fm(price) + " − " + fm(cost) + ") ÷ " + fm(cost) + " = <b>" + ans.toFixed(1) + "%</b>. The margin would be " + ((price - cost) / price * 100).toFixed(1) + "%." };
  } });
N({ id: "mn3-roiprice", set: "calc", subj: "MA", t: 3, d: 2, src: "3.3", title: "Target ROI price per unit",
  gen: function (r) {
    var cap = ri(r, 10, 80) * 100000, rr = ri(r, 8, 20), vol = ri(r, 5, 40) * 1000, fc = ri(r, 20, 150);
    var ans = fc + cap * rr / 100 / vol;
    return { kind: "num", cents: true, q: "A company has invested " + fm(cap) + " in a product line and requires a " + rr + "% return on that capital. Full cost is " + fm(fc) + " per unit and expected sales are " + fn(vol) + " units. What selling price per unit achieves the target ROI?",
      ans: ans, traps: [{ v: fc * (1 + rr / 100), why: "Applied the required rate as a mark-up on cost. Target ROI pricing applies it to capital invested." }, { v: cap * rr / 100 / vol, why: "That's only the required profit per unit; add full cost." }, { v: fc + cap / vol, why: "Recovered the whole capital in one year instead of the required return on it." }],
      steps: [{ label: "Required profit", v: cap * rr / 100, unit: "$" }],
      hints: ["Stage 1: required profit = capital invested × required rate.", "Stage 2: spread that profit over expected volume and add full cost.", "Price = full cost per unit + required profit ÷ volume"],
      x: "Required profit = " + rr + "% × " + fm(cap) + " = " + fm(cap * rr / 100) + ". Per unit = " + fm(cap * rr / 100 / vol, true) + ". Price = " + fm(fc) + " + " + fm(cap * rr / 100 / vol, true) + " = <b>" + fm(ans, true) + "</b>." };
  } });
N({ id: "mn3-tcost", set: "calc", subj: "MA", t: 3, d: 2, src: "3.3", title: "Target cost and cost gap",
  gen: function (r) {
    var tp = ri(r, 40, 400), m = pick(r, [15, 20, 25, 30, 35]), cur = Math.round(tp * (1 - m / 100) * (1.05 + r() * 0.25) * 100) / 100;
    var tc = tp * (1 - m / 100), ans = cur - tc;
    return { kind: "num", cents: true, q: "Market research sets a target price of " + fm(tp) + " for a new model. The company requires a " + m + "% margin on price. The current estimated cost is " + fm(cur, true) + ". How much cost must value engineering remove per unit?",
      ans: ans, traps: [{ v: cur - tp / (1 + m / 100), why: "Treated the margin as a mark-up on cost." }, { v: tp - cur, why: "Compared price with cost and ignored the required margin." }, { v: tc, why: "That's the target cost, not the gap." }],
      steps: [{ label: "Target cost", v: tc, unit: "$c" }],
      hints: ["Target cost = target price − required margin.", "Margin is on price: target cost = price × (1 − margin).", "Gap = current cost − target cost"],
      x: "Target cost = " + fm(tp) + " × (1 − " + m + "%) = " + fm(tc, true) + ". Gap = " + fm(cur, true) + " − " + fm(tc, true) + " = <b>" + fm(ans, true) + "</b>." };
  } });

// financial statements generator shared by ratio items
function fsData(r) {
  var rev = ri(r, 80, 400) * 100, cogs = Math.round(rev * (0.55 + r() * 0.15) / 10) * 10, opex = Math.round(rev * (0.12 + r() * 0.1) / 10) * 10, ebit = rev - cogs - opex, int_ = Math.round(ebit * (0.08 + r() * 0.15) / 10) * 10, pbt = ebit - int_, tax = Math.round(pbt * 0.3 / 10) * 10, np = pbt - tax;
  var ar0 = Math.round(rev * (0.08 + r() * 0.08) / 10) * 10, ar1 = Math.round(ar0 * (0.9 + r() * 0.3) / 10) * 10, inv0 = Math.round(cogs * (0.12 + r() * 0.15) / 10) * 10, inv1 = Math.round(inv0 * (0.9 + r() * 0.3) / 10) * 10;
  var ap0 = Math.round(cogs * (0.1 + r() * 0.1) / 10) * 10, ap1 = Math.round(ap0 * (0.9 + r() * 0.3) / 10) * 10, cash = ri(r, 2, 30) * 10;
  var nca1 = Math.round(rev * (0.4 + r() * 0.4) / 10) * 10, nca0 = Math.round(nca1 * (0.85 + r() * 0.15) / 10) * 10, cash0 = ri(r, 2, 30) * 10;
  var ta1 = cash + ar1 + inv1 + nca1, ta0 = cash0 + ar0 + inv0 + nca0, ncl0 = Math.round(ta0 * (0.15 + r() * 0.25) / 10) * 10, eq0 = ta0 - ap0 - ncl0;
  var div = Math.round(np * (0.3 + r() * 0.4) / 10) * 10, eq1 = eq0 + np - div, ncl1 = ta1 - ap1 - eq1;
  if (eq0 <= 0 || np <= 0 || ncl1 < 0.05 * ta1) return null;
  return { rev: rev, cogs: cogs, gp: rev - cogs, opex: opex, ebit: ebit, int_: int_, pbt: pbt, tax: tax, np: np, ar0: ar0, ar1: ar1, inv0: inv0, inv1: inv1, ap0: ap0, ap1: ap1, cash: cash, cash0: cash0, nca0: nca0, nca1: nca1, ta0: ta0, ta1: ta1, ncl0: ncl0, ncl1: ncl1, eq0: eq0, eq1: eq1, cl1: ap1, ca1: cash + ar1 + inv1, tl1: ap1 + ncl1, tl0: ap0 + ncl0 };
}
function fsTable(f) {
  return "Figures in $'000:" + tbl(["Profit or loss", "This year"], [["Revenue", fn(f.rev)], ["Cost of goods sold", "(" + fn(f.cogs) + ")"], ["Gross profit", fn(f.gp)], ["Operating expenses", "(" + fn(f.opex) + ")"], ["EBIT", fn(f.ebit)], ["Finance costs", "(" + fn(f.int_) + ")"], ["Income tax", "(" + fn(f.tax) + ")"], ["Profit after tax", fn(f.np)]]) +
    tbl(["Financial position", "Closing", "Opening"], [["Cash", fn(f.cash), fn(f.cash0)], ["Trade receivables", fn(f.ar1), fn(f.ar0)], ["Inventory", fn(f.inv1), fn(f.inv0)], ["Non-current assets", fn(f.nca1), fn(f.nca0)], ["Total assets", fn(f.ta1), fn(f.ta0)], ["Trade payables (all current liabilities)", fn(f.ap1), fn(f.ap0)], ["Non-current liabilities", fn(f.ncl1), fn(f.ncl0)], ["Equity", fn(f.eq1), fn(f.eq0)]]) + "All sales and purchases are on credit. ";
}
N({ id: "mn3-roa", set: "calc", subj: "MA", t: 3, d: 2, src: "3.4", title: "Return on assets (CA ANZ formula)",
  gen: function (r) { var f = fsData(r); if (!f) return null; var avg = (f.ta0 + f.ta1) / 2, ans = f.ebit / avg * 100;
    return { kind: "num", unit: "%", dp: 1, q: fsTable(f) + "Using the CA ANZ formula, what is return on assets? (one decimal place)", ans: ans,
      traps: [{ v: f.np / avg * 100, why: "Used profit after tax. CA ANZ's ROA uses EBIT." }, { v: f.ebit / f.ta1 * 100, why: "Used closing total assets. ROA uses average total assets." }, { v: f.np / ((f.eq0 + f.eq1) / 2) * 100, why: "That's return on equity." }],
      hints: ["CA ANZ: ROA = EBIT ÷ average total assets × 100.", "Average = (opening + closing) ÷ 2.", "ROA = EBIT ÷ avg TA"],
      x: "Average total assets = (" + fn(f.ta0) + " + " + fn(f.ta1) + ") ÷ 2 = " + fn(avg) + ". ROA = " + fn(f.ebit) + " ÷ " + fn(avg) + " = <b>" + ans.toFixed(1) + "%</b>." }; } });
N({ id: "mn3-roe", set: "calc", subj: "MA", t: 3, d: 1, src: "3.4", title: "Return on equity",
  gen: function (r) { var f = fsData(r); if (!f) return null; var avg = (f.eq0 + f.eq1) / 2, ans = f.np / avg * 100;
    return { kind: "num", unit: "%", dp: 1, q: fsTable(f) + "There are no preference shares. What is return on equity? (one decimal place)", ans: ans,
      traps: [{ v: f.np / f.eq1 * 100, why: "Used closing equity. ROE uses average ordinary equity." }, { v: f.ebit / avg * 100, why: "Used EBIT. ROE uses profit after tax (less preference dividends)." }, { v: f.np / ((f.ta0 + f.ta1) / 2) * 100, why: "Divided by average total assets." }],
      hints: ["ROE uses profit available to ordinary shareholders.", "Average equity = (opening + closing) ÷ 2.", "ROE = (NPAT − pref divs) ÷ avg ordinary equity"],
      x: "Average equity = (" + fn(f.eq0) + " + " + fn(f.eq1) + ") ÷ 2 = " + fn(avg) + ". ROE = " + fn(f.np) + " ÷ " + fn(avg) + " = <b>" + ans.toFixed(1) + "%</b>." }; } });
N({ id: "mn3-quick", set: "calc", subj: "MA", t: 3, d: 1, src: "3.4", title: "Quick ratio",
  gen: function (r) { var f = fsData(r); if (!f) return null; var ans = (f.cash + f.ar1) / f.cl1;
    return { kind: "num", unit: "x", dp: 2, q: fsTable(f) + "What is the quick ratio at year end? (two decimal places)", ans: ans,
      traps: [{ v: f.ca1 / f.cl1, why: "That's the current ratio; the quick ratio excludes inventory." }, { v: (f.cash + f.inv1) / f.cl1, why: "Included inventory instead of receivables." }, { v: f.cl1 / (f.cash + f.ar1), why: "Inverted the ratio." }],
      hints: ["The quick ratio leaves out inventory.", "CA ANZ: (cash + short-term investments + receivables) ÷ current liabilities.", "Quick = (cash + AR) ÷ CL"],
      x: "(" + fn(f.cash) + " + " + fn(f.ar1) + ") ÷ " + fn(f.cl1) + " = <b>" + ans.toFixed(2) + "</b>." }; } });
N({ id: "mn3-recdays", set: "calc", subj: "MA", t: 3, d: 2, src: "3.4", title: "Receivables days",
  gen: function (r) { var f = fsData(r); if (!f) return null; var avg = (f.ar0 + f.ar1) / 2, ans = avg / f.rev * 365;
    return { kind: "num", unit: "d", dp: 0, q: fsTable(f) + "What is receivables days? (nearest day)", ans: ans,
      traps: [{ v: f.ar1 / f.rev * 365, why: "Used closing receivables. Use the average." }, { v: avg / f.cogs * 365, why: "Divided by COGS. Receivables relate to sales." }, { v: f.rev / avg, why: "That's receivables turnover (times), not days." }],
      hints: ["Average receivables = (opening + closing) ÷ 2.", "Receivables days = average receivables ÷ sales × 365.", "Or 365 ÷ receivables turnover"],
      x: "Average AR = " + fn(avg) + ". Days = " + fn(avg) + " ÷ " + fn(f.rev) + " × 365 = <b>" + Math.round(ans) + " days</b>." }; } });
N({ id: "mn3-invdays", set: "calc", subj: "MA", t: 3, d: 2, src: "3.4", title: "Inventory days",
  gen: function (r) { var f = fsData(r); if (!f) return null; var avg = (f.inv0 + f.inv1) / 2, ans = avg / f.cogs * 365;
    return { kind: "num", unit: "d", dp: 0, q: fsTable(f) + "What is inventory days? (nearest day)", ans: ans,
      traps: [{ v: avg / f.rev * 365, why: "Divided by sales. Inventory is at cost, so use COGS." }, { v: f.inv1 / f.cogs * 365, why: "Used closing inventory. Use the average." }, { v: f.cogs / avg, why: "That's inventory turnover (times)." }],
      hints: ["Inventory is recorded at cost, so compare it with COGS.", "Average inventory = (opening + closing) ÷ 2.", "Inventory days = avg inventory ÷ COGS × 365"],
      x: "Average inventory = " + fn(avg) + ". Days = " + fn(avg) + " ÷ " + fn(f.cogs) + " × 365 = <b>" + Math.round(ans) + " days</b>." }; } });
N({ id: "mn3-paydays", set: "calc", subj: "MA", t: 3, d: 3, src: "3.4", title: "Payables days (with purchases)",
  gen: function (r) { var cogs = ri(r, 60, 300) * 100, inv0 = Math.round(cogs * (0.12 + r() * 0.1) / 10) * 10, inv1 = Math.round(inv0 * pick(r, [0.6, 0.7, 1.4, 1.6, 1.8]) / 10) * 10, ap0 = Math.round(cogs * (0.1 + r() * 0.12) / 10) * 10, ap1 = Math.round(ap0 * (0.85 + r() * 0.4) / 10) * 10;
    var pur = cogs + inv1 - inv0, avg = (ap0 + ap1) / 2, ans = avg / pur * 365;
    return { kind: "num", unit: "d", dp: 0, q: "Figures in $'000: cost of goods sold " + fn(cogs) + "; inventory opening " + fn(inv0) + ", closing " + fn(inv1) + "; trade payables opening " + fn(ap0) + ", closing " + fn(ap1) + ". All purchases are on credit. Using purchases, what is payables days? (nearest day)", ans: ans,
      traps: [{ v: avg / cogs * 365, why: "Used COGS. Payables relate to purchases = COGS + closing inventory − opening inventory." }, { v: avg / (cogs - inv1 + inv0) * 365, why: "Got the purchases adjustment backwards." }, { v: ap1 / pur * 365, why: "Used closing payables. Use the average." }],
      steps: [{ label: "Purchases ($'000)", v: pur, unit: "n" }],
      hints: ["Purchases aren't given; derive them.", "Purchases = COGS + closing inventory − opening inventory.", "Payables days = avg payables ÷ purchases × 365"],
      x: "Purchases = " + fn(cogs) + " + " + fn(inv1) + " − " + fn(inv0) + " = " + fn(pur) + ". Average AP = " + fn(avg) + ". Days = " + fn(avg) + " ÷ " + fn(pur) + " × 365 = <b>" + Math.round(ans) + " days</b>." }; } });
N({ id: "mn3-icov", set: "calc", subj: "MA", t: 3, d: 1, src: "3.4", title: "Interest coverage",
  gen: function (r) { var f = fsData(r); if (!f) return null; var ans = f.ebit / f.int_;
    return { kind: "num", unit: "x", dp: 1, q: fsTable(f) + "What is interest coverage? (one decimal place)", ans: ans,
      traps: [{ v: f.np / f.int_, why: "Used profit after tax. Interest coverage uses EBIT." }, { v: f.pbt / f.int_, why: "Used profit before tax; interest has already been deducted from it." }, { v: f.gp / f.int_, why: "Used gross profit." }],
      hints: ["How many times can operating profit cover interest?", "Use profit BEFORE interest and tax.", "Coverage = EBIT ÷ interest expense"],
      x: fn(f.ebit) + " ÷ " + fn(f.int_) + " = <b>" + ans.toFixed(1) + " times</b>." }; } });
N({ id: "mn3-de", set: "calc", subj: "MA", t: 3, d: 1, src: "3.4", title: "Debt-to-equity ratio",
  gen: function (r) { var f = fsData(r); if (!f) return null; var ans = f.tl1 / f.eq1;
    return { kind: "num", unit: "x", dp: 2, q: fsTable(f) + "Using the CA ANZ formula, what is the debt-to-equity ratio at year end? (two decimal places)", ans: ans,
      traps: [{ v: f.ncl1 / f.eq1, why: "Used only non-current liabilities. CA ANZ uses total liabilities." }, { v: f.tl1 / f.ta1, why: "That's the debt ratio (total liabilities ÷ total assets)." }, { v: f.eq1 / f.tl1, why: "Inverted the ratio." }],
      hints: ["CA ANZ uses TOTAL liabilities.", "Total liabilities = current + non-current.", "D/E = total liabilities ÷ equity"],
      x: "Total liabilities = " + fn(f.ap1) + " + " + fn(f.ncl1) + " = " + fn(f.tl1) + ". D/E = " + fn(f.tl1) + " ÷ " + fn(f.eq1) + " = <b>" + ans.toFixed(2) + "</b>." }; } });
N({ id: "mn3-wcd", set: "calc", subj: "MA", t: 3, d: 2, src: "3.4", title: "Working capital days",
  gen: function (r) { var rd = ri(r, 25, 70), id = ri(r, 30, 120), pd = ri(r, 20, 80), ans = rd + id - pd; if (ans <= 0) return null;
    return { kind: "num", unit: "d", dp: 0, q: "A wholesaler has receivables days of " + rd + ", inventory days of " + id + " and payables days of " + pd + ". What is its working capital cycle in days?", ans: ans,
      traps: [{ v: rd + id + pd, why: "Added payables days. Supplier credit shortens the cycle." }, { v: rd + pd - id, why: "Swapped inventory and payables days." }, { v: id - rd + pd, why: "Subtracted receivables days." }],
      hints: ["Cash is tied up while stock is held and customers pay.", "Supplier credit offsets that.", "Cycle = receivables days + inventory days − payables days"],
      x: rd + " + " + id + " − " + pd + " = <b>" + ans + " days</b>." }; } });
N({ id: "mn3-fcf", set: "calc", subj: "MA", t: 3, d: 2, src: "3.4", title: "Free cash flow (CA ANZ formula)",
  gen: function (r) { var ocf = ri(r, 50, 400) * 10, div = ri(r, 10, 150) * 10, capex = ri(r, 30, 300) * 10, dep = ri(r, 20, 120) * 10, ans = ocf - div - capex; if (ans === 0) return null;
    return { kind: "num", unit: "n", allowNeg: true, q: "Figures in $'000: net cash from operating activities " + fn(ocf) + "; dividends paid " + fn(div) + "; payments for property, plant and equipment " + fn(capex) + "; depreciation " + fn(dep) + ". Using the CA ANZ formula, what is free cash flow ($'000)?", ans: ans,
      traps: [{ v: (ocf - capex), why: "Left out dividends. CA ANZ deducts dividends paid." }, { v: (ocf - div - capex - dep), why: "Deducted depreciation. It's non-cash and already excluded from operating cash flow." }, { v: (ocf - div), why: "Left out capital expenditure." }],
      hints: ["Free cash flow is cash left after funding capex and dividends.", "Depreciation is not a cash flow.", "FCF = OCF − dividends − PP&E payments"],
      x: fn(ocf) + " − " + fn(div) + " − " + fn(capex) + " = <b>" + fn(ans) + "</b> ($'000)." + (ans < 0 ? " Negative: the shortfall needs cash reserves or new funding." : "") }; } });
N({ id: "mn3-pe", set: "calc", subj: "MA", t: 3, d: 2, src: "3.4", title: "EPS and price-earnings ratio",
  gen: function (r) { var np = ri(r, 50, 900) * 10000, sh = ri(r, 2, 20) * 100000, price = Math.round(np / sh * (6 + r() * 14) * 100) / 100, eps = np / sh, ans = price / eps;
    return { kind: "num", unit: "x", dp: 1, q: "Profit after tax to ordinary shareholders is " + fm(np) + ". The weighted average number of ordinary shares is " + fn(sh) + ". The share price is " + fm(price, true) + ". What is the price-earnings ratio? (one decimal place)", ans: ans,
      traps: [{ v: eps / price * 100, why: "Inverted the ratio (that's the earnings yield %)." }, { v: price / (np / (sh * 2)), why: "Halved the share count." }, { v: eps, why: "That's EPS, not the price-earnings ratio." }],
      steps: [{ label: "EPS", v: eps, unit: "$c" }],
      hints: ["First find EPS.", "EPS = profit to ordinary shareholders ÷ weighted average shares.", "P/E = share price ÷ EPS"],
      x: "EPS = " + fm(np) + " ÷ " + fn(sh) + " = " + fm(eps, true) + ". P/E = " + fm(price, true) + " ÷ " + fm(eps, true) + " = <b>" + ans.toFixed(1) + "</b>." }; } });
