// ============================================================
// EDITABLE TASKS DATA
// Timeline: Dec 31 2025 — Apr 6 2026
// Projects: MAYA (Jan–Feb) → AlgoShastra (Mar–Apr)
// ============================================================

const tasks = [
  // ── WEEK 0 — Dec 31 / Jan 1-2 (Pre-start) ──────────────────
  { id: 1,  title: "Sign and return offer letter",                description: "Review, sign, and email back the Onion InfoSec offer letter",                         due: "2026-01-01", priority: "high",   status: "done",        week: "Dec 31-Jan 2" },
  { id: 2,  title: "Pre-start reading — MAYA architecture doc",  description: "Read docs/architecture.md and README before day one",                                due: "2026-01-02", priority: "medium", status: "done",        week: "Dec 31-Jan 2" },

  // ── WEEK 1 — Jan 3-9 (MAYA onboarding & Sprint 1 start) ────
  { id: 3,  title: "Complete onboarding checklist",              description: "Set up accounts, clone maya/ repo, configure local dev environment",                  due: "2026-01-04", priority: "high",   status: "done",        week: "Jan 3-9" },
  { id: 4,  title: "Set up local dev environment",               description: "Run docker-compose, connect to ClickHouse staging cluster, validate data access",     due: "2026-01-04", priority: "high",   status: "done",        week: "Jan 3-9" },
  { id: 5,  title: "Codebase walkthrough with VP",               description: "30-min sync — review src/analytics/, src/ml/, src/ingestion/ with VP",               due: "2026-01-05", priority: "medium", status: "done",        week: "Jan 3-9" },
  { id: 6,  title: "Fix funnel conversion double-counting bug",  description: "Scope DISTINCT user_id to funnel session window in src/analytics/funnels.py",         due: "2026-01-08", priority: "high",   status: "done",        week: "Jan 3-9" },
  { id: 7,  title: "Explore event store schema",                 description: "Profile event tables in ClickHouse — identify nulls, cardinality, volume patterns",   due: "2026-01-09", priority: "medium", status: "done",        week: "Jan 3-9" },

  // ── WEEK 2 — Jan 12-16 (Funnel + cohort foundations) ───────
  { id: 8,  title: "Complete funnel analysis module",            description: "Session-scoped, multi-step funnel with multi-touch attribution support",              due: "2026-01-13", priority: "high",   status: "done",        week: "Jan 12-16" },
  { id: 9,  title: "Write cohort retention design doc",          description: "Document ClickHouse retention() approach, Redis caching strategy, cohort definitions",due: "2026-01-13", priority: "medium", status: "done",        week: "Jan 12-16" },
  { id: 10, title: "Feature store schema review with VP",        description: "Review proposed feature store schema, align on data types and partition keys",        due: "2026-01-14", priority: "high",   status: "done",        week: "Jan 12-16" },
  { id: 11, title: "Sprint 1 demo to SF",                        description: "Demo funnel module and retention design doc; present ClickHouse query benchmarks",    due: "2026-01-16", priority: "medium", status: "done",        week: "Jan 12-16" },

  // ── WEEK 3 — Jan 19-23 (Cohort retention build) ────────────
  { id: 12, title: "Build cohort retention module",              description: "Implement weekly/monthly cohort grids using ClickHouse retention() aggregate",        due: "2026-01-21", priority: "high",   status: "done",        week: "Jan 19-23" },
  { id: 13, title: "Fix Redis cache stampede on cohort expiry",  description: "Implement distributed lock + TTL jitter in src/analytics/cohort.py",                 due: "2026-01-21", priority: "high",   status: "done",        week: "Jan 19-23" },
  { id: 14, title: "Segment analysis — ML clustering prototype", description: "k-means clustering on user behavioural features for segmentation module",            due: "2026-01-23", priority: "medium", status: "done",        week: "Jan 19-23" },

  // ── WEEK 4 — Jan 26-30 (ML layer kickoff) ──────────────────
  { id: 15, title: "Fix feature store point-in-time leakage",    description: "Fix as_of_timestamp filter in src/storage/feature_store.py — strict < comparison",  due: "2026-01-28", priority: "high",   status: "done",        week: "Jan 26-30" },
  { id: 16, title: "Churn model — baseline XGBoost",             description: "Train baseline churn classifier, evaluate on holdout — AUC-ROC target 0.78+",        due: "2026-01-29", priority: "high",   status: "done",        week: "Jan 26-30" },
  { id: 17, title: "LTV regression — baseline model",            description: "Train LTV regressor on 90-day transaction history, compute MAE on holdout",          due: "2026-01-30", priority: "high",   status: "done",        week: "Jan 26-30" },
  { id: 18, title: "Sprint 2 review presentation",               description: "Demo retention module, feature store fix, and model baselines to SF",                 due: "2026-01-30", priority: "medium", status: "done",        week: "Jan 26-30" },

  // ── WEEK 5 — Feb 2-6 (ML tuning) ───────────────────────────
  { id: 19, title: "Review VP churn feature engineering PR",     description: "Check cold-start imputation, winsorisation, rolling window logic",                   due: "2026-02-05", priority: "medium", status: "done",        week: "Feb 2-6" },
  { id: 20, title: "Churn model v2 — feature engineering",       description: "Add RFM features, session depth, engagement score; add is_cold_start flag",          due: "2026-02-06", priority: "high",   status: "done",        week: "Feb 2-6" },
  { id: 21, title: "Hyperparameter tuning — churn XGBoost",      description: "Optuna tuning, 150 trials — target 0.84+ AUC-ROC",                                   due: "2026-02-06", priority: "high",   status: "done",        week: "Feb 2-6" },

  // ── WEEK 6 — Feb 9-13 (Churn v2 + batch predict) ───────────
  { id: 22, title: "Churn model v2 — evaluation report",         description: "Precision/recall/AUC on test set; SHAP feature importance; model card",              due: "2026-02-10", priority: "medium", status: "done",        week: "Feb 9-13" },
  { id: 23, title: "Fix batch prediction API OOM",               description: "Chunk feature matrix in /predict/churn/batch — 1000-row pages, streaming NDJSON",    due: "2026-02-13", priority: "high",   status: "done",        week: "Feb 9-13" },
  { id: 24, title: "LTV model — switch to log-space regression", description: "Predict log(LTV+1), exponentiate output; add Tweedie GLM as challenger",             due: "2026-02-13", priority: "medium", status: "done",        week: "Feb 9-13" },

  // ── WEEK 7 — Feb 16-20 (A/B infra + anomaly detection) ─────
  { id: 25, title: "A/B testing — assignment engine",            description: "Hash-based deterministic bucketing with per-experiment salt; support % splits",       due: "2026-02-18", priority: "high",   status: "done",        week: "Feb 16-20" },
  { id: 26, title: "A/B testing — frequentist stats engine",     description: "t-test and chi-square for conversion metrics; multiple testing correction",           due: "2026-02-19", priority: "high",   status: "done",        week: "Feb 16-20" },
  { id: 27, title: "Anomaly detection — Isolation Forest model", description: "Train Isolation Forest for metric spike detection; evaluate false positive rate",      due: "2026-02-20", priority: "medium", status: "done",        week: "Feb 16-20" },

  // ── WEEK 8 — Feb 23-27 (A/B infra complete) ─────────────────
  { id: 28, title: "A/B testing — Bayesian engine (beta-binom)", description: "Beta-binomial model with Thompson sampling for early stopping",                       due: "2026-02-25", priority: "high",   status: "done",        week: "Feb 23-27" },
  { id: 29, title: "CUPED variance reduction implementation",    description: "Implement CUPED for session_duration and revenue metrics — target 30%+ variance red", due: "2026-02-26", priority: "medium", status: "done",        week: "Feb 23-27" },
  { id: 30, title: "A/B testing engine — design doc & demo",     description: "Write design doc; demo prototype to SF; document CUPED and sequential testing",       due: "2026-02-27", priority: "medium", status: "done",        week: "Feb 23-27" },

  // ── WEEK 9 — Mar 2-6 (AlgoShastra pivot) ───────────────────
  { id: 31, title: "AlgoShastra kickoff — read pitch deck",      description: "Read AlgoShastra pitch deck end-to-end; map MAYA skills to AlgoShastra components",  due: "2026-03-03", priority: "high",   status: "done",        week: "Mar 2-6" },
  { id: 32, title: "Define Copilot function-calling schema",     description: "Design LLM tool schema: portfolio, backtest, strategy, regime, paper trade APIs",    due: "2026-03-07", priority: "high",   status: "done",        week: "Mar 2-6" },
  { id: 33, title: "Strategy verification — CPCV research",      description: "Read CPCV paper; assess applicability to AlgoShastra walk-forward framework",        due: "2026-03-06", priority: "medium", status: "done",        week: "Mar 2-6" },

  // ── WEEK 10 — Mar 9-13 (Verification engine + recommender) ─
  { id: 34, title: "Strategy verification — Walk-Forward engine",description: "Build rolling train/test WFA framework on NSE data with configurable windows",       due: "2026-03-11", priority: "high",   status: "done",        week: "Mar 9-13" },
  { id: 35, title: "Fix recommender cold-start — content-based", description: "Build content-based fallback ranker using risk profile; activate after 10 events",    due: "2026-03-11", priority: "high",   status: "done",        week: "Mar 9-13" },
  { id: 36, title: "Deflated Sharpe Ratio implementation",       description: "Implement DSR with trial count logging; penalise curve-fitted strategies",            due: "2026-03-12", priority: "medium", status: "done",        week: "Mar 9-13" },

  // ── WEEK 11 — Mar 16-20 (Regime detection + anomaly fix) ───
  { id: 37, title: "Market regime detection — HMM (4-state)",    description: "Train 4-state HMM on Nifty 50; classify bull/bear/choppy/ranging; eval accuracy",   due: "2026-03-17", priority: "high",   status: "done",        week: "Mar 16-20" },
  { id: 38, title: "Market regime detection — LSTM challenger",  description: "Train bidir LSTM as challenger; compare vs HMM on accuracy and inference latency",   due: "2026-03-18", priority: "medium", status: "done",        week: "Mar 16-20" },
  { id: 39, title: "Fix anomaly detection — earnings calendar",  description: "Integrate NSE corporate actions; adjust contamination param on announcement days",   due: "2026-03-19", priority: "high",   status: "done",        week: "Mar 16-20" },
  { id: 40, title: "Regime model comparison report",             description: "Document HMM vs LSTM results; recommend HMM for prod; present to SF",                due: "2026-03-20", priority: "medium", status: "done",        week: "Mar 16-20" },

  // ── WEEK 12 — Mar 23-27 (Propensity + trust score) ─────────
  { id: 41, title: "Propensity scoring model",                   description: "Logistic regression + Platt scaling; predict 30-day paid upgrade probability",        due: "2026-03-25", priority: "high",   status: "done",        week: "Mar 23-27" },
  { id: 42, title: "Dynamic position sizing — Kelly variant",    description: "Fractional Kelly with real-time confidence weighting; regime-aware scaling",          due: "2026-03-26", priority: "high",   status: "done",        week: "Mar 23-27" },
  { id: 43, title: "Fix trust score — PSR shrinkage for <90d",   description: "Replace raw Sharpe with Probabilistic Sharpe Ratio; shrink scores for short tracks", due: "2026-03-26", priority: "high",   status: "done",        week: "Mar 23-27" },

  // ── WEEK 13 — Mar 28 - Apr 3 (Data room + Copilot) ─────────
  { id: 44, title: "Monte Carlo drawdown simulation",            description: "10,000-path MC simulation for strategy drawdown distributions",                       due: "2026-03-31", priority: "medium", status: "done",        week: "Mar 28-Apr 3" },
  { id: 45, title: "Compile ML metrics summary for data room",   description: "Churn AUC, LTV MAE, regime accuracy, trust score calibration — investor-ready doc",  due: "2026-04-03", priority: "high",   status: "done",        week: "Mar 28-Apr 3" },
  { id: 46, title: "Architecture diagram — ML + verification",   description: "Draw end-to-end architecture for AlgoShastra ML and verification pipeline",          due: "2026-04-03", priority: "medium", status: "done",        week: "Mar 28-Apr 3" },

  // ── WEEK 14 — Apr 4-6 (Copilot hardening + pitch prep) ─────
  { id: 47, title: "Fix RAG — stale vector invalidation",        description: "Subscribe to trust_score_updated Kafka topic; re-embed strategy docs within 30s",    due: "2026-04-02", priority: "high",   status: "done",        week: "Apr 4-6" },
  { id: 48, title: "Implement Copilot hallucination guard",      description: "Post-generation numeric verification against DB; regenerate on >5% deviation",        due: "2026-04-02", priority: "high",   status: "done",        week: "Apr 4-6" },
  { id: 49, title: "End-to-end verification pipeline test",      description: "Run full E2E test: WFA + PSR trust score + overfitting detection + Copilot check",    due: "2026-04-06", priority: "high",   status: "in-progress", week: "Apr 4-6" }
];

module.exports = tasks;