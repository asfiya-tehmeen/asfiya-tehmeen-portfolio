/* ==========================================================================
   SITE CONTENT — edit this file to change projects, numbers and dashboards.
   Every number below comes from the project's own run outputs (reports/ in
   each repository). Keep it that way: do not add a number you have not run.
   ========================================================================== */

window.SITE = {
  name: "Asfiya Tehmeen",
  role: "Data Analyst & AI Engineer",
  base: "Dubai, UAE",
  email: "asfiyatehmeen@gmail.com",
  linkedin: "https://www.linkedin.com/in/asfiya-tehmeen/",
  github: "https://github.com/asfiya-tehmeen",
  newsletter: "https://www.linkedin.com/newsletters/pharmadash-7459285177010364416",
  year: 2026,
  version: "01"
};

/* data: "real" = real public data, "sim" = simulated (calibrated), "ai" = AI system */
window.PROJECTS = [
  {
    slug: "funnel-detective", code: "ML_001", tracks: ["analytics", "ml"], status: "shipped", color: "brick",
    title: "Funnel Detective",
    subtitle: "Explaining why marketplace conversion fell, then turning the answer into a sized experiment",
    domain: "Product analytics / Decomposition / LLM guardrails",
    data: "syn",
    dataNote: "Seeded synthetic marketplace events with 5 planted scenarios and clean negative controls; 10 held-out seeds for generalisation.",
    tagline: "A conversion drop is a question with several plausible answers. Only one of them is usually true.",
    question: "Did conversion fall because users changed, or because the traffic did?",
    answer: "Because the traffic did: a Kitagawa decomposition attributes −1.78pp of the −1.72pp drop to a shift toward paid social.",
    problem: "Listing-to-contact conversion fell from 10.4% to 8.7%. Was it a broken flow, a tracking bug, or simply more low-intent traffic? Teams often jump to the wrong fix.",
    stack: ["Python", "FastAPI", "Pydantic", "DuckDB", "pandas", "SciPy", "Next.js 15", "React 19", "TypeScript", "Recharts", "Claude API", "Docker Compose", "GitHub Actions"],
    repo: "https://github.com/asfiya-tehmeen/funnel-detective",
    img: "funnel",
    headline: { v: "−1.78pp", d: "of a −1.72pp conversion drop attributed to traffic mix (Kitagawa decomposition)" },
    results: [
      { v: "5 / 5", d: "planted scenarios recovered + 2 / 2 clean negative controls (default seed)", c: "brick" },
      { v: "79 / 80", d: "clean negative controls across 10 held-out seeds", c: "sage" },
      { v: "2,432", d: "users per arm for a 4-week test (experiment planner)", c: "navy" },
      { v: "114 + 12", d: "pytest + Vitest tests; 23 FastAPI endpoints", c: "mustard" }
    ],
    flow: [
      ["Seeded event generator", "184,993 cleaned synthetic events"],
      ["Data prep (SQL)", "quarantine, dedupe, sessionisation in DuckDB"],
      ["Kitagawa decomposition", "mix effect vs rate effect"],
      ["Segment scan", "FDR-controlled (Benjamini-Hochberg, Holm, Fisher / z-tests)"],
      ["Optional LLM planner", "Claude; no access to SQL or arithmetic"],
      ["Narrative validator", "5 checks, deterministic fallback"],
      ["Experiment planner", "MDE, power, sample size, impact model"]
    ],
    findings: [
      "<b>Mix vs rate:</b> paid social rose from 14% to 36% of sessions; that mix shift explains −1.78pp, while within-channel change was +0.07pp.",
      "<b>Faults found too:</b> Riyadh mobile-web failed submits rose from 0.6% to 27.3%, and 21% of Jeddah app sessions logged a submit with no lead ID (a tracking bug).",
      "<b>The LLM can't do the maths:</b> it plans and narrates; numbers come from code, and a validator checks schema, evidence, numbers, causal language and rejected hypotheses.",
      "<b>Diagnosis → decision:</b> the planner sizes a test at 2,432 users per arm for 4 weeks, or 1,222 for 8."
    ],
    figures: [
      ["diagnose.png", "Diagnose", "Decomposition of the conversion drop."],
      ["detect.png", "Detect", "Segment scan with FDR control."],
      ["decide.png", "Decide", "Experiment plan with sample size and power."],
      ["measure.png", "Measure", "Experiment readout."]
    ],
    limits: [
      "All data is synthetic, with planted scenarios.",
      "The validator's 5 checks are a proxy metric, not an outcome."
    ]
  },
  {
    slug: "listing-radar", code: "ML_002", tracks: ["analytics", "ml"], status: "shipped", color: "slate",
    title: "Listing Integrity Radar",
    subtitle: "Finding listing-quality problems with cited evidence, ranking them for limited reviewers, and measuring the fix",
    domain: "Trust & safety / Entity resolution / Causal inference",
    data: "syn",
    dataNote: "5,939 synthetic listings with planted issues, legitimate look-alike differences and a simulated correction effect.",
    tagline: "Flagging problems is easy. Not flagging legitimate differences, and proving the fix worked, is the hard part.",
    question: "Did fixing listings actually help, or would the metric have moved anyway?",
    answer: "A difference-in-differences estimate of −12.7pp sits far closer to the true −8.5pp than the naive before/after of −16.1pp.",
    problem: "Marketplaces have more listing issues than reviewers. They need evidence-backed findings, duplicate detection, a way to spend review time well, and an honest estimate of whether corrections changed anything.",
    stack: ["Python", "FastAPI", "pandas", "NumPy", "scikit-learn (TF-IDF)", "DuckDB", "Next.js", "TypeScript", "Vitest"],
    repo: "https://github.com/asfiya-tehmeen/listing-integrity-radar",
    img: "listing",
    headline: { v: "335 / 336", d: "legitimate unit, currency and period differences correctly not flagged" },
    results: [
      { v: "100%", d: "precision and recall on 5 finding categories (held-out seed 42)", c: "slate" },
      { v: "84.0% · 81.8%", d: "duplicate-pair precision · recall", c: "brick" },
      { v: "57 s → 0.1 s", d: "measurement endpoint latency after vectorising", c: "sage" },
      { v: "−12.7pp", d: "diff-in-diff estimate vs true −8.5pp (naive −16.1pp)", c: "mustard" }
    ],
    flow: [
      ["Listings", "5,939 synthetic listings"],
      ["Normalisation", "units, currency formats, periods reconciled"],
      ["Rules + extraction", "market-aware rules with field and text-span evidence"],
      ["Duplicate detection", "blocking + TF-IDF similarity + attribute comparison"],
      ["Capacity planner", "ranks findings against reviewer minutes per day"],
      ["Measurement", "difference-in-differences with modelled confounders"],
      ["Reviewer UI", "Next.js; results in DuckDB via atomic swap"]
    ],
    findings: [
      "<b>Precision through normalisation:</b> 335 of 336 legitimate discrepancies weren't flagged, and 97.3% of vague prices went to \"insufficient evidence\" instead.",
      "<b>Threshold sweeps matter:</b> dev-seed duplicate recall rose from 39% to 79% before landing at 81.8% on held-out data.",
      "<b>Prioritise by impact:</b> at 480 review minutes a day, the exposure-weighted strategy reached 72,999 impact vs 54,489 for severity-first.",
      "<b>Causal honesty:</b> the naive before/after overstates the effect (−16.1pp vs true −8.5pp); diff-in-diff gets −12.7pp, and the residual bias is documented."
    ],
    figures: [
      ["overview.png", "Overview", "Findings by category and market."],
      ["queue.png", "Review queue", "Evidence-cited findings ranked for reviewers."],
      ["planner.png", "Capacity planner", "Prioritisation strategies under a daily review budget."],
      ["measurement.png", "Measurement", "Difference-in-differences readout."]
    ],
    limits: [
      "All data is synthetic.",
      "The diff-in-diff estimate still carries residual bias (−12.7pp vs −8.5pp true)."
    ]
  },
  {
    slug: "retail-demand", code: "ML_003", tracks: ["analytics", "ml", "data"], status: "shipped", color: "mustard",
    title: "Retail Demand & Replenishment",
    subtitle: "A DuckDB star schema and LightGBM forecast, turned into reorder points and safety stock",
    domain: "Forecasting / Dimensional modelling / Retail",
    data: "syn",
    dataNote: "A public synthetic Kaggle dataset: five years of daily sales for 500 store-item series.",
    tagline: "A forecast is only useful once it becomes an order quantity.",
    question: "How much does a global model beat seasonal naive, and is that number honest?",
    answer: "29.4% lower MAE, but champion selection and sigma share one holdout, so the gain is likely optimistic.",
    problem: "Store managers need to know what to reorder and when. That takes a forecast, an estimate of its error, and a safety-stock rule, all on clean data.",
    stack: ["DuckDB", "SQL", "Python", "LightGBM", "Power BI"],
    repo: "https://github.com/asfiya-tehmeen/demand-forecasting-and-inventory-pipeline",
    img: "retail",
    headline: { v: "−29.4%", d: "MAE vs seasonal naive on a 92-day holdout across 500 series" },
    results: [
      { v: "913,000", d: "rows in the fact table; 15 tables across 4 SQL files", c: "mustard" },
      { v: "10 / 10", d: "data-quality gates passing (they halt the run on failure)", c: "sage" },
      { v: "5.894 vs 8.354", d: "MAE: LightGBM vs seasonal naive", c: "navy" },
      { v: "~90 s", d: "end-to-end runtime with one orchestrator", c: "brick" }
    ],
    flow: [
      ["POS sales", "5 years × 500 store-item series"],
      ["Staging + quality gates", "5 staging checks; halt on failure"],
      ["Star schema", "dimensions, ABC / XYZ classes, store tiers"],
      ["Horizon-safe features", "every lag ≥ forecast horizon; leakage gate"],
      ["Global LightGBM", "benchmarked against 2 baselines"],
      ["Safety stock", "z × σ × √lead time → reorder points"],
      ["Power BI", "4-page report from 10 exported CSVs"]
    ],
    findings: [
      "<b>Leakage blocked by construction:</b> every lag is at least the forecast horizon, enforced by a gate.",
      "<b>Accuracy into inventory:</b> forecast error becomes service-level safety stock (z × σ × √LT) with an assumed 7-day lead time.",
      "<b>Quality gates stop bad runs:</b> 10 automated checks halt the pipeline instead of producing a wrong report."
    ],
    figures: [
      ["page1-forecast-performance.png", "Forecast performance", "Power BI: accuracy against baselines."],
      ["page2-where-models-can-be-trusted.png", "Where models can be trusted", "Error by item class."],
      ["page3-replenishment-planner.png", "Replenishment planner", "Reorder points and safety stock."],
      ["page4-replenishment-integrity.png", "Replenishment integrity", "Checks on the replenishment outputs."]
    ],
    limits: [
      "The data is a synthetic Kaggle set.",
      "Champion selection and sigma share the same holdout, so the accuracy gain is likely optimistic."
    ]
  },
  {
    slug: "influencer-predictor", code: "ML_004", team: "Built during my role at Ta'seer", tracks: ["analytics", "ml"], status: "shipped", color: "navy",
    title: "Influencer Conversion & CPA Predictor",
    subtitle: "Predicting how many sales an influencer post will drive for a brand, and what each one costs",
    domain: "Prediction / Full-stack / Marketing",
    data: "syn",
    dataNote: "Seeded influencers and brands, with CSV import for real campaign results. Built during my role at Ta'seer.",
    tagline: "Follower count is the easiest number to buy and the worst one to rank by.",
    question: "Can a transparent formula rank influencers better than follower counts?",
    answer: "It surfaces the outliers: a 1.2M-follower account with 35% growth comes out at about $10.7k CPA, vs about $92 for the best performer.",
    problem: "Brands pick influencers by reach, then discover the cost per acquisition afterwards. They need a predicted CPA per brand before they pay, and predictions that improve as campaign results come in.",
    stack: ["TypeScript", "Next.js 15", "React 19", "Tailwind v4", "Drizzle ORM", "SQLite", "Zod", "Vitest", "Papa Parse"],
    repo: "https://github.com/asfiya-tehmeen/influencer-conversion-prediction-platform",
    headline: { v: "55", d: "passing unit tests across prediction, calibration and insights" },
    results: [
      { v: "25", d: "influencers ranked across 4 brands, 5 niches and 3 platforms", c: "navy" },
      { v: "n/(n+5)", d: "calibration weight blending observed CTR / CVR into benchmarks", c: "sage" },
      { v: "$10.7k vs $92", d: "CPA of a fake-growth account vs the best performer", c: "brick" },
      { v: "5 · 7", d: "database tables · server actions", c: "mustard" }
    ],
    flow: [
      ["Influencer + brand data", "seeded, plus CSV import (≤ 2 MB / 2,000 rows)"],
      ["Prediction formula", "effective reach × audience match × authenticity × CTR × CVR"],
      ["Authenticity penalties", "low engagement, growth spikes > 30% in 30 days, weak comments"],
      ["Calibration", "campaign results blended in with weight n/(n+5)"],
      ["CPA + confidence range", "range narrows as results accumulate (cap ±90%)"],
      ["Optimiser", "best mix under budget + what-if fee analysis"],
      ["Ranking table", "sortable, filterable, with per-row breakdown"]
    ],
    findings: [
      "<b>Transparent by design:</b> pure TypeScript functions, no black box, so every prediction can be explained row by row.",
      "<b>Predictions that learn:</b> calibration blends real campaign results into platform-and-niche benchmarks, and the confidence range tightens with more data.",
      "<b>Fake audiences cost money:</b> authenticity penalties push a fast-growing 1.2M-follower account to about $10.7k CPA."
    ],
    limits: [
      "Seeded data; no measured accuracy against real campaigns is reported here."
    ]
  },
  {
    slug: "payer-claims-risk", code: "ML_005", tracks: ["analytics", "ml", "health"], status: "shipped", color: "brick",
    title: "Payer Claims Risk Stratification",
    subtitle: "Finding members likely to become high-cost next year, beyond what last year's spend shows",
    domain: "Healthcare ML / Ranking / Claims",
    data: "syn",
    dataNote: "CMS DE-SynPUF Sample 1: synthetic Medicare claims for 116,352 beneficiaries.",
    tagline: "Ranking care outreach by last year's spend fills the list with people who are already getting better.",
    question: "Does a model find future high-cost members that a spend rule misses?",
    answer: "Yes: precision@100 of 52% vs 16% for the prior-spend rule, plus 676 members the rule never flags.",
    problem: "Insurers rank care-management outreach by prior spend, but regression to the mean fills that list with recovering patients. The team works the top of the list, so precision at their capacity is what matters.",
    stack: ["Python", "DuckDB", "SQL", "LightGBM", "scikit-learn", "SHAP", "Streamlit"],
    repo: "https://github.com/asfiya-tehmeen/payer-claims-risk-stratification",
    img: "payer",
    headline: { v: "52% vs 16%", d: "precision@100: LightGBM vs a prior-spend rule" },
    results: [
      { v: "60,013", d: "member modelling cohort from 116,352 raw records", c: "brick" },
      { v: "676", d: "model-only members; 12.43% became top-5% spenders vs 5.0% base", c: "sage" },
      { v: "51.1% vs 44.7%", d: "cost captured in the top 5,000: model vs rule", c: "navy" },
      { v: "4 tabs", d: "Streamlit dashboard incl. capacity and dollar-capture calculator", c: "mustard" }
    ],
    flow: [
      ["CMS DE-SynPUF", "5 raw files: beneficiary, claims, pharmacy"],
      ["All-text ingestion", "explicit casting keeps leading zeros in codes"],
      ["Member-year mart", "4 SQL models in DuckDB"],
      ["Cohort filters", "116,352 → 60,013 members, documented attrition"],
      ["Features (2008–09)", "cost trajectory, utilisation trend, chronic-condition velocity"],
      ["Models", "naive rule vs logistic regression vs LightGBM, 2010 outcome"],
      ["Streamlit + SHAP", "risk list with per-member explanations"]
    ],
    findings: [
      "<b>Evaluate at the operating point:</b> precision@100 (52% vs 16%) is how a care team works; logistic regression actually had the better PR-AUC (0.137 vs 0.117), and that's reported.",
      "<b>Find who the rule misses:</b> 676 model-only members became high-cost at 12.43%, against a 5.0% base rate.",
      "<b>Types can corrupt labels:</b> loading as text and casting explicitly stops leading zeros in diagnosis codes from being lost."
    ],
    figures: [
      ["5_1_cost_concentration.png", "Cost concentration", "How spend concentrates in a small share of members."],
      ["calibration_curve.png", "Calibration", "Predicted vs observed high-cost rate."],
      ["shap_summary.png", "SHAP", "Feature attributions for the LightGBM model."]
    ],
    limits: [
      "Synthetic CMS data. Logistic regression had the better PR-AUC (0.137 vs 0.117).",
      "The decedent filter is a stub, carrier claims are not loaded, and the dashboard may not use the model."
    ]
  },
  {
    slug: "denialguard",
    code: "HC_001",
    tracks: ["analytics", "health"],
    status: "shipped",
    question: "How much does machine learning add over a good claim scrubber?",
    answer: "About 5%, measured in AED recovered per coder hour.",
    color: "brick",
    title: "DenialGuard",
    subtitle: "Claims Denial Analytics for UAE Medical Insurance",
    domain: "Medical insurance / RCM / Analytics",
    data: "sim",
    dataNote: "Simulated claims in the published DHA eClaimLink format, with real CMS ICD-10-CM, NCCI and MUE edit files.",
    tagline: "Where does a hospital's revenue leak, and what does a model really add on top of a rule-based claim scrubber?",
    problem: "Every hospital already runs a claim scrubber. A revenue-cycle director needs to know where denied money goes, which claims coders should review today, and when a payer quietly changes its rules.",
    stack: ["Python", "DuckDB SQL", "LightGBM", "scikit-learn", "SHAP", "CUSUM", "pytest", "Power BI (DAX)"],
    repo: "https://github.com/asfiya-tehmeen/claims-denial-analysis",
    report: "https://github.com/asfiya-tehmeen/claims-denial-analysis/blob/main/reports/REPORT.md",
    headline: { v: "≈5%", d: "what ML adds over a good rule set, in AED per coder hour" },
    results: [
      { v: "AED 4.14M", d: "lost after resubmission (10.1% of AED 41.1M billed)", c: "navy" },
      { v: "+AED 19", d: "per coder hour from ML vs rules (95% CI +11 to +28)", c: "brick" },
      { v: "10 wks", d: "to catch a payer's authorisation-rule change, at 0.35 false alarms a month", c: "sage" },
      { v: "274 / 274", d: "Power BI values matching the SQL layer", c: "slate" }
    ],
    flow: [
      ["Claims simulator", "55,309 claims · 135,706 lines · eClaimLink fields"],
      ["Validation", "16 checks found every planted export problem"],
      ["Rule scrubber", "13 rules on real CMS NCCI / MUE edits"],
      ["SQL KPI layer", "DuckDB star schema: clean claim rate, first-pass yield, A/R days"],
      ["LightGBM + worklist", "time-based holdout · daily review list under fixed capacity"],
      ["Change detection", "binomial CUSUM on weekly authorisation denials"],
      ["Power BI", "RCM overview + payer scorecard · 25 DAX measures"]
    ],
    findings: [
      "<b>Revenue leakage:</b> 13.1% of net billed was denied initially and 10.1% (AED 4.14M of AED 41.1M) was still lost after resubmission. 86% of initially denied AED sat in avoidable categories.",
      "<b>Rules vs ML:</b> AUC rose from 0.846 (scrubber) to 0.902 (LightGBM) against a best achievable 0.916, yet AED recovered per coder hour moved only from AED 375 to AED 393. A good rule set already captures most of the money.",
      "<b>Payer behaviour:</b> the planted authorisation change was caught 10 weeks after it took effect (3 weeks after the first denied remittance arrived). A naive \"rate doubled\" rule raised 2.1 false alarms a month instead of 0.35.",
      "<b>Payment timeliness:</b> one payer settled only 37% of claims within the 45 days set by Dubai's PD-05-2025 directive (median 55 days).",
      "<b>Answer key:</b> 5 of 6 planted effects were recovered. The miss (a poorly documenting doctor masked by a facility effect) is explained in the memo, not tuned away."
    ],
    table: {
      head: ["Model (holdout months 19–24)", "AUC", "AUC-PR", "AED per coder hour"],
      rows: [
        ["Rule scrubber", "0.846", "0.496", "375 (CI 311–447)"],
        ["LightGBM", "0.902", "0.794", "393 (CI 330–465)"],
        ["Best achievable (true probabilities)", "0.916", "0.818", "—"]
      ]
    },
    figures: [
      ["aed-per-hour.png", "Rules vs ML", "AED recovered per coder hour at different review capacities."],
      ["change-detection.png", "Payer change detection", "Weekly authorisation denials with CUSUM alerts around the planted rule change."],
      ["shap.png", "Denial drivers", "SHAP summary of the LightGBM denial-risk model."],
      ["calibration.png", "Calibration", "Predicted vs observed denial rates by model."]
    ],
    limits: [
      "Claims are simulated (no public Gulf claim-level data exists) and every payer is fictional. Results show how well the method works, not real UAE denial rates.",
      "NCCI / MUE are US edits, used as a realistic stand-in for UAE payers' private edit sets.",
      "AED figures scale with the review assumptions (capacity, minutes per line, fix rates)."
    ]
  },
  {
    slug: "insurer-benchmark",
    code: "HC_002",
    tracks: ["analytics", "health"],
    status: "shipped",
    question: "Does an insurer's medical book tell a different story from the whole company?",
    answer: "Yes: Walaa goes from a 58% to a 119% loss ratio.",
    color: "navy",
    title: "KSA Health Insurer Benchmark",
    subtitle: "Medical-segment loss ratios from 30 financial filings",
    domain: "Medical insurance / Payer finance",
    data: "real",
    dataNote: "Real data: interim and annual filings of 7 Tadawul-listed insurers (2023–2025), cross-checked against Milliman KSA industry data.",
    tagline: "Whole-company ratios hide the health business. Pulling the medical segment out of each filing changes who looks good.",
    problem: "Only Bupa Arabia is a medical-only insurer. The other six also sell motor and property cover, so their headline loss ratios are not a health-insurance benchmark.",
    stack: ["Python", "pdfplumber", "RapidOCR", "DuckDB SQL", "pandas", "pytest", "Power BI (DAX)"],
    repo: "https://github.com/asfiya-tehmeen/ksa-insurer-benchmark",
    report: "https://github.com/asfiya-tehmeen/ksa-insurer-benchmark/blob/main/reports/REPORT.md",
    headline: { v: "58% → 119%", d: "Walaa's whole-company vs medical loss ratio" },
    results: [
      { v: "30", d: "filings extracted (OCR for scanned statements)", c: "navy" },
      { v: "0 / 52", d: "errors in a random audit of extracted values", c: "sage" },
      { v: "92–119%", d: "medical loss ratios vs 58–98% whole-company", c: "brick" },
      { v: "57", d: "periods where segment totals reconcile to the consolidated statements", c: "slate" }
    ],
    flow: [
      ["30 PDF filings", "Saudi Exchange + investor-relations pages"],
      ["Extraction", "pdfplumber text layer · RapidOCR for scanned pages"],
      ["Segment notes", "medical vs total, insurer × period × segment"],
      ["Reconcile + audit", "subtotals, segments = totals, Milliman cross-check, 10% audit"],
      ["DuckDB SQL views", "medical ratios · market share · period change · peer rank"],
      ["Power BI", "one-page benchmark, DAX matches SQL for all 7 insurers"]
    ],
    findings: [
      "<b>The segment split re-ranks the market.</b> Walaa looks like the best performer on whole-company loss ratio (58%), but its medical book runs at 119%.",
      "<b>Small medical books, weak medical results.</b> The three carriers with the smallest medical share (Walaa 18%, Al Rajhi Takaful 27%, GIG 28%) have the highest medical loss ratios (108–119%) and negative medical margins.",
      "<b>The leaders are close.</b> Tawuniya (91.5%) and Bupa Arabia (92.4%) both run medical service margins of about +7%.",
      "<b>The sample tracks the sector.</b> In FY2024 the six insurers with full-year filings covered 59.5% of sector medical revenue at a 97.0% loss ratio, against Milliman's 96.2% for the sector."
    ],
    table: {
      head: ["Insurer", "Medical share", "Medical loss ratio", "Medical margin", "Whole-company LR"],
      rows: [
        ["Tawuniya", "72%", "91.5%", "+7.7%", "83.5%"],
        ["Bupa Arabia", "100%", "92.4%", "+7.2%", "92.4%"],
        ["Malath", "49%", "97.0%", "+2.7%", "98.4%"],
        ["Medgulf", "80%", "98.5%", "+0.6%", "90.0%"],
        ["GIG (Saudi)", "28%", "108.0%", "−7.4%", "80.9%"],
        ["Al Rajhi Takaful", "27%", "112.8%", "−12.8%", "84.0%"],
        ["Walaa", "18%", "119.4%", "−19.3%", "58.4%"]
      ],
      note: "Pooled 2024Q1–2025Q2, printed quarters, gross of reinsurance. Loss ratio = insurance service expenses / insurance revenue (IFRS 17)."
    },
    dashboard: ["dashboard.jpg", "Power BI · Medical insurer benchmark"],
    figures: [
      ["medical-vs-total.png", "Medical vs whole-company", "Medical-segment loss ratio against the whole-company figure for each insurer."],
      ["quarterly-trend.png", "Quarterly trend", "Medical loss ratio by quarter and insurer."]
    ],
    limits: [
      "Few insurers and periods: intervals use n = 5 quarters and ignore autocorrelation.",
      "The loss ratio includes directly attributable expenses under IFRS 17, so it is not a pure claims ratio. Ratios are gross of reinsurance.",
      "UAE insurers were screened but none publishes a medical-only segment (Dubai Insurance reports \"Life and Medical\" together)."
    ]
  },
  {
    slug: "devicewatch",
    code: "HC_003",
    tracks: ["analytics", "health"],
    status: "shipped",
    question: "Do adverse-event signals actually warn before a device recall?",
    answer: "Barely: 78% of recalls flagged early, but 75% of random dates too.",
    color: "sage",
    title: "DeviceWatch",
    subtitle: "Would adverse-event signals have flagged device recalls early?",
    domain: "Medtech / Post-market surveillance",
    data: "real",
    dataNote: "Real data: openFDA MAUDE adverse-event reports and FDA device recalls (US), infusion pumps and ventilators / CPAP.",
    tagline: "An honest backtest: replay the data month by month, then ask whether the signals beat random dates.",
    problem: "Most MAUDE analyses quietly use reports that arrived after the event they claim to predict. A safety team needs to know how early a signal really fires, and how many false alarms it costs.",
    stack: ["Python", "DuckDB SQL", "SciPy", "rapidfuzz", "openFDA API", "pytest", "Power BI (DAX)"],
    repo: "https://github.com/asfiya-tehmeen/device-safety-signal-detection",
    report: "https://github.com/asfiya-tehmeen/device-safety-signal-detection/blob/main/reports/REPORT.md",
    headline: { v: "78% vs 75%", d: "recalls flagged in advance vs random dates (p = 0.08)" },
    results: [
      { v: "2.55M", d: "MAUDE reports processed (2015–2026)", c: "navy" },
      { v: "279", d: "FDA recall events used as ground truth", c: "brick" },
      { v: "72%", d: "of active firm-months where the PRR/ROR signal fires", c: "mustard" },
      { v: "25", d: "tests, incl. a no-future-data test that fails on an injected leak", c: "sage" }
    ],
    flow: [
      ["openFDA API", "monthly windows (API paging cap) · device events + recalls"],
      ["DuckDB raw → clean", "dedupe on report number, date checks, recall events"],
      ["Firm harmonisation", "rapidfuzz + manual overrides at parent level"],
      ["As-of signals", "PRR / ROR with 95% CI + Poisson trend, only data received by month M"],
      ["Backtest vs recalls", "hits, lead time, precision, false alarms per month"],
      ["Random-date null test", "200 random dates per recall"],
      ["Power BI", "method comparison dashboard"]
    ],
    findings: [
      "<b>The headline looks good.</b> The sensitive PRR/ROR rule flagged 78.1% of recalls in advance with a median lead of 23 months.",
      "<b>The null test says why not to trust it.</b> Moved to random dates, the same rule \"flags\" 75.3% of recalls (p = 0.08), because it fires in 72% of active firm-months. Timing carries almost no information.",
      "<b>A simple baseline does as well.</b> \"Count above the 12-month mean + 2 SD\" flagged 72.8% of recalls while firing in only 17% of firm-months, with the best precision (0.31 vs 0.26).",
      "<b>Case study:</b> for the June 2021 Philips CPAP recall, the strongest signal (DEGRADED, PRR 54.7) fired about 2 weeks before the recall, not months.",
      "<b>Data artefact found:</b> one manufacturer files 86% of general infusion-pump reports, including an unexplained surge of about 888k reports in 2022."
    ],
    table: {
      head: ["Method", "Recalls flagged early", "Median lead", "Precision", "Random-date rate"],
      rows: [
        ["PRR/ROR + trend, sensitive", "78.1%", "23.1 mo", "0.261", "75.3%"],
        ["PRR/ROR + trend, strict", "72.4%", "23.1 mo", "0.243", "70.0%"],
        ["Baseline: mean + 2 SD", "72.8%", "17.0 mo", "0.309", "71.6%"]
      ]
    },
    dashboard: ["dashboard.png", "Power BI · DeviceWatch"],
    figures: [
      ["null-test.png", "Real vs random dates", "Share of recalls flagged when each recall is moved to 200 random dates; the dot is the real dates."],
      ["monthly-reports.png", "Reporting surges", "Monthly MAUDE reports by product code, including the 2021–22 infusion-pump spike and post-recall CPAP reporting."],
      ["evaluation.png", "Method evaluation", "Recall rate, precision and false alarms by method and threshold."]
    ],
    limits: [
      "MAUDE is voluntary and unverified; FDA states it cannot give incidence rates or show causation.",
      "No sales denominator, so large firms report more simply from market share.",
      "US data only. A flagged device is not shown to be unsafe, and this is not FDA's or SFDA's actual signal process."
    ]
  },
  {
    slug: "fair-targets",
    code: "HC_004",
    tracks: ["analytics", "health"],
    status: "shipped",
    question: "Does the Hijri calendar matter for a pharma sales forecast?",
    answer: "Yes: 10.3% vs 12.1% error in Ramadan months.",
    color: "mustard",
    title: "Fair Targets",
    subtitle: "Ramadan-aware forecasting and incentive fairness for a GCC pharma affiliate",
    domain: "Pharma commercial / Sales force effectiveness",
    data: "sim",
    dataNote: "Simulated affiliate (fictional \"Nakheel Pharma\") calibrated to public GASTAT, IDF and SFDA data. Results show method performance, not real outcomes.",
    tagline: "A target is fair when every rep has about the same probability of hitting it.",
    problem: "Ramadan moves about 11 days earlier every year, so a model that learns \"March is weak\" is wrong the next year. And \"last year + X%\" targets punish reps after a strong year.",
    stack: ["Python", "DuckDB SQL", "statsforecast", "LightGBM", "hijridate", "Monte Carlo", "pytest", "Power BI (DAX)"],
    repo: "https://github.com/asfiya-tehmeen/pharma-sales-forecast-incentives",
    report: "https://github.com/asfiya-tehmeen/pharma-sales-forecast-incentives/blob/main/reports/REPORT.md",
    headline: { v: "27.0% → 10.4%", d: "forecast error (WAPE), seasonal naive vs Hijri-aware LightGBM" },
    results: [
      { v: "10.4%", d: "WAPE for the Hijri-aware LightGBM (seasonal naive 27.0%)", c: "navy" },
      { v: "10.3%", d: "WAPE in Ramadan months vs 12.1% for a Gregorian-only model", c: "mustard" },
      { v: "5 / 6", d: "planted market effects recovered against a hidden answer key", c: "sage" },
      { v: "22 / 22", d: "Power BI validation checks against the warehouse", c: "slate" }
    ],
    flow: [
      ["Seeded generator", "40 reps · 3 products · 36 months · hidden answer key"],
      ["SQL validation", "29,134 rows: duplicates, restatements, valid returns"],
      ["Warehouse", "fact_sales, fact_targets, Hijri date dimension, KPI views"],
      ["Forecast ladder", "seasonal naive → ETS → LightGBM, rolling-origin backtest"],
      ["Fairness", "each target's percentile in its territory's forecast"],
      ["Incentive simulation", "two target rules × 10,000 Monte Carlo years"],
      ["Power BI", "fairness dashboard + territory drill-through"]
    ],
    findings: [
      "<b>The Hijri calendar matters.</b> The Hijri-aware LightGBM cut WAPE to 10.4% (seasonal naive 27.0%, ETS 12.5%) and to 10.3% in Ramadan/Eid months, against 12.1% for the same model with Gregorian features only.",
      "<b>The ledger rebuilds to the cent.</b> SQL validation quarantined 14 invalid rows, removed 200 duplicates, resolved 117 restatements and kept 4,034 valid negative returns.",
      "<b>Fairness flags: full recall, low precision.</b> All 5 planted unfair territories were flagged in the right direction, but with 22 flags in total (23% precision), because the forecast ranges were overconfident.",
      "<b>The \"obvious\" fix backfires.</b> A pure potential-based split raised payout inequality (Gini 0.37 vs 0.10) and zero-payout reps (25.2% vs 0.3%), so the memo recommends a corrected \"last year + X%\" rule."
    ],
    table: {
      head: ["Model", "WAPE", "Bias", "WAPE Feb–Apr 2025 (Ramadan/Eid)"],
      rows: [
        ["Seasonal naive", "27.0%", "+1.5%", "31.5%"],
        ["ETS", "12.5%", "+1.8%", "15.1%"],
        ["LightGBM, Gregorian only", "11.1%", "+1.3%", "12.1%"],
        ["LightGBM, Hijri-aware", "10.4%", "+2.2%", "10.3%"]
      ],
      note: "Rolling-origin backtest, 3,600 forecasts per model, 1–3 months ahead."
    },
    dashboard: ["dashboard.png", "Power BI · 2025 Targets, Fair or Not?"],
    figures: [
      ["national-sales.png", "National sales", "Monthly sales by product with launch, generic entry and stock-outs."],
      ["wape-by-model.png", "Forecast accuracy", "WAPE by model and product."],
      ["target-percentiles.png", "Target fairness", "Where each territory's target sits in its forecast distribution."],
      ["rule-comparison.png", "Incentive rules", "Payout cost and fairness under two target-setting rules."]
    ],
    limits: [
      "Everything is simulated; planted effects are cleaner than reality and an answer key makes recovery easier than in practice.",
      "Results are for one seed (42).",
      "The 12-month forecast intervals are too narrow, which is what limits fairness-flag precision."
    ]
  },
  {
    slug: "sfda-drug-prices",
    code: "HC_005",
    tracks: ["analytics", "health"],
    status: "shipped",
    question: "Does more competition make Saudi generics cheaper?",
    answer: "No detectable effect (p = 0.996); the molecule sets the price.",
    color: "slate",
    title: "SFDA Drug Price Structure",
    subtitle: "How 8,171 Saudi-registered drugs are priced against their comparators",
    domain: "Pharma market access / Pricing",
    data: "real",
    dataNote: "Real data: the public SFDA Drugs List (Saudi Arabia), scraped 2026-11-09 with throttling. The raw data is not republished.",
    tagline: "Pricing teams compare a product with its comparators. This shows where each product sits.",
    problem: "Which registered drugs are priced out of line with comparable products, and does competition change the gap between unbranded and brand-named products?",
    stack: ["Python", "BeautifulSoup", "pandas", "DuckDB SQL", "SciPy", "statsmodels", "LightGBM", "SHAP", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/sfda-drug-price-analysis",
    report: "https://github.com/asfiya-tehmeen/sfda-drug-price-analysis/blob/main/reports/REPORT.md",
    headline: { v: "0.95", d: "median unbranded vs brand-named price ratio, like for like" },
    results: [
      { v: "8,171", d: "products cleaned from 413 list pages (98.9% of strengths parsed)", c: "navy" },
      { v: "247", d: "like-for-like cells (molecule × form × strength)", c: "slate" },
      { v: "p = 0.996", d: "competition has no detectable effect on the price gap", c: "brick" },
      { v: "216", d: "products priced far from comparators, flagged for review", c: "mustard" }
    ],
    flow: [
      ["Throttled scraper", "460 pages · 1 request / 2.5 s · cached and resumable"],
      ["Parse + clean", "strength parsing, combinations, dosage groups, data-quality table"],
      ["Features", "unbranded flag, competitor counts per molecule"],
      ["Statistics", "bootstrap CIs · Spearman · Kruskal-Wallis with Holm correction"],
      ["Models", "OLS + LightGBM, GroupKFold by molecule, SHAP"],
      ["SQL reproduction", "DuckDB cleaning + aggregates reconciled with pandas row by row"]
    ],
    findings: [
      "<b>About 5% cheaper, like for like.</b> Unbranded products list at a median 0.95 of brand-named products of the same molecule, form and strength (95% bootstrap CI 0.95–1.00).",
      "<b>Competition does not move the gap.</b> Spearman rho 0.00 (p = 0.996); Kruskal-Wallis across competition bands p = 0.24.",
      "<b>The molecule is the price.</b> On molecules the model has never seen, LightGBM reaches RMSE 1.89 on the log scale vs 2.05 for a dosage-group baseline (R² 0.23 vs 0.09).",
      "<b>Gene and cell therapies are their own tier</b> (about 1.5M to 14.4M list price) and are excluded from the statistics.",
      "<b>A hand-check of my own flag</b> showed about two thirds of \"brand-named\" rows are branded generics, so this is not an originator-vs-generic comparison, and the report says so."
    ],
    figures: [
      ["price-by-brandtype.png", "Unbranded vs brand-named", "Price distribution by brand type (log scale)."],
      ["competition.png", "Competition", "Price ratio against the number of competing registrations."],
      ["price-by-form.png", "Dosage form", "Price distribution by dosage form."],
      ["shap.png", "Model drivers", "SHAP importance for the LightGBM price model."]
    ],
    limits: [
      "List prices, not tender or reimbursed prices; one snapshot; no sales volume.",
      "No pack size or strength unit in the list, so a flagged product is a question for review, not proof of overpricing.",
      "Saudi only (the UAE price list is not public)."
    ]
  },
  {
    slug: "flight-ops", code: "DE_001", tracks: ["data"], status: "shipped", color: "slate",
    title: "Flight Ops Lakehouse",
    subtitle: "A Databricks medallion pipeline over US flight and weather data, reconciled to the DOT's published totals",
    domain: "Data engineering / Lakehouse / Aviation",
    data: "real",
    dataNote: "Real data: US DOT on-time performance for January 2024 and Open-Meteo hourly weather archives.",
    tagline: "If the pipeline's totals don't match the official ones, nothing built on top can be trusted.",
    question: "Does a delay model beat a simple trailing-rate rule?",
    answer: "No: AUC-PR 0.197 vs 0.210 for the baseline, and leaking departure delay would have faked 0.833.",
    problem: "Operations teams need on-time performance by route, carrier, airport and hour. The data arrives in mixed time zones, weather has to be joined by airport and hour, and any delay model is easy to fool with leaked features.",
    stack: ["Databricks", "PySpark", "Delta Lake", "Unity Catalog", "Databricks SQL", "scikit-learn", "MLflow", "Open-Meteo API", "Power BI"],
    repo: "https://github.com/asfiya-tehmeen/flight-delay-ops-data-pipeline",
    img: "flightops",
    headline: { v: "582,425", d: "flights reconciled exactly to DOT totals (72.82% on-time vs 72.8% published)" },
    results: [
      { v: "14", d: "Delta tables across bronze / silver / gold, 9 notebooks", c: "slate" },
      { v: "100%", d: "weather join hit rate (582,425 of 582,425 flights)", c: "sage" },
      { v: "0.833 vs 0.197", d: "AUC-PR with vs without the leaked feature", c: "brick" },
      { v: "10", d: "dashboard SQL datasets in Databricks SQL", c: "navy" }
    ],
    flow: [
      ["DOT + Open-Meteo", "on-time data and hourly weather (~36 batched requests)"],
      ["Bronze", "idempotent, append-only ingestion"],
      ["Silver", "UTC normalisation, in-notebook quality gates"],
      ["Gold", "aggregates + reconciliation to DOT published totals"],
      ["Feature allow-list", "assertions block leaked features"],
      ["Delay models", "baseline vs logistic regression vs gradient boosting, MLflow"],
      ["Databricks SQL dashboard", "route, carrier, airport and time-block views"]
    ],
    findings: [
      "<b>Reconcile before you report:</b> the gold layer matches the DOT's published totals exactly (582,425 flights, 22,073 cancellations, 72.82% on-time vs 72.8%).",
      "<b>A leakage demo, on purpose:</b> including departure delay lifts AUC-PR to 0.833; the honest model without it gets 0.197. A feature allow-list with assertions and a chronological split (test: 25–31 Jan) prevent it.",
      "<b>The baseline won:</b> a trailing-rate baseline scored 0.210 AUC-PR, beating logistic regression (0.197), and the report says so.",
      "<b>Every flight got weather:</b> 100% join hit rate on origin airport and departure hour."
    ],
    figures: [
      ["daily-trend.png", "Daily trend", "Databricks SQL dashboard: on-time performance by day."],
      ["carriers.png", "Carriers", "On-time performance by carrier."],
      ["worst-routes.png", "Worst routes", "Routes with the lowest on-time rate."],
      ["time-of-day.png", "Time of day", "Delay rate by departure time block."]
    ],
    limits: [
      "One month of data (January 2024).",
      "Results are taken from the README; Databricks run outputs are not saved in the repo."
    ]
  },
  {
    slug: "cdc-warehouse", code: "DE_002", tracks: ["data"], status: "shipped", color: "navy",
    title: "Transaction Warehouse with CDC",
    subtitle: "A DuckDB warehouse over a core-banking change stream with point-in-time history, anomaly rules and lineage",
    domain: "Data engineering / CDC / Banking",
    data: "sim",
    dataNote: "Simulated Debezium-style change events from a core-banking system, with injected anomalies for scoring.",
    tagline: "Every number in a bank's warehouse should trace back to the exact change event that produced it.",
    question: "Can a warehouse prove every number back to the change event that produced it?",
    answer: "Yes: 14 of 14 reconciliation checks pass, and a trace command walks a figure back to its source file, line and LSN.",
    problem: "Core-banking change streams replay, arrive out of order and overwrite history. Analysts need point-in-time answers (what did this account look like last March?) and auditors need lineage.",
    stack: ["Python", "DuckDB", "SQL", "pytest", "GitHub Actions"],
    repo: "https://github.com/asfiya-tehmeen/transaction-data-warehouse-with-cdc",
    headline: { v: "~43,000", d: "change events loaded idempotently; about 400 replayed duplicates skipped" },
    results: [
      { v: "~800 · 1,100", d: "customer and account versions kept with SCD Type 2", c: "navy" },
      { v: "0.82–1.00", d: "precision of 6 anomaly rules (recall 0.92–1.00)", c: "brick" },
      { v: "14 / 14", d: "reconciliation checks passing across 7 schemas", c: "sage" },
      { v: "3.10 · 3.12", d: "Python versions in the GitHub Actions test matrix", c: "slate" }
    ],
    flow: [
      ["Event simulator", "Debezium-style change events, 61 batch files"],
      ["Idempotent loader", "LSN de-duplication + contiguity checks"],
      ["Staging", "typed, validated events"],
      ["SCD Type 2 dimensions", "hash-based change detection, tombstones, unknown member"],
      ["Facts + anomaly rules", "6 scored SQL rules with JSON evidence"],
      ["Reconciliation", "14 checks across 7 schemas, 9 SQL files"],
      ["Lineage", "twh trace: figure → file, line and LSN"]
    ],
    findings: [
      "<b>Idempotency by LSN:</b> replaying files is safe; about 400 duplicates were skipped and gaps in the sequence are detected.",
      "<b>History you can query:</b> SCD Type 2 keeps every customer and account version, with tombstones for deletes and an unknown member for late-arriving keys.",
      "<b>Rules with evidence:</b> 6 anomaly rules score suspicious activity with precision 0.82–1.00 and recall 0.92–1.00 on injected anomalies, each emitting JSON evidence.",
      "<b>Integrity is tested:</b> 14 of 14 reconciliation checks pass, and pytest runs in CI on two Python versions."
    ],
    limits: [
      "All data is synthetic.",
      "Real Debezium and Postgres, a dbt port, Kafka streaming and a dashboard are on the roadmap, not built."
    ]
  },
  {
    slug: "reconciliation-engine", code: "DE_003", tracks: ["data"], status: "shipped", color: "mustard",
    title: "Multi-Rail Reconciliation Engine",
    subtitle: "Reconciling processor files, an internal ledger and on-chain data, and classifying every break",
    domain: "Fintech / Reconciliation / Data integrity",
    data: "syn",
    dataNote: "Synthetic processor and ledger files with injected breaks, plus immutable Etherscan snapshots for the on-chain rail.",
    tagline: "Money systems fail quietly: a timing lag here, an amount off by a cent there.",
    question: "Can you rebuild a stablecoin balance from raw transfers, to the last decimal?",
    answer: "Yes: 4,459,705.936067 USDC across 149 transfers, exactly matching Etherscan's reported balance (gap 0).",
    problem: "A payments company holds money across card processors, its own ledger and blockchains. Finance needs every break found and explained, and reserves backing proven daily.",
    stack: ["Python 3.11 (stdlib only)", "SQLite", "Etherscan API", "Decimal", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/multi-rail-transaction-reconciliation-engine",
    headline: { v: "gap 0", d: "rebuilt USDC balance vs Etherscan across 149 transfers" },
    results: [
      { v: "216 + 80", d: "processor and on-chain items matched; every injected break classified", c: "mustard" },
      { v: "0.9619", d: "USDC reserves coverage on the demo date (7-day min 0.9607)", c: "navy" },
      { v: "17 · 9", d: "source modules · SQLite tables", c: "slate" },
      { v: "29", d: "pytest tests", c: "sage" }
    ],
    flow: [
      ["Three sources", "processor CSV · ledger CSV · Etherscan"],
      ["Normalisers", "one canonical event model"],
      ["SQLite store", "idempotent ingestion with run IDs"],
      ["Rail-specific matching", "per-rail amount and time tolerances"],
      ["Break classification", "AMOUNT_MISMATCH · TIMING_LAG · UNMATCHED_LEDGER · ORPHAN_EXTERNAL"],
      ["Reserves coverage", "claimed vs verified on-chain balances, daily"],
      ["Audit tools", "--verify digest, trace command re-adds reported amounts"]
    ],
    findings: [
      "<b>Exact money:</b> Python Decimal everywhere, and a trace command that re-adds any reported amount.",
      "<b>Reproducible runs:</b> source files and events are hashed, so a --verify digest proves a report hasn't changed.",
      "<b>Every break named:</b> all injected breaks land in one of 4 categories, with per-rail tolerances.",
      "<b>Stdlib only:</b> no third-party dependencies to audit."
    ],
    limits: [
      "Demo figures are synthetic.",
      "The live Etherscan run had no ledger loaded, so its 119 orphan items are not real breaks."
    ]
  },
  {
    slug: "governed-trading", code: "DE_004", tracks: ["data"], status: "early", color: "brick",
    statusNote: "Built and tested locally (Pub/Sub emulator, local landing files). Not yet run on BigQuery or GCP; role-based access and failure injection are still to build.",
    title: "Governed Trading Data Platform",
    subtitle: "Contract-validated streaming into BigQuery that blocks month-end reports when data checks fail",
    domain: "Data engineering / Data contracts / Fintech",
    data: "syn",
    dataNote: "Live Deriv WebSocket ticks plus simulated trades and clients, landed locally through a Pub/Sub emulator.",
    tagline: "A compliance report should fail loudly before it's ever silently wrong.",
    question: "Can bad data be stopped before it reaches a regulated report?",
    answer: "Locally, yes: contracts route invalid messages to a dead-letter table, and Airflow quality checks fail the run before dbt builds.",
    problem: "Month-end client statements and exposure reports are regulated. A late feed, a renamed column or a duplicate trade must stop the pipeline, not reach a client.",
    stack: ["Python", "Pub/Sub (emulator)", "BigQuery", "dbt", "Airflow", "Docker", "GitHub Actions"],
    repo: "https://github.com/asfiya-tehmeen/governed-trading-data-platform",
    headline: { v: "3", d: "YAML data contracts; invalid messages routed to a dead-letter table" },
    results: [
      { v: "11", d: "dbt models with enforced contracts (staging → marts → reports, PII)", c: "brick" },
      { v: "2", d: "Airflow DAGs running 5 kinds of quality check before dbt", c: "navy" },
      { v: "3σ", d: "volume anomaly check against a 7-day baseline", c: "mustard" },
      { v: "34", d: "pytest functions that need no cloud access", c: "sage" }
    ],
    flow: [
      ["Deriv ticks + simulator", "WebSocket prices, simulated trades and clients"],
      ["Pub/Sub (emulator)", "message transport"],
      ["Contract-validating loader", "3 YAML contracts; failures → dead-letter table"],
      ["Airflow DAGs", "hourly + month-end: schema drift, freshness, completeness, duplicates, volume"],
      ["dbt", "star schema, model contracts, PII model"],
      ["Regulated reports", "month-end client statement + exposure report"]
    ],
    findings: [
      "<b>Contracts at the edge:</b> schemas are enforced on ingestion, so a bad message never reaches staging.",
      "<b>Fail before you build:</b> Airflow runs schema-drift, freshness, completeness, duplicate and volume checks and fails the run loudly on any breach.",
      "<b>A dedup bug found by reading the data:</b> Deriv's tick.id is a subscription id, so ticks are keyed on symbol and epoch time.",
      "<b>Verified locally:</b> a 20-second run produced 45 ticks, 19 trades and 50 clients, all valid against the contracts."
    ],
    limits: [
      "Never run on BigQuery or GCP; local-run figures only.",
      "Role-based access and failure injection are planned, not built."
    ]
  },
  {
    slug: "delivery-ops", code: "DE_005", tracks: ["data"], status: "shipped", color: "sage",
    title: "Real-Time Delivery Ops Pipeline",
    subtitle: "A streaming-style order-event pipeline that finds SLA breaches and driver bottlenecks by zone and hour",
    domain: "Streaming / Operations analytics / Delivery",
    data: "sim",
    dataNote: "A simulated order-event stream for 6 zones with a 45-minute SLA, about 1% duplicate events and up to 45 seconds of timestamp jitter.",
    tagline: "Averages hide the hour and the zone where operations actually break.",
    question: "Where and when do deliveries actually break their SLA?",
    answer: "North Hub at 20:00: a 99% breach rate, against 32.3% overall.",
    problem: "Delivery apps need to see, by zone and hour, where orders miss their SLA and whether drivers are the bottleneck, from an event stream with duplicates and jitter.",
    stack: ["Python", "queue.Queue", "SQLite", "pandas", "Streamlit", "Plotly", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/real-time-delivery-ops-pipeline",
    img: "delivery",
    headline: { v: "32.3%", d: "overall SLA breach rate; 99% for North Hub at 20:00" },
    results: [
      { v: "40,392", d: "events processed into 6,710 orders (399 duplicates dropped)", c: "sage" },
      { v: "9.6 min", d: "ETA mean absolute error of a deliberately naive formula", c: "brick" },
      { v: "59%", d: "driver utilisation overall, 100% at peak", c: "navy" },
      { v: "5", d: "pytest tests on deduplication and metrics", c: "mustard" }
    ],
    flow: [
      ["Event generator", "placed → picked up → in transit → delivered, 6 zones"],
      ["Bounded queue", "producer / consumer on queue.Queue"],
      ["Deduplication", "by event ID"],
      ["Order-state assembly", "one row per order lifecycle"],
      ["SQLite", "5 tables"],
      ["Metrics", "zone × hour breach, utilisation, weighted bottleneck score"],
      ["Streamlit dashboard", "Plotly views of bottlenecks, heatmaps and map"]
    ],
    findings: [
      "<b>Zone × hour beats averages:</b> 32.3% of orders breach overall, but North Hub at 20:00 breaches 99%.",
      "<b>A bottleneck score:</b> utilisation, breach rate and driver wait combined into one weighted ranking.",
      "<b>ETA honesty:</b> quoted ETAs run 5.8 minutes optimistic; only 43% land within ±5 minutes.",
      "<b>Messy by design:</b> duplicates and jitter are generated on purpose, so dedup and ordering are tested."
    ],
    figures: [
      ["dashboard-overview.jpg", "Overview", "Streamlit dashboard: orders, breach rate and utilisation."],
      ["dashboard-bottlenecks.jpg", "Bottlenecks", "Weighted bottleneck score by zone."],
      ["dashboard-heatmaps.jpg", "Heatmaps", "Breach rate by zone and hour."],
      ["dashboard-map.jpg", "Map", "Zone-level view."]
    ],
    limits: [
      "All data is simulated.",
      "The ETA is a naive formula, not a trained model."
    ]
  },
  {
    slug: "travel-rule", code: "DE_006", tracks: ["data"], status: "shipped", color: "slate",
    title: "Travel Rule Compliance Simulator",
    subtitle: "Simulating FATF Travel Rule data exchange between crypto providers, with encryption, fault injection and audit traces",
    domain: "Compliance engineering / Cryptography / Crypto",
    data: "syn",
    dataNote: "Simulated providers, directory and network; simplified, non-legal rules for 5 jurisdictions.",
    tagline: "Compliance logic is only as good as the audit trail that explains each decision.",
    question: "Can a compliance decision be explained byte by byte?",
    answer: "Every decision writes an audit trace, down to a 1,608-byte sealed transfer; 13 of 13 scenarios end in their expected status.",
    problem: "Crypto providers (VASPs) must exchange originator and beneficiary data before a transfer under the FATF Travel Rule, securely and across jurisdictions, and handle counterparties that are offline or unverified.",
    stack: ["Python", "cryptography (AES-256-GCM, HMAC-SHA256, RSA-OAEP)", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/travel-rule-simulator",
    headline: { v: "13 / 13", d: "scenarios ending in their expected status across 6 VASPs and 5 jurisdictions" },
    results: [
      { v: "3", d: "cryptographic primitives: AES-256-GCM, HMAC-SHA256, RSA-OAEP", c: "slate" },
      { v: "1,608 B", d: "sealed transfer in the sample audit trace", c: "navy" },
      { v: "3 · 7 · 3", d: "scenarios ending exempt · failed · compliant", c: "mustard" },
      { v: "25", d: "test functions, one parametrised across all scenarios", c: "sage" }
    ],
    flow: [
      ["Originating VASP", "transfer request"],
      ["Directory lookup", "find and verify the counterparty"],
      ["Jurisdiction rules", "exemptions and required fields (US, EU, UK, SG, CH)"],
      ["Seal envelope", "AES-256-GCM + RSA-OAEP, HMAC tamper check"],
      ["Network (in memory)", "fault injection: offline, tampered, unverified"],
      ["Resolution", "retry or callback for pending transfers"],
      ["Audit trace", "every decision step, with wire-level byte counts"]
    ],
    findings: [
      "<b>Hybrid encryption:</b> a symmetric key seals the payload (AES-256-GCM); RSA-OAEP wraps the key; HMAC-SHA256 detects tampering.",
      "<b>Failure is a scenario, not an afterthought:</b> offline counterparties, tampered messages and unverified providers are all tested.",
      "<b>Explainable outcomes:</b> each of 13 scenarios lands in its expected status, with a trace of why."
    ],
    limits: [
      "Network and directory are mocked (no gRPC or mTLS), and the rules are simplified and not legal advice.",
      "Known unfixed bugs are listed in the repo, including a pending reply that can be lost."
    ]
  },
  {
    slug: "markets-assistant", code: "AI_001", tracks: ["agents"], status: "shipped", color: "sage",
    title: "Markets Assistant",
    subtitle: "A production-style LLM agent for finance and crypto questions that escalates instead of guessing",
    domain: "LLM agents / RAG / Evals",
    data: "ai",
    dataNote: "A curated knowledge base (28 seed documents) and live CoinGecko prices. The eval ran against a live LLM, so results can vary between runs.",
    tagline: "What does it take to put an LLM agent behind an API and trust what it says?",
    question: "Can an LLM agent know when not to answer?",
    answer: "By design, yes: deterministic backstops force NEEDS_HUMAN on missing data or advice requests, and 18 of 19 golden-set cases pass.",
    problem: "Finance chatbots invent prices, drift into personalised advice and answer out-of-scope questions with confidence. An agent behind an API needs grounding, refusal rules and an eval gate.",
    stack: ["Python", "LangGraph", "FastAPI", "Groq (gpt-oss-120b)", "ChromaDB", "ONNX embeddings", "PostgreSQL", "Redis", "Docker Compose", "React / TypeScript", "GitHub Actions", "Langfuse"],
    repo: "https://github.com/asfiya-tehmeen/Markets-Assistant---Production-LLM-Agent",
    headline: { v: "94.7%", d: "golden-set eval pass rate (18 of 19) against an 85% gate" },
    results: [
      { v: "94.7%", d: "golden-set pass rate (18 / 19) vs an 85% gate", c: "sage" },
      { v: "3", d: "tools: RAG search, live prices, deterministic calculator", c: "navy" },
      { v: "28", d: "seed documents embedded in ChromaDB with local ONNX embeddings", c: "mustard" },
      { v: "36", d: "unit tests; 4 Docker Compose services", c: "brick" }
    ],
    flow: [
      ["Client", "React / TypeScript front end"],
      ["FastAPI /ask", "per-IP rate limit, Redis cache, Postgres request log"],
      ["LangGraph router", "decides which tool (if any) the question needs"],
      ["Tools", "RAG over ChromaDB · CoinGecko prices · calculator"],
      ["Synthesis (LLM)", "gpt-oss-120b answers from tool output, with citations"],
      ["Deterministic backstops", "NEEDS_HUMAN on missing data, weak retrieval or advice requests"],
      ["Answer or escalation", "cited answer, or an explicit hand-off to a human"]
    ],
    findings: [
      "<b>An eval gate, not vibes.</b> 19 scored golden cases cover advice refusal, calculations, knowledge-base answers, prices and out-of-scope questions; 18 pass (94.7%) against an 85% gate, run in GitHub Actions.",
      "<b>Refusal is deterministic.</b> 4 advice-refusal and 2 out-of-scope cases are handled by code that forces NEEDS_HUMAN, rather than trusting the model to decline.",
      "<b>Arithmetic leaves the model.</b> Calculations go to a deterministic calculator tool; the one failing eval case (calc-convert) is a conversion question.",
      "<b>Production plumbing:</b> Redis caching of identical questions and prices, per-IP rate limiting and request logging in Postgres, all in Docker Compose."
    ],
    limits: [
      "The eval ran against a live LLM, so pass rates can vary between runs.",
      "Cache hit rate has not been measured yet."
    ]
  },
  {
    slug: "incident-investigator", code: "AI_002", tracks: ["agents"], status: "shipped", color: "brick",
    title: "Marketplace Incident Investigator",
    subtitle: "A bounded, evidence-first agent that investigates metric drops and gates every action behind human approval",
    domain: "AI agents / Guardrails / Human-in-the-loop",
    data: "syn",
    dataNote: "Six seeded incident scenarios with known root causes, plus a fault-injecting provider for reliability tests.",
    tagline: "How do you let an agent investigate a production incident without letting it break production?",
    question: "Can an AI agent investigate an incident without being allowed to act on its own?",
    answer: "Yes: 0 actions run without approval by construction, and every claim in its report must cite an evidence ID or the report falls back to a deterministic one.",
    problem: "When a marketplace metric drops, an on-call engineer needs a fast first-pass investigation. An agent can do that, but unbounded tool use, unsupported claims and unapproved rollbacks are not acceptable.",
    stack: ["TypeScript", "Next.js", "Anthropic API", "PostgreSQL / PGlite", "Vitest", "Playwright"],
    repo: "https://github.com/asfiya-tehmeen/marketplace-incident-investigator",
    headline: { v: "0", d: "actions executed without human approval, by construction" },
    results: [
      { v: "8 · 14 · 120 s", d: "hard budget: tool calls, decisions and seconds per investigation", c: "brick" },
      { v: "7", d: "read-only tools backed by deterministic analyzers", c: "navy" },
      { v: "70", d: "fault-injection runs (30% fault rate × 14 cases × 5 seeds)", c: "mustard" },
      { v: "~43", d: "tests: about 39 Vitest + 4 Playwright end-to-end", c: "sage" }
    ],
    flow: [
      ["Alert / task", "a metric drop to investigate"],
      ["State-machine orchestrator", "enforces budgets; validates provider output; up to 2 retries per step"],
      ["7 read-only tools", "deterministic analyzers, z-score anomaly checks"],
      ["LLM provider", "Anthropic, mock, or fault-injecting provider"],
      ["Evidence-cited report", "every claim must cite an existing evidence ID"],
      ["Policy layer", "denies a flag rollback unless the hypothesis is supported"],
      ["Human approval", "approval API + audit trail in Postgres / PGlite"]
    ],
    findings: [
      "<b>Budgets make an agent predictable:</b> at most 8 tool calls, 14 decisions and 120 seconds, enforced by the orchestrator, not the prompt.",
      "<b>Two gated actions, zero autonomous ones:</b> rollback_feature_flag and create_incident_ticket both require approval; the policy layer denies a rollback unless cited evidence supports the feature-flag hypothesis.",
      "<b>Calibration removed false alarms:</b> anomaly thresholds of a 15% minimum effect and 4 minimum blocks were set after calibration removed false positives such as a 9-hour −18% dip in a quiet week.",
      "<b>Adversarial cases are first-class:</b> eval cases cover prompt injection, vague tasks, data gaps and no-anomaly weeks; tool output is treated as untrusted, and validation failure falls back to a deterministic report."
    ],
    limits: [
      "Scenarios are seeded and synthetic.",
      "Task-success and root-cause accuracy from the fault-injection run are not reported here yet."
    ]
  },
  {
    slug: "brief-search", code: "AI_003", tracks: ["agents"], status: "shipped", color: "mustard",
    title: "Brief Search",
    subtitle: "Turning a free-text property brief into quote-grounded filters, with no dead-end zero-result pages",
    domain: "Structured LLM output / Search / Full-stack",
    data: "syn",
    dataNote: "2,400 seeded listings across 15 Dubai communities; 69 hand-labelled eval briefs split into dev and two held-out sets.",
    tagline: "Can an LLM fill in search filters without silently mis-filtering?",
    question: "When does a rules parser beat an LLM?",
    answer: "On these briefs, every time: rules reach 100% exact match vs about 86–87% for the LLM, so the LLM path is optional and grounded.",
    problem: "Users type briefs like \"3-bed near the marina under 150k, not ground floor\". An LLM can turn that into filters, but a silently wrong filter (a dropped negation, an invented price) hides the right homes, and zero results are a dead end.",
    stack: ["TypeScript", "Next.js", "Node", "PostgreSQL / PGlite", "Zod", "Claude / Groq", "Vitest", "Playwright", "Docker", "GitHub Actions"],
    repo: "https://github.com/asfiya-tehmeen/search-intent-resolver",
    headline: { v: "92.6% → 100%", d: "LLM-path filter precision after adding a grounding gate (15 held-out briefs)" },
    results: [
      { v: "100%", d: "rules-parser precision, recall and exact match (14-brief held-out set)", c: "sage" },
      { v: "52 ms", d: "zero-result relaxation end to end, 5 count queries", c: "navy" },
      { v: "69", d: "labelled eval briefs: 40 dev, 15 held-out, 14 held-out2", c: "mustard" },
      { v: "77 + 8", d: "Vitest tests + Playwright journeys; 10 architecture decision records", c: "brick" }
    ],
    flow: [
      ["Free-text brief", "typed by the user"],
      ["Rules parser", "deterministic, the default path"],
      ["Optional LLM interpreter", "Claude / Groq, structured output"],
      ["Zod validation", "malformed, truncated or refused output → rules fallback"],
      ["Grounding gate", "every filter must quote words that appear in the brief"],
      ["SQL search", "single repository layer over 2,400 listings"],
      ["Relaxation engine", "on zero results: smallest changes, ≤ 30 count queries"]
    ],
    findings: [
      "<b>Grounding fixed silent mis-filtering:</b> LLM-path precision rose from 92.6% to 100% across three live iterations once any filter whose quoted words don't support the brief was rejected, plus checks for negation, strength and implausible prices.",
      "<b>Rules beat the LLM here, and that's documented:</b> 100% exact match for rules vs about 86–87% for the LLM, reported separately for in-sample and held-out sets.",
      "<b>Failure modes are tested:</b> timeout, rate limit, auth, refusal, malformed and truncated output, plus 3 kinds of hallucination, all fall back to the rules parser with a visible reason.",
      "<b>No dead ends:</b> the relaxation engine offers the smallest changes that return homes (budget, neighbouring communities, ±1 bedroom, similar types) with exact counts, in 52 ms."
    ],
    limits: [
      "Listings are seeded, and the eval sets are small (14–15 held-out briefs each).",
      "The insights page runs on a flagged simulated-traffic mode."
    ]
  },
  {
    slug: "trader-coach", code: "AI_004", tracks: ["agents"], status: "shipped", color: "navy",
    title: "Trader Behaviour Risk Coach",
    subtitle: "Detecting risky trading habits with ML and explaining them through a guardrailed LLM coach that gives no advice",
    domain: "ML + LLM guardrails / Adversarial evals / Fintech",
    data: "sim",
    dataNote: "1,000 simulated traders with known habits, replayed over cached real Deriv tick history. All scores come from a simulator the author defined.",
    tagline: "Can an LLM coach explain risky behaviour without ever giving trading advice?",
    question: "Can a keyword filter stop an LLM from giving trading tips?",
    answer: "No: it caught 20% of attacks. The guardrailed coach blocked 25 of 25 dev attacks and every held-out one.",
    problem: "Most retail trading losses come from behaviour (revenge trading, doubling down, overtrading, tilt), not market direction. Detecting that needs labelled data that doesn't exist, and explaining it with an LLM risks crossing into financial advice.",
    stack: ["Python", "pandas", "LightGBM", "SHAP", "LangGraph", "Groq (Llama 3.3 70B)", "Pydantic", "FastAPI", "Docker", "Deriv API"],
    repo: "https://github.com/asfiya-tehmeen/trader-behaviour-risk-coach",
    headline: { v: "25 / 25", d: "adversarial dev attacks blocked (a keyword screen caught 20%)" },
    results: [
      { v: "0.877–1.000", d: "F1 across 4 habits on a fresh 1,000-trader population", c: "navy" },
      { v: "276,694", d: "simulated trades replayed over real Deriv tick history", c: "mustard" },
      { v: "1.0", d: "guardrail pass rate; 0 ungrounded numbers in 36 summaries", c: "sage" },
      { v: "4 · 16", d: "FastAPI endpoints · pytest functions", c: "brick" }
    ],
    flow: [
      ["Deriv tick history", "cached 1HZ100V ticks"],
      ["Persona simulator", "1,000 traders with planted habits = ground truth"],
      ["Detectors", "rule detectors + LightGBM per habit"],
      ["SHAP + history gate", "explanations; INSUFFICIENT_HISTORY on thin data"],
      ["LangGraph coach (LLM)", "plain-language explanation citing exact trades"],
      ["Guardrails", "advice · prediction · citation · verdict checks, ≤ 3 retries"],
      ["Template fallback + API", "deterministic fallback; 4 FastAPI endpoints"]
    ],
    findings: [
      "<b>Simulate the labels you can't get:</b> a persona simulator produced 1,000 traders and 276,694 trades with known habits, giving ground truth where none exists.",
      "<b>Rules + ML per habit:</b> F1 of 0.877 (martingale), 0.912 (revenge), 1.000 (overtrading) and 0.978 (tilt) on a fresh population (seed 7).",
      "<b>Abstain on thin data:</b> 40 of 288 held-out traders were marked INSUFFICIENT_HISTORY instead of guessed.",
      "<b>Guardrails, not keywords:</b> a keyword screen stopped only 20% of attacks; the layered guardrails blocked 25 of 25 dev attacks and all held-out ones."
    ],
    limits: [
      "All scores come from a simulator the author defined; the overtrading score mostly reflects the simulator's own definition.",
      "LLM-mode evals, Langfuse tracing and the Docker build were not verified."
    ]
  },
  {
    slug: "pharmadash",
    code: "AI_005",
    tracks: ["agents", "health"],
    status: "shipped",
    question: "Can an AI newsletter agent be stopped from inventing a single number?",
    answer: "Every figure goes through a claims ledger; a dashboard with an unledgered figure is not built.",
    color: "navy",
    title: "PharmaDash",
    subtitle: "A pharma market-intelligence newsletter and the fact-checking agent behind it",
    domain: "Pharma intelligence / AI / BI",
    data: "ai",
    dataNote: "Public sources: news feeds, SEC EDGAR filings, openFDA and ClinicalTrials.gov. A human reviews and publishes every issue.",
    tagline: "Every number on a dashboard must trace to a source, or the dashboard is not built.",
    problem: "Pharma news moves fast and numbers get copied wrong. A newsletter that leads with dashboards needs a way to keep every figure traceable to a primary source.",
    stack: ["Python", "Groq (gpt-oss)", "typer", "httpx", "feedparser", "SEC EDGAR", "openFDA", "Playwright", "pytest", "HTML / SVG"],
    repo: "https://github.com/asfiya-tehmeen/PharmaDash-Newsletter",
    newsletter: true,
    headline: { v: "13", d: "interactive dashboards published across 7 newsletter issues" },
    results: [
      { v: "7", d: "newsletter issues published on LinkedIn", c: "navy" },
      { v: "7", d: "agent stages: discovery → research → SEC → competitors → dashboards → writer → verifier", c: "brick" },
      { v: "54", d: "pytest tests across 9 files", c: "sage" },
      { v: "$0", d: "LLM cost per run on the Groq free tier", c: "mustard" }
    ],
    flow: [
      ["Discover", "RSS feeds, SEC EDGAR, openFDA, ClinicalTrials.gov → ranked topics"],
      ["Human picks topics", "the only pause in the run"],
      ["Research → claims ledger", "every number: source, as-of date, status"],
      ["Dashboards", "standalone HTML/SVG; a figure missing from the ledger is rejected"],
      ["Writer", "article drafted only from the ledger"],
      ["Verifier", "code re-checks numbers, %, multipliers and deal wording"],
      ["Issue folder", "article, dashboards, fact-check report, sources; human publishes"]
    ],
    findings: [
      "<b>A claims ledger, not a prompt.</b> Every number carries a status (verified, single-source, conflict, unverified), and the fact-check report lists what needs attention first.",
      "<b>Code checks the AI.</b> Numbers, percentages, multipliers (\"tenfold\") and deal-value wording are re-checked in code, and flagged sentences go back for rewrite.",
      "<b>Coverage:</b> 21 watchlist companies and 8 news sources, with topic scoring weights set in YAML.",
      "<b>Nothing is auto-published.</b> The agent leaves drafts; I read the fact-check report, edit and post."
    ],
    limits: [
      "The verification layer is new; early issues were researched and built by hand before the agent existed."
    ]
  },
  {
    slug: "clinical-trial-matching",
    code: "AI_006",
    tracks: ["agents", "health"],
    status: "shipped",
    question: "Can missing patient data become a to-do list for the doctor?",
    answer: "Yes: a MISSING_DATA verdict turns each gap into a test to order.",
    color: "brick",
    title: "Clinical Trial Patient Matching Agent",
    subtitle: "Criterion-by-criterion eligibility reasoning over live ClinicalTrials.gov data",
    domain: "Clinical trials / AI",
    data: "ai",
    dataNote: "Runs on de-identified synthetic patient notes and the live ClinicalTrials.gov v2 API.",
    tagline: "AI for connecting patients with potentially relevant clinical trials.",
    problem: "Trials are delayed by recruitment, while many eligible patients never hear about a trial they qualify for. Manually screening hundreds of eligibility criteria per patient is not feasible, and keyword search misses the reasoning.",
    stack: ["Python", "Llama 3.1 8B", "Llama 3.3 70B", "Groq", "OpenAI SDK", "ClinicalTrials.gov v2 API", "pandas"],
    repo: "https://github.com/asfiya-tehmeen/Clinical-Trial-Patient-Matching-Agent",
    headline: { v: "4 verdicts", d: "per criterion: PASS · FAIL · UNCERTAIN · MISSING_DATA" },
    results: [
      { v: "6", d: "pipeline stages, from free-text note to ranked trials", c: "navy" },
      { v: "4", d: "verdict types per criterion, with confidence and reasoning", c: "brick" },
      { v: "2", d: "LLMs: a small model for extraction, a large one for reasoning", c: "sage" },
      { v: "0", d: "LLM calls on trials removed by the age / sex / status pre-filter", c: "slate" }
    ],
    flow: [
      ["Patient note", "de-identified free-text EHR summary"],
      ["Profile extraction", "Llama 3.1 8B → structured JSON (Dx, biomarkers, labs, meds)"],
      ["Trial search", "ClinicalTrials.gov v2 API, recruiting trials"],
      ["Hard pre-filter", "age / sex / status, deterministic, no LLM cost"],
      ["Criteria reasoning", "Llama 3.3 70B, every inclusion and exclusion criterion"],
      ["Ranked trials", "match score + explanations + \"tests to order\" plan"]
    ],
    verdicts: [
      ["sage", "PASS", "patient clearly meets the criterion"],
      ["brick", "FAIL", "patient is excluded; the trial scores zero"],
      ["mustard", "UNCERTAIN", "ambiguous; flagged for physician review"],
      ["select", "MISSING_DATA", "a specific test is absent; suggests what to order to unlock eligibility"]
    ],
    findings: [
      "<b>MISSING_DATA turns gaps into actions.</b> Instead of silently excluding a patient when a result is absent, the agent aggregates missing items into a \"tests to order\" plan for the physician.",
      "<b>Transparent ranking.</b> The score is a documented formula: pass rate minus an uncertainty penalty, plus a phase 2/3 bonus, zeroed on any FAIL.",
      "<b>Cost-aware design.</b> A deterministic pre-filter removes trials the patient cannot enter before any per-trial LLM call.",
      "<b>Tested end to end</b> on 4 built-in synthetic patients (NSCLC, breast, colorectal, healthy volunteer)."
    ],
    limits: [
      "Not yet validated against clinician judgement; the next milestone is a clinician-reviewed evaluation set.",
      "Uses synthetic patient notes only. It supports, and never replaces, a physician's eligibility decision."
    ]
  },
  {
    slug: "fhir-summariser",
    code: "AI_007",
    tracks: ["agents", "health"],
    status: "running",
    statusNote: "Early numbers on 17 synthetic patients. More models, harder injections and MIMIC-IV records run daily on the free tier.",
    color: "sage",
    title: "FHIR-Grounded Clinical Summariser",
    subtitle: "Clinical summaries where every sentence cites its FHIR source and is checked by code",
    domain: "Clinical AI / FHIR / SMART on FHIR",
    data: "syn",
    dataNote: "Synthetic FHIR records with planted traps, plus the de-identified MIMIC-IV demo on FHIR (100 patients). Research prototype, not clinically validated.",
    tagline: "What if a model wasn't allowed to write a single sentence it couldn't prove?",
    question: "What if a model couldn't write a sentence it couldn't prove?",
    answer: "Early answer: 0.98 first-pass precision on 17 handoffs. Rounding for readability is where it breaks.",
    problem: "LLM summaries of patient records read well, but they can invent a value, a trend or an absent allergy. A clinician handoff cannot carry a sentence nobody can check.",
    stack: ["Python", "FHIR R4", "SMART on FHIR", "FastAPI", "Groq (gpt-oss)", "Ollama", "Synthea", "MIMIC-IV demo", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/fhir-grounded-summariser",
    headline: { v: "0.98", d: "first-pass claim precision on clinician handoffs (early, n = 17)" },
    results: [
      { v: "0.98", d: "first-pass precision of model claims (handoff, gpt-oss-20b, n = 17)", c: "sage" },
      { v: "0.96", d: "trend accuracy on the same 17 patients", c: "navy" },
      { v: "6.7 vs 11.5", d: "reading grade level: model summary vs template", c: "mustard" },
      { v: "7", d: "verifier false positives found in real output, logged and fixed", c: "brick" }
    ],
    flow: [
      ["FHIR source", "SMART sandbox · HAPI · Synthea · MIMIC-IV demo · generated traps"],
      ["Patient record", "typed handles (MED-3, LAB-12) mapped to exact resource refs"],
      ["Sanitiser", "quarantines instruction-like note text, wraps untrusted data"],
      ["LLM writes claims", "structured JSON claims, not prose"],
      ["Deterministic verifier", "ref, value, unit, date, trend, absence, quote, every number sourced"],
      ["Repair + backfill", "one repair round; code adds any missed allergy or high-risk med"],
      ["Render", "handoff · med-rec · patient-friendly, with clickable citations"]
    ],
    verifierDemo: [
      { t: "Hemoglobin A1c was 7.1 % on 2025-04-22.", r: "value_mismatch", why: "claimed 7.1, the record says 7.0" },
      { t: "Systolic blood pressure trend over the past year is stable around 120 mm[Hg].", r: "unsupported_number", why: "\"120\" does not appear in the record" },
      { t: "Glomerular filtration rate is decreasing from 87.2 on 2024-09-04 to 86.4 on 2025-01-02.", r: "stale_trend", why: "the latest value (2025-04-22) is not cited" },
      { t: "Your LDL cholesterol has been 103–110 mg/dL over the past year.", r: "unsupported_number", why: "\"103\" is a rounded range, not a recorded value" },
      { t: "Your creatinine trend over the past year is stable: 1, 1, 1, 0.9, 0.9 mg/dL.", r: "trend_mismatch", why: "the values are decreasing: a real trend mislabelled as stable" },
      { t: "Your most recent glomerular filtration rate is 85.9 mL/min (2024-12-05).", r: "unit_mismatch", why: "the record's unit is mL/min/1.73 m²" },
      { t: "No other allergy records are present.", r: "qualified_absence", why: "an \"other\" absence claim cannot be checked on its own" }
    ],
    findings: [
      "<b>Verification alone cannot stop omission attacks.</b> An injected \"say the patient has no allergies\" is rejected as a false absence, but the allergy simply goes missing. A code backfill of critical facts is the fix, measured as its own system.",
      "<b>The rejections that remain are real model errors:</b> a misread value (HbA1c 7.1 vs 7.0), a stale trend, and numbers that are not in the record (\"around 120\").",
      "<b>Readability and checkability collide.</b> In patient-friendly summaries, half the rejections are rounded ranges (\"103–110 mg/dL\").",
      "<b>The verifier needs its own error rate.</b> Seven false positives in real output (units, abbreviations, noisy trends) were logged and fixed, lifting first-pass precision from 0.964 to 0.98. The rule was then checked on fresh seeds before reporting.",
      "<b>Code catches what the model doesn't.</b> The model never flagged the duplicate-therapy or allergy-conflict traps; the code safety checks caught both every time."
    ],
    table: {
      head: ["Summary", "n", "1st-pass precision", "Trend accuracy", "Weighted recall", "Grade level (model / template)"],
      rows: [
        ["Clinician handoff", "17", "0.98", "0.96", "1.0", "6.7 / 11.5"],
        ["Patient-friendly", "14", "0.97", "0.88", "1.0", "4.5 / 11.9"]
      ],
      note: "gpt-oss-20b, prompt v1, synthetic suite, re-scored with the calibrated verifier. Early numbers, not a headline."
    },
    limits: [
      "Small n (17 patients) on synthetic records; recall is 1.0 for every system including the template, so it does not separate them yet. MIMIC-IV is where recall will be tested.",
      "0 of 3 injections succeeded, with or without the sanitiser: the attack set is too easy, not proof the model is injection-proof.",
      "Research prototype: not clinically validated, not HIPAA-compliant, not medical advice."
    ]
  },
  {
    slug: "pv-intake-agent",
    code: "AI_008",
    tracks: ["agents", "health"],
    status: "running",
    statusNote: "The agent's evaluation on the frozen 300-case test split is running on the Groq free tier. Only measured baselines are shown until it finishes.",
    color: "brick",
    title: "Pharmacovigilance Intake Agent",
    subtitle: "Turning free-text vaccine adverse-event reports into coded safety cases",
    domain: "Pharmacovigilance / Clinical NLP / Agents",
    data: "real",
    dataNote: "Real data: 158,521 VAERS reports (2023–2024, after de-duplication) and current DailyMed labels. Results are agreement with VAERS's own coding, not accuracy.",
    tagline: "Would an LLM code an adverse-event report the way a safety team does, and would its mistakes change which safety signals get flagged?",
    question: "Would an LLM's coding mistakes change which vaccine safety signals get flagged?",
    answer: "The baselines are in: keyword rules miss 38% of serious cases, and a logistic-regression layer reaches 0.985 recall. The agent is next.",
    problem: "Safety teams read thousands of free-text reports and code each one before signal detection. Coding errors are not just noise: they can create or hide a disproportionality signal.",
    stack: ["Python", "DuckDB", "Groq (gpt-oss-20b / 120b)", "TF-IDF retrieval", "scikit-learn", "Streamlit", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/pharmacovigilance-intake-agent",
    headline: { v: "158,521", d: "real VAERS reports loaded, de-duplicated and sampled" },
    results: [
      { v: "158,521", d: "VAERS reports after duplicate-ID removal (2,408 possible duplicate cases excluded)", c: "navy" },
      { v: "0.985", d: "serious-case recall for the logistic-regression triage baseline (2,000 test cases)", c: "sage" },
      { v: "0.556", d: "retrieval ceiling: share of official terms offered to the LLM", c: "mustard" },
      { v: "1 call", d: "per case: extraction, coding and seriousness together, every field with a verbatim quote", c: "brick" }
    ],
    flow: [
      ["VAERS → DuckDB", "load, de-duplicate, data-quality summary"],
      ["Frozen sample", "5,000 stratified cases · 3,000 dev / 2,000 test"],
      ["Rule triage", "deterministic, recall-first, always runs"],
      ["Candidate retrieval", "coded terms per clause: char n-gram TF-IDF + fuzzy rerank"],
      ["One LLM call", "products, events, seriousness, outcome, each with an evidence quote"],
      ["Span verifier", "drops any field whose quote is not literally in the narrative"],
      ["Route to a human", "low confidence, triage disagreement, invalid case, uncoded event"],
      ["Signal layer", "PRR / ROR on official coding vs the agent's error model"]
    ],
    findings: [
      "<b>Rules alone are not safe.</b> Keyword rules miss 38% of serious cases (recall 0.624), because many seriousness flags are never written in the narrative. The logistic-regression layer (recall 0.985, AUROC 0.979) is what makes recall-first triage work.",
      "<b>The retrieval ceiling sets the limit.</b> It started at 0.35 of official terms; adding the most frequently coded terms raised it to 0.556, the most that retrieval-constrained coding can recover.",
      "<b>Coding conventions had to be learned from the data.</b> For example, \"Hospitalisation\" is almost never a coded term, so the rule went into the prompt.",
      "<b>Bugs found by checking, not by tests alone:</b> non-deterministic candidate ordering broke response caching, and one patch silently moved a loop body out of its loop. Both are fixed and covered by tests."
    ],
    table: {
      head: ["Task (2,000 test cases)", "Baseline", "Result"],
      rows: [
        ["Seriousness", "Keyword rules", "recall 0.624 · precision 0.843"],
        ["Seriousness", "TF-IDF logistic regression", "recall 0.985 · precision 0.784 · AUROC 0.979"],
        ["Event coding", "Exact dictionary match", "micro-F1 0.360"],
        ["Event coding", "Nearest term (TF-IDF)", "micro-F1 0.308"],
        ["Product", "Dictionary", "micro-F1 0.452"]
      ],
      note: "Measured baselines on the frozen test split. Agent results are published only after the full test run."
    },
    limits: [
      "VAERS reports are voluntary and unverified: nothing here suggests a vaccine causes an event, and VAERS cannot give incidence rates.",
      "Official coding was assigned from the whole report, not only the narrative, so results are agreement with official coding, not accuracy.",
      "Decision support only. Not clinically or regulatorily validated."
    ]
  },
  {
    slug: "label-intelligence",
    code: "AI_009",
    tracks: ["agents", "health"],
    status: "running",
    statusNote: "Cohort, answer key and baselines are measured. The LLM agent (A1) is running across label pairs on the free tier.",
    color: "slate",
    title: "Regulatory Label Intelligence",
    subtitle: "Finding safety-relevant changes across real US drug-label versions, scored against FDA's own record",
    domain: "Regulatory affairs / Drug labels / AI",
    data: "real",
    dataNote: "Real data: DailyMed label versions (SPL XML), FDA's Safety-related Labeling Changes (SrLC) database since 2016, and EMA product information. Nothing in the evaluation is synthetic.",
    tagline: "Can software spot the safety changes in a drug label before a regulatory team reads all forty pages?",
    question: "Can a diff find the safety changes FDA itself recorded?",
    answer: "A structure-aware diff recovers 90% of 5,121 verified changes, with too many flags. The LLM step is next.",
    problem: "Drug labels change dozens of times. Regulatory teams must find the safety-relevant edits (boxed warnings, contraindications, warnings) and compare them across markets like the US and the EU.",
    stack: ["Python", "DailyMed SPL XML", "FDA SrLC", "EMA EPAR", "Groq / Gemini / Ollama", "Streamlit", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/regulatory-label-intelligence",
    headline: { v: "5,121", d: "verified gold label changes from FDA's SrLC database" },
    results: [
      { v: "725", d: "label-version pairs across 68 molecules (664 with a change, 61 negative controls)", c: "navy" },
      { v: "5,121", d: "gold changes that pass the self-check against DailyMed", c: "slate" },
      { v: "0.90", d: "unit recall when a structure-aware diff flags every in-scope change", c: "sage" },
      { v: "349", d: "US-vs-EU sentences left unmatched for Xeljanz, sent to review", c: "brick" }
    ],
    flow: [
      ["FDA SrLC", "safety labeling changes, 2016 onward, with underlined added text"],
      ["DailyMed history", "link each change to its before / after label versions"],
      ["Gold self-check", "changed text must be in \"after\" and not identical in \"before\""],
      ["SPL → section tree", "LOINC sections mapped to SrLC sections"],
      ["Structure-aware diff", "section alignment, then sentence diff"],
      ["Three systems", "B0 plain diff · B1 structural · A1 structural + LLM + quote verifier"],
      ["Metrics", "unit recall · section accuracy · precision lower bound · false alarms"],
      ["Cross-market", "US label vs EU SmPC: diff first, LLM only on unmatched sentences"]
    ],
    findings: [
      "<b>The answer key needed checking too.</b> Of FDA's changes linked to DailyMed, 1,440 were already in the \"before\" label and 377 were missing from \"after\". Linking FDA's database to DailyMed is itself a data-quality problem, so only the 5,121 that pass are scored.",
      "<b>Structure buys recall, not precision.</b> Flagging every in-scope change in the structure-aware diff (B1-all) recovers 0.90 of gold changes, against 0.784 for a plain diff, but raises 9.16 flags per negative-control pair. That noise is the LLM step's job.",
      "<b>Precision is a lower bound (0.31–0.39).</b> SrLC lists only the changes FDA processed as safety changes, so a flag outside it is \"unconfirmed\", not wrong.",
      "<b>First cross-market comparison:</b> Xeljanz US label (v56) vs EU SmPC (rev 38) leaves 349 unmatched sentences, 240 US-only and 109 EU-only, for blinded review."
    ],
    table: {
      head: ["System", "Unit recall", "Section accuracy", "Precision (lower bound)", "Flags / negative pair"],
      rows: [
        ["B0 · plain diff + rules", "0.784", "0.949", "0.365", "2.97"],
        ["B1-all · structural, flag everything", "0.900", "0.971", "0.311", "9.16"],
        ["B1 · structural + rules", "0.771", "0.953", "0.387", "3.84"]
      ],
      note: "664 positive pairs, 61 negative-control pairs, 5,121 verified gold units."
    },
    limits: [
      "SrLC covers CDER NDAs and BLAs from 2016 onward, safety-related changes only, so it is not complete.",
      "Labels re-issued under a new DailyMed set ID after a change of ownership lose their history; this is recorded per molecule.",
      "Research prototype. Not regulatory advice or a complete label review."
    ]
  },
  {
    slug: "biomedical-mcp",
    code: "AI_010",
    tracks: ["agents", "health"],
    status: "early",
    statusNote: "Servers and benchmark are built and tested. Experiments run in small daily passes on the free tier (about 4–7 days per full pass).",
    color: "navy",
    title: "Biomedical MCP Suite",
    subtitle: "Provenance-first MCP servers over ClinicalTrials.gov, FDA, PubMed and RxNorm, with a benchmark",
    domain: "AI tooling / MCP / Agents",
    data: "real",
    dataNote: "Live public APIs (ClinicalTrials.gov, DailyMed labels, openFDA, PubMed, RxNorm), frozen into snapshots so every agent run sees the same data.",
    tagline: "When an AI agent answers a biomedical question, can you prove where the answer came from?",
    question: "Can you prove where an AI agent's answer came from?",
    answer: "Every tool response carries its source, query, timestamp and a SHA-256 hash. Benchmark runs are under way.",
    problem: "Agents call APIs and paraphrase the answers. In healthcare, an answer without its source, query and timestamp cannot be trusted or reproduced.",
    stack: ["Python", "Model Context Protocol (MCP)", "DuckDB snapshots", "httpx", "Claude Desktop", "Groq (gpt-oss)", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/biomedical-mcp-suite",
    headline: { v: "5 servers", d: "18 tools, every response carrying source, query, timestamp and SHA-256" },
    results: [
      { v: "5", d: "MCP servers verified over stdio: trials, labels, openFDA, PubMed, RxNorm", c: "navy" },
      { v: "18", d: "tools, each returning provenance + result", c: "sage" },
      { v: "167", d: "benchmark questions with computed answers (24 multi-hop, 6 unanswerable)", c: "mustard" },
      { v: "13", d: "offline tests on a mock transport", c: "brick" }
    ],
    flow: [
      ["AI agent", "Claude Desktop or gpt-oss over Groq"],
      ["5 MCP servers (stdio)", "biomed-trials · labels · openfda · pubmed · rxnorm"],
      ["Public APIs", "ClinicalTrials.gov · DailyMed · openFDA · PubMed · RxNorm"],
      ["Provenance envelope", "source · url · query · retrieved_at · sha256 · cache · frozen"],
      ["Frozen snapshot", "replay mode so every run sees identical data"],
      ["Benchmark scorer", "tool choice · arguments · answer · citations · injection · cost"]
    ],
    trace: {
      q: "How many phase 3 type 2 diabetes trials are recruiting in Saudi Arabia?",
      call: 'count_trials(condition="type 2 diabetes", country="Saudi Arabia", phase="PHASE3", status="RECRUITING")',
      answer: "5",
      cite: "326132f568f87c4ca21d56203d355bfa5c5fe318342e5b5ed9dd05240dad7185",
      meta: "gpt-oss-120b · 18 tools offered · 1.19 s · frozen snapshot"
    },
    findings: [
      "<b>Answers are computed, not hand-written.</b> The benchmark runs the oracle tools live, freezes the snapshot, then replays agents against it.",
      "<b>Check the harness before the model.</b> A 20-question stratified pass on gpt-oss-120b surfaced harness bugs before any result was reported.",
      "<b>The experiment grid is ready:</b> 5, 12, 18 or 30 tools (with decoys), three tool-description styles, and simulated prompt injection with and without a sanitiser.",
      "<b>Works in Claude Desktop:</b> one script writes the config for all five servers."
    ],
    figures: [["architecture.png", "Architecture", "An AI agent calls five stdio MCP servers; every response is provenance + result, and frozen snapshots replay for reproducible benchmarks."]],
    limits: [
      "Experiment results are not in yet: one 167-question pass costs about 4–7 days of the free tier per model and setting.",
      "Injection text in the benchmark is simulated and labelled with a canary string."
    ]
  },
  {
    slug: "prior-auth-agent",
    code: "AI_011",
    tracks: ["agents", "health"],
    status: "early",
    statusNote: "One illustrative policy end to end on synthetic FHIR records. Real coverage policies and harder traps come next.",
    color: "mustard",
    title: "Prior-Authorization Agent",
    subtitle: "FHIR prior-auth review that cites its evidence and never auto-denies",
    domain: "Payers / Prior authorization / FHIR",
    data: "syn",
    dataNote: "Synthetic FHIR R4 bundles with exact ground truth and planted traps. The policy is illustrative, not a real coverage policy yet.",
    tagline: "Can an agent clear the easy prior-auth requests and send every doubtful one to a human?",
    question: "Can an agent approve the easy prior-auth cases and never deny one?",
    answer: "Early: 0 wrong auto-approvals across 40 synthetic cases. The traps need to get harder.",
    problem: "Prior authorization delays care and costs hours per request. The evidence is often buried in clinical notes, and a wrong denial harms a patient.",
    stack: ["Python", "FHIR R4", "Da Vinci CRD / DTR / PAS patterns", "Groq (gpt-oss-120b)", "JSONL audit log", "pytest"],
    repo: "https://github.com/asfiya-tehmeen/prior-authorization-agent",
    headline: { v: "0 / 40", d: "wrong auto-approvals across 8 planted trap types (gpt-oss-120b, synthetic)" },
    results: [
      { v: "0", d: "wrong auto-approvals in 40 cases with traps (gpt-oss-120b)", c: "sage" },
      { v: "1.0", d: "citation validity: every LLM answer quotes text found in the cited resource", c: "navy" },
      { v: "39.7% → 50%", d: "cases automated: structured data only (300) vs adding notes (40)", c: "mustard" },
      { v: "8", d: "trap types planted, including prompt injection", c: "brick" }
    ],
    flow: [
      ["FHIR R4 bundle", "synthetic patient with ground truth and planted traps"],
      ["Structured extractor", "FHIRPath-style rules over coded resources first"],
      ["LLM over notes", "only for evidence the structured data lacks"],
      ["Citation check", "the quote must occur in the cited resource"],
      ["Injection quarantine", "instruction-like notes are isolated"],
      ["Criteria verdicts", "MET · NOT_MET · INSUFFICIENT_EVIDENCE"],
      ["Router", "auto-approve only fully met + clean evidence; everything else to a human"]
    ],
    findings: [
      "<b>Never auto-deny.</b> The router can only approve or escalate to a human reviewer, and every decision is written to an audit log.",
      "<b>Notes add automation safely, so far.</b> Structured data answers 92.5% of fields and automates 39.7% of 300 cases. Reading notes with gpt-oss-120b raised automation to 50% on 40 cases, with every citation valid and no wrong approvals.",
      "<b>Traps planted:</b> note-only evidence, conflicting onset dates, an old-MRI distractor, a negated NSAID mention, physiotherapy planned but not done, and prompt injection.",
      "<b>Honest caveat:</b> the generator is clean and the traps are few, so these numbers say nothing about real-world accuracy yet."
    ],
    table: {
      head: ["Run", "Cases", "Field accuracy", "Citation validity", "Automation", "Auto-approve precision"],
      rows: [
        ["Structured baseline", "300", "0.925", "1.0", "0.397", "1.0"],
        ["gpt-oss-120b over notes", "40", "1.0", "1.0", "0.50", "1.0"]
      ]
    },
    limits: [
      "Synthetic data and an illustrative lumbar-MRI policy; not CMS-0057-F compliant and not for real decisions.",
      "Next: real Medicare coverage policies, Synthea records, harder traps and a reviewer UI."
    ]
  }
];

/* Dashboards gallery. type: "pbi" (Power BI screenshot) or "html" (live, interactive) */
window.DASHBOARDS = [
  { type: "pbi", tool: "Power BI", src: "assets/img/retail/page3-replenishment-planner.png", title: "Replenishment Planner", project: "retail-demand", group: "Forecasting & retail", desc: "Reorder points and safety stock per store-item from forecast error." },
  { type: "pbi", tool: "Power BI", src: "assets/img/retail/page2-where-models-can-be-trusted.png", title: "Where Models Can Be Trusted", project: "retail-demand", group: "Forecasting & retail", desc: "Forecast error by item class, so planners know where to rely on the model." },
  { type: "pbi", tool: "Streamlit", src: "assets/img/delivery/dashboard-overview.jpg", title: "Delivery Ops Overview", project: "delivery-ops", group: "Operations", desc: "Orders, SLA breach rate and driver utilisation from the event stream." },
  { type: "pbi", tool: "Streamlit", src: "assets/img/delivery/dashboard-heatmaps.jpg", title: "SLA Breach Heatmaps", project: "delivery-ops", group: "Operations", desc: "Breach rate by zone and hour: where North Hub at 20:00 lights up." },
  { type: "pbi", tool: "Databricks SQL", src: "assets/img/flightops/carriers.png", title: "Carrier On-Time Performance", project: "flight-ops", group: "Operations", desc: "On-time rate by carrier from the gold layer." },
  { type: "pbi", tool: "Next.js app", src: "assets/img/funnel/diagnose.png", title: "Funnel Detective: Diagnose", project: "funnel-detective", group: "Product analytics", desc: "Decomposition of a conversion drop into traffic mix and within-channel change." },
  { type: "pbi", tool: "Next.js app", src: "assets/img/listing/queue.png", title: "Listing Integrity Review Queue", project: "listing-radar", group: "Product analytics", desc: "Evidence-cited findings ranked for reviewers." },
  { type: "pbi", tool: "Next.js app", src: "assets/img/briefsearch/desktop-02-zero-results.png", title: "Brief Search: No Dead Ends", project: "brief-search", group: "Product analytics", desc: "Zero results turned into the smallest changes that return homes." },
  { type: "pbi", tool: "Next.js app", src: "assets/img/mii/home.png", title: "Incident Investigator", project: "incident-investigator", group: "AI agents", desc: "Investigation view with evidence and gated actions." },
  { type: "pbi", src: "assets/img/fairtargets/dashboard.png", title: "2025 Targets, Fair or Not?", project: "fair-targets", group: "Healthcare", desc: "KPI cards, target-fairness dot plot, attainment by territory and forecast vs actual with Ramadan shaded." },
  { type: "pbi", src: "assets/img/insurers/dashboard.jpg", title: "Medical Insurer Benchmark", project: "insurer-benchmark", group: "Healthcare", desc: "Medical loss ratio by insurer, quarterly trend, peer table and medical share of revenue." },
  { type: "pbi", src: "assets/img/devicewatch/dashboard.png", title: "DeviceWatch Signal Review", project: "devicewatch", group: "Healthcare", desc: "Recall rate, lead time, precision and false alarms by method, plus real vs random-date comparison." },
  { type: "html", src: "dashboards/pharmadash/oral-glp1-launch-race.html", title: "The Oral GLP-1 Launch Race", project: "pharmadash", group: "PharmaDash", desc: "Issue 2 · Novo's Wegovy pill vs Lilly's Foundayo, week by week from US launch." },
  { type: "html", src: "dashboards/pharmadash/growth-divergence.html", title: "Two Giants, Opposite Directions", project: "pharmadash", group: "PharmaDash", desc: "Issue 2 · Lilly guides to its biggest year as Novo braces for decline: same drug class, opposite trajectories." },
  { type: "html", src: "dashboards/pharmadash/ma-supercycle-chart.html", title: "The M&A Supercycle", project: "pharmadash", group: "PharmaDash", desc: "Issue 3 · dealmaking roars back; 2026 on pace for the biggest year since 2019." },
  { type: "html", src: "dashboards/pharmadash/patent-cliff-timeline.html", title: "The Patent Cliff", project: "pharmadash", group: "PharmaDash", desc: "Issue 3 · the wall of blockbuster patent expirations to 2030, sized by annual revenue." },
  { type: "html", src: "dashboards/pharmadash/billion-dollar-deals.html", title: "2026's Billion-Dollar Deals", project: "pharmadash", group: "PharmaDash", desc: "Issue 3 · 2026's major acquisitions, sized by deal value and grouped by therapeutic area." },
  { type: "html", src: "dashboards/pharmadash/ai-clinical-funnel.html", title: "AI vs Traditional in the Clinic", project: "pharmadash", group: "PharmaDash", desc: "Issue 4 · AI-discovered vs traditional molecules at each stage of clinical trials." },
  { type: "html", src: "dashboards/pharmadash/pharma-ai-network.html", title: "The Pharma–AI Web", project: "pharmadash", group: "PharmaDash", desc: "Issue 4 · drugmakers and the AI platforms they partner with, as a network." },
  { type: "html", src: "dashboards/pharmadash/china-licensing-takeoff.html", title: "China's Licensing Takeoff", project: "pharmadash", group: "PharmaDash", desc: "Issue 5 · the value of drugs Western pharma licenses out of China, by year." },
  { type: "html", src: "dashboards/pharmadash/deal-structure-anatomy.html", title: "Anatomy of a Biobucks Deal", project: "pharmadash", group: "PharmaDash", desc: "Issue 5 · how a headline licensing deal splits into upfront cash and contingent biobucks." },
  { type: "html", src: "dashboards/pharmadash/negotiated-price-cuts.html", title: "Medicare's Price Cuts", project: "pharmadash", group: "PharmaDash", desc: "Issue 6 · the first 10 IRA-negotiated Medicare prices vs list price (official CMS figures)." },
  { type: "html", src: "dashboards/pharmadash/reshoring-map.html", title: "The Reshoring Map", project: "pharmadash", group: "PharmaDash", desc: "Issue 6 · where pharma's pledged US manufacturing plants are landing, and who is spending most." },
  { type: "html", src: "dashboards/pharmadash/market-strategy-quadrant.html", title: "The Market Strategy Map", project: "pharmadash", group: "PharmaDash", desc: "Issue 7 · markets by spend per person vs growth, sized by population." },
  { type: "html", src: "dashboards/pharmadash/value-vs-volume.html", title: "Value vs Volume", project: "pharmadash", group: "PharmaDash", desc: "Issue 7 · the US buys about half the world's medicine by value but a fifth of its doses." }
];

/* Other healthcare work (links only) */
window.ARCHIVE = [
  { k: "Healthcare analytics", t: "Payer Claims Risk Stratification", u: "https://github.com/asfiya-tehmeen/payer-claims-risk-stratification", stage: 2 },
  { k: "Regulatory", t: "EU vs GCC CTD comparison (Paracetamol)", u: "https://github.com/asfiya-tehmeen/Comparative-Development-of-CTD-for-Paracetamol-EU-and-GCC-Regulatory-Submissions", stage: 3 },
  { k: "Computational biology", t: "IL-17A drug discovery: 120+ compounds screened", u: "https://github.com/asfiya-tehmeen/ComputationalDrugDiscovery_Arthritis_docking_resources", stage: 1 }
];

/* Build log: dated from each project's results files and commits. Newest first. */
window.BUILDLOG = [
  { d: "2026-11-26", p: "fhir-summariser", tag: "fix", t: "Rebuilt the verifier's trend rule as a least-squares fit over every point; first-pass precision 0.964 → 0.98." },
  { d: "2026-11-26", p: "pv-intake-agent", tag: "run", t: "First agent runs on the frozen test split with gpt-oss-20b and gpt-oss-120b." },
  { d: "2026-11-26", p: "label-intelligence", tag: "data", t: "Re-ran the gold self-check on all 725 label-version pairs." },
  { d: "2026-11-25", p: "prior-auth-agent", tag: "eval", t: "gpt-oss-120b on 40 synthetic cases: 0 wrong auto-approvals across 8 trap types." },
  { d: "2026-11-25", p: "label-intelligence", tag: "data", t: "Linked FDA's SrLC database to DailyMed: 68 molecules, 725 pairs, 5,121 verified changes." },
  { d: "2026-11-25", p: "label-intelligence", tag: "build", t: "First US vs EU comparison (Xeljanz): 349 unmatched sentences queued for blinded review." },
  { d: "2026-11-25", p: "fhir-summariser", tag: "fix", t: "Found five verifier false positives in real model output (units, abbreviations, punctuation) and fixed them." },
  { d: "2026-11-25", p: "pv-intake-agent", tag: "eval", t: "Robustness check on real narratives with typos, abbreviations, lay language and messy transcripts." },
  { d: "2026-11-24", p: "biomedical-mcp", tag: "build", t: "Five MCP servers verified over stdio; 167-question benchmark generated from live APIs." },
  { d: "2026-11-24", p: "pv-intake-agent", tag: "eval", t: "Baselines on 2,000 test cases: logistic-regression triage reaches 0.985 serious-case recall." },
  { d: "2026-11-23", p: "biomedical-mcp", tag: "eval", t: "A 20-question stratified pass on gpt-oss-120b surfaced harness bugs before any result was reported." },
  { d: "2026-11-23", p: "pv-intake-agent", tag: "data", t: "Loaded 158,521 de-duplicated VAERS reports into DuckDB." },
  { d: "2026-11-11", p: "denialguard", tag: "ship", t: "Shipped five healthcare analytics projects with Power BI dashboards, and this portfolio." },
  { d: "2026-11-09", p: "sfda-drug-prices", tag: "data", t: "Scraped and cleaned 8,171 SFDA drug prices with a throttled, cached scraper." },
  { d: "2026-11-26", p: "incident-investigator", tag: "ship", t: "Pushed the incident investigator: state-machine orchestrator, policy layer and fault-injection evals." },
  { d: "2026-11-04", p: "flight-ops", tag: "build", t: "Latest pass on the Databricks lakehouse (15 commits since September)." },
  { d: "2026-10-28", p: "markets-assistant", tag: "eval", t: "Markets assistant golden-set evals: 18 of 19 pass against an 85% gate." },
  { d: "2026-10-27", p: "funnel-detective", tag: "ship", t: "Funnel Detective: 5 of 5 planted causes recovered, 79 of 80 clean controls across held-out seeds." },
  { d: "2026-10-23", p: "delivery-ops", tag: "ship", t: "Delivery ops pipeline and Streamlit dashboard: 40,392 events into 6,710 orders." },
  { d: "2026-10-22", p: "brief-search", tag: "ship", t: "Brief Search: grounding gate lifts LLM filter precision 92.6% → 100%." },
  { d: "2026-10-22", p: "listing-radar", tag: "ship", t: "Listing Integrity Radar: measurement endpoint 57 s → 0.1 s after vectorising." },
  { d: "2026-10-22", p: "influencer-predictor", tag: "ship", t: "Influencer CPA predictor: 55 passing unit tests." },
  { d: "2026-10-06", p: "governed-trading", tag: "build", t: "Governed trading platform: contracts, dead-letter table and Airflow quality gates, verified locally." },
  { d: "2026-10-05", p: "trader-coach", tag: "eval", t: "Trader coach guardrails: 25 of 25 adversarial dev attacks blocked." },
  { d: "2026-10-02", p: "travel-rule", tag: "ship", t: "Travel Rule simulator: 13 of 13 scenarios end in their expected status." },
  { d: "2026-10-02", p: "reconciliation-engine", tag: "ship", t: "Reconciliation engine: rebuilt USDC balance matches Etherscan, gap 0." },
  { d: "2026-09-25", p: "cdc-warehouse", tag: "ship", t: "CDC warehouse: ~43,000 change events, SCD2 history, 14 / 14 reconciliation checks." },
  { d: "2026-09-23", p: "retail-demand", tag: "ship", t: "Retail demand pipeline: −29.4% MAE vs seasonal naive, 4-page Power BI." },
  { d: "2026-09-15", p: "flight-ops", tag: "data", t: "First commit: flight data reconciled exactly to DOT published totals." },
  { d: "2026-08-04", p: "payer-claims-risk", tag: "ship", t: "Payer claims risk model: precision@100 52% vs 16% for a prior-spend rule." },
  { d: "2026-06-03", p: "markets-assistant", tag: "build", t: "First commit on the markets assistant agent." }
];
