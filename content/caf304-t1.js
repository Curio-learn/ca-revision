// ===== CAF304 Management Accounting · Topic 1: Management accounting and strategy =====
// Questions are written from the CA ANZ readings compilation (Oct 2026). src = subtopic code.
SUBJ = "MA";

// ---------- 1.1 The role of management accounting ----------
C("ma1-01", 1, 1, "1.1", "Which statement best contrasts management accounting with financial accounting?",
  ["Management accounting is forward-looking and tailored to internal users, with no prescribed standards", "Management accounting follows IFRS so that internal reports are comparable across organisations", "Financial accounting draws on non-financial data and estimates more heavily than management accounting", "Financial accounting reports are prepared as required, while management reports follow fixed periods"],
  "Management accounting serves internal decision-makers, is forward-looking and isn't bound by accounting standards. Financial accounting follows GAAP/IFRS, is mainly historical, uses verified financial data and is prepared for fixed periods (annual, half-yearly). The last two options reverse the two disciplines.");
C("ma1-02", 1, 1, "1.1", "In the analytics spectrum, analysis that evaluates alternative courses of action and their likely consequences is:",
  ["Prescriptive analysis", "Predictive analysis", "Diagnostic analysis", "Descriptive analysis"],
  "Descriptive = what happened; diagnostic = why it happened; predictive = what is likely to happen under scenarios; prescriptive = which course of action to take and its consequences. Adaptive analytics respond dynamically as conditions change.",
  "Which one recommends what to do?");
C("ma1-03", 1, 2, "1.1", "Beyond Budgeting is best described as a philosophy that:",
  ["Replaces fixed annual targets with rolling forecasts, relative measures and decentralised decisions", "Requires every cost to be justified from zero at the start of each budget period", "Prepares the budget for several activity levels so it can be flexed to actual volume", "Centralises authority so senior management can enforce the annual budget more strictly"],
  "Beyond Budgeting challenges fixed annual budgets as the main control tool. It uses rolling forecasts, relative performance measures and pushes authority to operational managers, with control through transparency. Justifying from zero is zero-based budgeting; multiple activity levels is flexible budgeting; centralising is the opposite.");
C("ma1-04", 1, 1, "1.1", "The three interrelated management functions that management accounting supports are:",
  ["Planning, directing and controlling", "Planning, budgeting and reporting", "Organising, staffing and controlling", "Directing, deciding and reviewing"],
  "Planning, directing and controlling. The readings note decision-making is not a separate function: it emerges from the interaction of the three.");
C("ma1-05", 1, 2, "1.1", "A sales manager compares weekly sales against target and supports staff who are falling behind. Which management function is this mainly?",
  ["Directing", "Planning", "Controlling", "Strategising"],
  "Directing is executing plans through day-to-day coordination: setting targets, allocating budgets, monitoring activity and supporting staff. Controlling is the broader evaluation of whether objectives are achieved and refining strategy. Planning sets the objectives in the first place.",
  "Day-to-day execution versus evaluating results.");
C("ma1-06", 1, 2, "1.1", "A retail property group is upgrading a shopping centre. Under the readings' example, which party is a SECONDARY stakeholder?",
  ["The national government, interested in additional GST revenue", "Existing retail tenants worried about store disruption", "Local residents affected by construction traffic", "Local government approving the development application"],
  "Primary stakeholders are directly affected by the decision (tenants, customers, owners, developers, local residents, local government). Secondary stakeholders are indirectly affected, such as state and national government (tax revenue) and local media.");
C("ma1-07", 1, 1, "1.1", "Which level of management typically needs unstructured, ad-hoc information drawn from internal and external sources?",
  ["Senior management making strategic decisions", "Supervisors making routine operational decisions", "Middle management making tactical decisions", "Line employees processing transactions"],
  "Senior management makes long-term, non-routine strategic decisions and needs unstructured information from internal and external sources. Middle management uses semi-structured information (reports plus what-if analysis). Supervisors use structured, internally sourced reports.");
C("ma1-08", 1, 1, "1.1", "The two fundamental qualitative characteristics of useful management accounting information are:",
  ["Relevance and faithful representation", "Timeliness and understandability", "Comparability and verifiability", "Accuracy and precision"],
  "Relevance and faithful representation are fundamental. Verifiability, timeliness, understandability and comparability are enhancing characteristics: they improve usefulness but cannot make up for information that lacks the fundamental ones.");
C("ma1-09", 1, 2, "1.1", "For a sales forecast, faithful representation is best achieved by:",
  ["Using reasonable assumptions, transparent methods and unbiased estimates", "Reporting the forecast to the cent so it appears as precise as possible", "Using only verified historical transactions and excluding estimates", "Choosing the most conservative figure to protect the organisation"],
  "Forecasts always involve estimates. Faithful representation comes from reasonable assumptions, transparent methods and unbiased estimates, not false precision. Conservatism is a form of bias.");
C("ma1-10", 1, 1, "1.1", "Designing a dashboard that highlights material variances and emerging risks is an example of which management accounting skill?",
  ["Attention directing", "Problem solving", "Communication", "Scorekeeping"],
  "Attention directing means identifying, structuring and presenting the information that needs management focus, such as performance reports highlighting variances. Problem solving diagnoses root causes and develops recommendations. Communication conveys the insight and its assumptions.");
C("ma1-11", 1, 2, "1.1", "A manager whose bonus depends on reported profit moves costs into the next period to keep profit steady across years. This is an example of:",
  ["A bias to smooth income", "A bias to minimise income", "Faithful representation of results", "Ethical use of randomised data"],
  "Moving costs or revenue between periods to reduce fluctuation is income smoothing, often driven by the perception that volatile income signals risk. Minimising income would aim to lower profit (e.g. for tax). Both are biases that undermine objectivity.");
C("ma1-12", 1, 2, "1.1", "A cost-of-quality report is built only from batches that needed no rework. The main ethical problem is that:",
  ["Hand-picked data is not a faithful representation of the whole dataset", "The report breaches the Australian Privacy Principles", "Quality costs should never be reported to management", "Rework costs are sunk and therefore irrelevant"],
  "Where a decision calls for representative data, hand-picking makes it unreliable and not a faithful representation, leading to poor decisions. This is the readings' example of unethical use of information. Privacy is not the issue here.");
C("ma1-13", 1, 2, "1.1", "Privacy differs from confidentiality in that privacy:",
  ["Is a person's legal right to control access to their personal information", "Covers commercially sensitive information as well as personal data", "Applies only to auditors and not to management accountants", "Is a fundamental ethical principle while confidentiality is a legal right"],
  "Privacy is a person's legal right to protect and control access to their personal information. Confidentiality is the ethical principle about protecting personal or other confidential information, including commercially sensitive information. The last option reverses them.");
C("ma1-14", 1, 2, "1.1", "The Australian Privacy Act 1988 generally applies to organisations with annual turnover above:",
  ["$3 million, or that handle health data or data identifying individuals", "$10 million, regardless of the type of data held", "$50 million, the same threshold as the maximum penalty", "$1 million for private companies and $3 million for others"],
  "The Act generally applies to organisations with turnover over $3 million, or those that collect medical data or data that specifically identifies an individual. The 2022 maximum penalty for bodies corporate is the greater of A$50 million, three times the benefit, or 30% of adjusted turnover.");
C("ma1-15", 1, 3, "1.1", "Under the Notifiable Data Breaches scheme, an organisation covered by the Privacy Act must notify affected individuals and the OAIC when a breach:",
  ["Is likely to result in serious harm", "Involves more than 1,000 records", "Is caused by a malicious external attack", "Is discovered by the external auditor"],
  "The trigger is likely serious harm, not the number of records or the cause. The readings note phishing and compromised credentials are the most common malicious causes, with human error also significant.");
C("ma1-16", 1, 1, "1.1", "Under CA ANZ's Code of Professional Conduct, when a member's duty to the profession conflicts with their employer's interests:",
  ["The professional duty to protect the public interest takes precedence", "The employer's interests come first because the employer pays the member", "The member should follow whichever course maximises shareholder value", "The member must resign before considering the ethical issue"],
  "Accountants owe a duty to the public interest first, then a duty not to bring the profession into disrepute. These obligations come into employment with them and take precedence over employer or personal interests. Breaches can lead to expulsion.");
C("ma1-17", 1, 2, "1.1", "Which ASX Corporate Governance principle is NOT one of the eight in the 2019 recommendations?",
  ["Maximise shareholder returns each year", "Recognise and manage risk", "Safeguard the integrity of corporate reports", "Remunerate fairly and responsibly"],
  "The eight ASX principles: lay solid foundations; structure the board effectively; instil a lawful, ethical culture; safeguard integrity of corporate reports; timely and balanced disclosure; respect security holders' rights; recognise and manage risk; remunerate fairly and responsibly. Contemporary governance looks to long-term value for a broad set of stakeholders, not annual shareholder returns.");
C("ma1-18", 1, 1, "1.1", "In a typical governance structure, who appoints the CEO?",
  ["The board of directors", "The shareholders at the AGM", "The chief financial officer", "The executive management team"],
  "Owners appoint the board; the board sets strategy, monitors performance and appoints (and evaluates) the CEO; the CEO leads the executive team. The board does not run day-to-day operations.");

// ---------- 1.2 Strategy ----------
C("ma1-20", 1, 1, "1.2", "Which level of strategy asks how a business unit should compete within its industry?",
  ["Business strategy", "Corporate strategy", "Functional strategy", "Operational effectiveness"],
  "Corporate strategy decides which industries and business units to be in. Business strategy decides how a unit competes in its industry (Porter's generic strategies). Functional strategy covers areas such as marketing or production. Porter warns that operational effectiveness is not strategy.");
C("ma1-21", 1, 2, "1.2", "A coffee roaster acquires the plantation that grows its beans. This is:",
  ["Backward vertical integration", "Forward vertical integration", "Horizontal integration", "Diversification into a new market"],
  "Acquiring an input supplier is backward vertical integration. Acquiring the distribution chain (e.g. cafés) would be forward integration. Horizontal integration combines organisations at the same stage of production.");
C("ma1-22", 1, 2, "1.2", "According to the readings, a joint venture is an example of:",
  ["Horizontal (lateral) integration", "Backward vertical integration", "Forward vertical integration", "Organic growth"],
  "The readings give a joint venture as an example of horizontal (lateral) integration: parties at the same stage contribute equity, assets or IP for a finite period to achieve an agreed outcome.");
C("ma1-23", 1, 1, "1.2", "A mission statement answers which question?",
  ["Why do we exist?", "Where do we want to go?", "How will we beat our rivals?", "What do we do badly?"],
  "Mission = fundamental purpose, 'Why do we exist?', focused on the present. Vision = 'Where do we want to go?', focused on the future and meant to inspire.");
C("ma1-24", 1, 1, "1.2", "In the readings' strategic analysis model, which tools are used for INTERNAL analysis?",
  ["Value chain analysis and the resource-based view", "PESTEL and Porter's Five Forces", "Competitor analysis and risk analysis", "SWOT and the balanced scorecard"],
  "Internal analysis: value chains and the resource-based view. External analysis: PESTEL, Five Forces, competitor analysis and risk analysis. Both feed into the SWOT, which concludes environmental scanning.");
C("ma1-25", 1, 2, "1.2", "Under the resource-based view, a resource can form the basis of sustainable competitive advantage if it is valuable, rare, inimitable, non-substitutable and:",
  ["Exploitable", "Tangible", "Low-cost", "Patented"],
  "The five characteristics of strategically important resources in the readings: valuable, rare, inimitable, non-substitutable and exploitable. Resources need not be tangible or patented.");
C("ma1-26", 1, 1, "1.2", "In a PESTEL analysis, an ageing population and changing attitudes to work are classified as:",
  ["Social factors", "Economic factors", "Political factors", "Environmental factors"],
  "Social factors include demographics, attitudes to work, education and income distribution. Economic covers interest rates, exchange rates, GDP, inflation, unemployment. Political covers trade regulation, tax policy and stability.");
C("ma1-27", 1, 2, "1.2", "In PESTEL, existing competition law, health and safety and employment law fall under:",
  ["Legal", "Political", "Social", "Economic"],
  "Legal covers existing legislation: competition law, health and safety, employment law and product regulations. Political covers government policy direction such as trade regulation, taxation policy and political stability.");
C("ma1-28", 1, 2, "1.2", "Economies of scale, brand identity and capital requirements are factors that affect which of Porter's five forces?",
  ["Threat of new entrants", "Bargaining power of buyers", "Threat of substitutes", "Bargaining power of suppliers"],
  "These are barriers to entry. High capital requirements, strong brands and scale economies make it harder for new firms to enter. Buyer power depends on concentration, volume and price sensitivity; substitutes on relative price-performance.");
C("ma1-29", 1, 2, "1.2", "Porter argues the force that an organisation is most concerned with, and which the other four feed into, is:",
  ["Rivalry among existing competitors", "Threat of new entrants", "Bargaining power of buyers", "Threat of substitute products"],
  "The intensity of competition (rivalry among existing competitors) is the central force; new entrants, buyers, suppliers and substitutes all affect it.");
C("ma1-30", 1, 1, "1.2", "In a SWOT analysis, a new competitor entering the market is classified as a:",
  ["Threat", "Weakness", "Opportunity", "Strength"],
  "Threats and opportunities are external; strengths and weaknesses are internal. A new competitor is an external factor that can adversely affect the organisation. The readings note the same external factor can be an opportunity or a threat depending on readiness.");
C("ma1-31", 1, 2, "1.2", "Which is NOT one of the ways the readings list for achieving cost leadership?",
  ["Investing heavily in brand marketing to support a premium price", "Standardising products and limiting customisation", "Spreading fixed costs over higher volumes", "Buying in bulk and minimising inventory holdings"],
  "Cost leadership comes from high asset utilisation, standardisation, automation, efficient supply chains and controlling overheads. Premium pricing supported by brand marketing is a differentiation approach.");
C("ma1-32", 1, 2, "1.2", "A differentiation strategy is usually most successful in:",
  ["Customer segments that are not price-sensitive", "Markets where products are standardised commodities", "Broad markets with strong economies of scale", "Segments where customers buy on price alone"],
  "Differentiation works best where customers are not price-sensitive, in saturated or under-serviced segments, and where the firm has unique resources. Commodity and price-driven markets favour cost leadership.");
C("ma1-33", 1, 2, "1.2", "A boutique furniture store offers personalised interior design and colour coordination to a small affluent clientele. Its strategy is:",
  ["Focused differentiation", "Broad differentiation", "Focused cost leadership", "Best-cost provider"],
  "It targets a narrow segment (focus) with a valued point of difference (differentiation). The readings use exactly this kind of boutique store as a focus-differentiation example.");
C("ma1-34", 1, 3, "1.2", "Netflix offering a very wide content range and efficient streaming at a low monthly price is cited as an example of a:",
  ["Best-cost provider strategy", "Focused low-cost strategy", "Broad differentiation strategy", "Stuck-in-the-middle position"],
  "A best-cost provider blends differentiation with low cost to offer superior value. Digital businesses often use it because a low-cost position alone is easily copied.");
C("ma1-35", 1, 2, "1.2", "Why does Porter warn against pursuing cost leadership and differentiation at the same time in one business?",
  ["Each needs distinct capabilities, risking being caught between strategies", "Competition law prohibits combining the two strategies", "Differentiated firms are not allowed to monitor their costs", "Customers cannot tell which strategy is being used"],
  "Cost leadership needs rigorous internal cost focus; differentiation needs external market focus. Trying both risks achieving neither. Large groups often solve this with separate brands (Toyota and Lexus).");
C("ma1-36", 1, 2, "1.2", "Research cited in the readings suggests that, compared with a low-cost strategy, a differentiation strategy is more likely to generate:",
  ["Higher profitability, because it creates a higher entry barrier", "Larger increases in market share", "Lower risk of being copied by competitors' cost cuts", "Faster growth in sales volume"],
  "Cost leadership is more likely to increase market share; differentiation is more likely to generate higher profitability because it raises entry barriers.");
C("ma1-37", 1, 1, "1.2", "The correct order of the five stages of control is:",
  ["Plan, execute, monitor, evaluate, correct", "Plan, monitor, execute, correct, evaluate", "Execute, plan, evaluate, monitor, correct", "Plan, evaluate, execute, monitor, correct"],
  "Plan (set goals and standards), execute (implement and communicate standards), monitor (measure against standards), evaluate (interpret deviations and causes), correct (take corrective action and review the control system).");
C("ma1-38", 1, 2, "1.2", "In the cycle of control, the stage where management interprets deviations from target and identifies their probable causes is:",
  ["Evaluate", "Monitor", "Correct", "Execute"],
  "Monitor measures performance against the standards; evaluate interprets that information, reveals deviations and identifies probable causes; correct takes the remedial action.");
C("ma1-39", 1, 2, "1.2", "Porter's criticism of 'operational effectiveness' is that it:",
  ["Means doing the same things as rivals, only better, which gives no sustainable advantage", "Is too expensive for most organisations to achieve", "Focuses on the external environment instead of internal costs", "Applies only to not-for-profit organisations"],
  "Operational effectiveness raises the bar for the whole industry but doesn't give one organisation a relative advantage, and can lead to mutually destructive competition. Strategy requires a distinct position.");

// ---------- 1.3 Performance measurement ----------
C("ma1-41", 1, 1, "1.3", "A responsibility centre whose manager is accountable for revenues, costs AND the assets invested is a(n):",
  ["Investment centre", "Profit centre", "Cost centre", "Revenue centre"],
  "Revenue centre: revenue. Cost centre: costs. Profit centre: revenue and costs. Investment centre: revenue, costs and investment decisions, so it is evaluated with ROI and residual income.");
C("ma1-42", 1, 2, "1.3", "A plant manager controls pricing and operating costs but not major capital spending. The plant is best treated as a:",
  ["Profit centre", "Investment centre", "Cost centre", "Revenue centre"],
  "Authority over both revenue (pricing) and costs, without control of capital investment, makes it a profit centre. ROI would hold the manager accountable for something outside their control.");
C("ma1-43", 1, 2, "1.3", "An IT support department whose costs are set largely by managerial judgement rather than activity levels is a(n):",
  ["Discretionary cost centre", "Engineered cost centre", "Revenue centre", "Profit centre"],
  "Discretionary cost centres (IT support, marketing) have costs driven by managerial judgement. Engineered cost centres (processing operations) have costs closely linked to activity levels.");
C("ma1-44", 1, 2, "1.3", "Goal incongruence is best described as:",
  ["Managers making decisions that benefit their unit but harm the organisation overall", "Two divisions setting different budgets for the same activity", "Managers being evaluated on measures outside their control", "Senior management overriding decentralised decisions"],
  "Goal incongruence is the key risk of decentralisation: incentives lead managers to optimise their own unit at the organisation's expense. Well-designed measures and targets reduce it.");
C("ma1-45", 1, 1, "1.3", "Leading indicators are best described as:",
  ["Predictive, input-focused measures that signal future performance", "Outcome measures that report past results", "Financial measures that appear in the annual report", "Measures required by accounting standards"],
  "Leading indicators are predictive and input-focused (e.g. customer satisfaction, training hours); lag indicators are outcome-focused (e.g. profit, ROI). Financial measures are largely lag indicators.");
C("ma1-46", 1, 2, "1.3", "In the balanced scorecard, customer satisfaction and market share are usually treated as:",
  ["Leading indicators of future financial results", "Lag indicators of past internal processes", "Learning and growth measures", "Purely financial measures"],
  "The readings describe customer measures as often leading indicators: changes in satisfaction, loyalty or market share can signal changes in revenue and profit before they appear in the financial results.");
C("ma1-47", 1, 1, "1.3", "The four perspectives of the balanced scorecard are financial, customer, internal business processes, and:",
  ["Learning and growth", "Social and environmental impact", "Risk and compliance", "Shareholder value"],
  "Financial, customer, internal business processes, and learning and growth. (The readings' six performance measure areas also include risk/compliance and social/environmental, but the BSC uses four.)");
C("ma1-48", 1, 2, "1.3", "The assumed cause-and-effect chain in the balanced scorecard runs:",
  ["Learning and growth → internal processes → customer → financial", "Financial → customer → internal processes → learning and growth", "Customer → financial → learning and growth → internal processes", "Internal processes → learning and growth → financial → customer"],
  "Capability improvements (learning and growth) enhance internal processes, which improve customer outcomes, which drive financial results. A strategy map is used to test these assumed links.");
C("ma1-49", 1, 2, "1.3", "A strategy map is mainly used to:",
  ["Make the cause-and-effect logic behind strategic objectives explicit before choosing scorecard measures", "Show near real-time performance data drawn from the ERP system", "Allocate overhead costs to strategic business units", "Rank investment projects by residual income"],
  "A strategy map visualises the assumed cause-and-effect links between objectives across perspectives, so strategy can be tested and communicated before measures and targets are set. Real-time data display is the executive dashboard's role.");
C("ma1-50", 1, 2, "1.3", "A digital fitness platform aims for an average satisfaction score of 85% within 12 months. '85% within 12 months' is a:",
  ["Performance target", "Performance measure", "Goal (objective)", "Lag indicator"],
  "Goal = the outcome sought (retain subscribers / high-quality experience). Measure = what is tracked (satisfaction score). Target = the expected level for that measure (85% in 12 months).");
C("ma1-51", 1, 2, "1.3", "Which is listed in the readings as a LIMITATION of the balanced scorecard?",
  ["Managers may focus narrowly on measured outcomes rather than overall success", "It relies only on financial measures", "It cannot be cascaded below organisation level", "It has no link to strategy"],
  "Limitations include resource-intensive implementation, diluted focus, limited external transparency, generic metrics, hard-to-quantify measures, behavioural risks (narrow focus on measures) and becoming a compliance exercise. The BSC deliberately combines financial and non-financial measures and can be cascaded.");
C("ma1-52", 1, 1, "1.3", "How many measures per perspective does the readings suggest a balanced scorecard typically has?",
  ["Four to seven", "One or two", "Ten to fifteen", "At least twenty"],
  "Limiting the scorecard to four to seven strategically important measures per perspective keeps attention on critical success factors.");
C("ma1-53", 1, 2, "1.3", "Which describes management by objectives (MBO)?",
  ["Managers and employees jointly agree objectives, measures and time frames, reviewed through ongoing discussion", "Senior management sets targets and cascades them down without consultation", "Each employee sets personal goals with no link to organisational strategy", "Performance is evaluated once a year solely against financial results"],
  "MBO is participative: objectives are agreed together, linked to strategy and refined through regular progress conversations. Traditional cascading is top-down. MBO can fail without a culture of trust, or if objectives are too narrow and undermine teamwork.");
C("ma1-54", 1, 1, "1.3", "A sense of achievement, autonomy and skill development are examples of:",
  ["Intrinsic rewards", "Extrinsic rewards", "Lag indicators", "Discretionary costs"],
  "Intrinsic rewards come from the work itself and are self-administered. Extrinsic rewards are provided externally (pay, bonuses, promotions, recognition). The readings note greater emphasis on intrinsic motivators gives better long-term outcomes.");
C("ma1-55", 1, 2, "1.3", "A measure is appropriate but staff consistently miss its target because it is unrealistic. The readings recommend:",
  ["Recalibrating the target rather than abandoning the measure", "Removing the measure from the scorecard", "Linking a larger bonus to the same target", "Replacing the measure with a lag indicator"],
  "When the measure is right but the target isn't, adjust the target. Unrealistic targets demotivate; targets that are too easy create complacency. Well-set targets are challenging yet attainable.");
C("ma1-56", 1, 2, "1.3", "A division currently earns an ROI of 17%. The company's target ROI is 14% and its cost of capital is 11%. A manager judged on divisional ROI is offered a project returning 15%. What is most likely?",
  ["The manager rejects it, even though it beats the target and creates value", "The manager accepts it because it exceeds the 14% target", "The manager accepts it because ROI always encourages value-adding projects", "The manager rejects it because it earns less than the cost of capital"],
  "A 15% project would pull the division's 17% ROI down, so a manager evaluated on ROI is likely to reject it despite it beating both the 14% target and the 11% cost of capital. This is ROI's well-known behavioural limitation; residual income addresses it.");
C("ma1-57", 1, 2, "1.3", "Compared with ROI, a key advantage of residual income is that it:",
  ["Encourages acceptance of any project earning more than the required return", "Allows easy comparison of divisions of different sizes", "Is a long-term measure that captures future value", "Does not require a required rate of return to be set"],
  "Residual income is a dollar measure that builds in the required return, so any project with positive RI adds value and is encouraged. ROI, as a percentage, is better for comparing different-sized divisions. RI is still a short-term measure.");
C("ma1-58", 1, 2, "1.3", "Which is a measurement problem specific to calculating ROI?",
  ["Deciding how to allocate shared assets and how to value them", "Choosing the required rate of return for each division", "Converting non-financial measures into dollars", "Ranking projects that have negative residual income"],
  "Measuring 'average operating assets' raises allocation of jointly used assets and valuation (net realisable value, book value, net book value), which can materially change reported ROI.");
C("ma1-59", 1, 2, "1.3", "In a private hospital that competes on patient safety, nursing units are evaluated only on labour cost variances. The most likely consequence is:",
  ["Reduced staffing that improves cost results but raises patient risk", "Improved patient satisfaction and fewer re-admissions", "Higher labour costs as units overstaff to be safe", "Better alignment between departmental and hospital objectives"],
  "Narrow cost measures encourage cutting staffing or using less experienced staff, harming quality and reputation. Adding patient outcome and quality measures restores alignment with strategy.");
C("ma1-60", 1, 1, "1.3", "Customer retention rate and repeat sales belong to which of the readings' six performance measure areas?",
  ["Customer and stakeholder", "Internal business process", "People, capability and innovation", "Financial"],
  "Customer and stakeholder measures cover acquisition, retention, loyalty and perceived value. Internal process covers cycle time, rework and on-time delivery; people/capability covers training, engagement and R&D.");
C("ma1-61", 1, 2, "1.3", "An executive dashboard differs from a balanced scorecard mainly because a dashboard:",
  ["Focuses on timely, near real-time visibility of performance data", "Defines the strategic objectives and cause-and-effect links", "Uses only financial measures", "Is prepared once a year for the board"],
  "Dashboards focus on timely visibility, drill-down and exception alerts, rather than designing objectives and measures. They complement the BSC and strategy maps.");
C("ma1-62", 1, 2, "1.3", "Why should a revenue centre manager NOT be evaluated on ROI?",
  ["They have little influence over major costs and capital investment", "Revenue cannot be measured reliably", "ROI applies only to cost centres", "Revenue centres have no assets at all"],
  "Accountability should match controllability. A revenue centre manager influences pricing, volume and mix, not cost structures or investment, so measures such as revenue against budget and customer retention are used instead.");
C("ma1-63", 1, 3, "1.3", "A strong manager improves a poorly performing division, yet its results stay below other divisions. The readings' point is that:",
  ["Evaluating a manager is not the same as evaluating the unit", "The manager should be replaced because the unit is below average", "Absolute comparisons are the fairest basis for bonuses", "Responsibility accounting cannot be used in decentralised firms"],
  "Responsibility accounting should support learning and fairness. A manager can perform well even when the unit's results trail others, so relying solely on absolute comparisons is unwise.");
C("ma1-64", 1, 2, "1.3", "Performance measurement in a not-for-profit differs from a for-profit mainly because:",
  ["Success is defined more broadly, around mission, service quality and social impact", "Financial measures are prohibited in not-for-profits", "Not-for-profits cannot use balanced scorecards", "Not-for-profits have no stakeholders to report to"],
  "NPO stakeholders emphasise mission achievement, service quality, social impact and accountability; financial sustainability still matters (the BSC financial perspective focuses on sufficient resources to sustain the mission).");

// ---------- Topic 1 generated calculations ----------
N({ id: "mn1-roi", set: "calc", subj: "MA", t: 1, d: 1, src: "1.3", title: "Return on investment",
  gen: function (r) {
    var A0 = ri(r, 20, 90) * 50000, A1 = A0 + ri(r, -10, 20) * 25000, avg = (A0 + A1) / 2, OI = Math.round(avg * (0.06 + r() * 0.18) / 1000) * 1000;
    var ans = OI / avg * 100;
    return { kind: "num", unit: "%", dp: 1, q: "A division reports operating income of " + fm(OI) + ". Operating assets were " + fm(A0) + " at the start of the year and " + fm(A1) + " at the end. What is the division's ROI? (one decimal place)",
      ans: ans, traps: [{ v: OI / A1 * 100, why: "Used closing assets. ROI uses average operating assets." }, { v: OI / A0 * 100, why: "Used opening assets. ROI uses average operating assets." }, { v: OI / (A0 + A1) * 100, why: "Divided by the sum of opening and closing assets without halving it." }],
      steps: [{ label: "Average operating assets", v: avg, unit: "$" }],
      hints: ["ROI relates operating income to the investment in the centre.", "Average operating assets = (opening + closing) ÷ 2.", "ROI = operating income ÷ average operating assets"],
      x: "Average assets = (" + fm(A0) + " + " + fm(A1) + ") ÷ 2 = " + fm(avg) + ". ROI = " + fm(OI) + " ÷ " + fm(avg) + " = <b>" + ans.toFixed(1) + "%</b>." };
  } });
N({ id: "mn1-ri", set: "calc", subj: "MA", t: 1, d: 1, src: "1.3", title: "Residual income",
  gen: function (r) {
    var inv = ri(r, 10, 80) * 50000, rr = ri(r, 8, 14), OI = Math.round(inv * (rr + ri(r, -4, 8)) / 100 / 1000) * 1000;
    var ans = OI - inv * rr / 100; if (ans === 0) return null;
    return { kind: "num", allowNeg: true, q: "An investment centre has operating income of " + fm(OI) + " on an investment of " + fm(inv) + ". The required rate of return is " + rr + "%. What is residual income?",
      ans: ans, traps: [{ v: inv * rr / 100, why: "That's the required return (the capital charge), not residual income." }, { v: OI + inv * rr / 100, why: "Added the capital charge instead of deducting it." }, { v: OI - inv * (rr + 10) / 100, why: "Used the wrong rate. Check the required rate of return." }],
      steps: [{ label: "Capital charge (required return × investment)", v: inv * rr / 100, unit: "$" }],
      hints: ["Residual income is the profit left after charging for the capital used.", "Capital charge = required rate × investment.", "RI = operating income − (required rate × investment)"],
      x: "Capital charge = " + rr + "% × " + fm(inv) + " = " + fm(inv * rr / 100) + ". RI = " + fm(OI) + " − " + fm(inv * rr / 100) + " = <b>" + fm(ans) + "</b>." + (ans > 0 ? " Positive RI means the centre earns more than its required return." : " Negative RI means the centre earns less than its required return.") };
  } });
N({ id: "mn1-roiri", set: "calc", subj: "MA", t: 1, d: 3, src: "1.3", title: "ROI vs RI: which projects get accepted?",
  gen: function (r) {
    var cur = ri(r, 15, 22), coc = ri(r, 8, 12), names = ["A", "B", "C", "D"], rows = [], acc = 0;
    var rates = shuffleR(r, [cur + ri(r, 1, 4), cur - ri(r, 1, 3), coc + ri(r, 1, 3), coc - ri(r, 1, 2)]);
    var data = names.map(function (n, i) { var inv = ri(r, 2, 10) * 100000, p = Math.round(inv * rates[i] / 100 / 1000) * 1000; rows.push([n, fm(inv), fm(p)]); return { n: n, inv: inv, p: p, roi: p / inv * 100, ri: p - inv * coc / 100 }; });
    var roiAcc = data.filter(function (d) { return d.roi > cur; }).length, riAcc = data.filter(function (d) { return d.ri > 0; }).length;
    if (roiAcc === riAcc) return null;
    var diff = riAcc - roiAcc;
    return { kind: "num", unit: "n", q: "A division currently earns an ROI of " + cur + "%. The company's cost of capital, used for residual income, is " + coc + "%. Four independent projects are proposed:" + tbl(["Project", "Investment", "Annual profit"], rows) + "How many MORE projects would be accepted if the manager were judged on residual income instead of keeping divisional ROI above " + cur + "%?",
      ans: diff, traps: [{ v: riAcc, why: "That's the number accepted under RI, not the difference." }, { v: roiAcc, why: "That's the number accepted under the ROI rule, not the difference." }, { v: riAcc + roiAcc, why: "Added the two counts instead of taking the difference." }],
      steps: [{ label: "Projects accepted under ROI rule", v: roiAcc, unit: "n" }, { label: "Projects accepted under RI", v: riAcc, unit: "n" }],
      hints: ["Under the ROI rule, a project is accepted only if its ROI beats the division's current ROI.", "Under RI, accept any project with profit > investment × cost of capital.", "Difference = (number with RI > 0) − (number with ROI > current ROI)"],
      x: data.map(function (d) { return d.n + ": ROI " + d.roi.toFixed(1) + "%, RI " + fm(d.ri); }).join("; ") + ". ROI rule accepts " + roiAcc + "; RI accepts " + riAcc + ". Difference = <b>" + diff + "</b>." };
  } });
