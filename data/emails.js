// EDITABLE EMAIL DATA - ms_jadhav(E3), vk_pawar(E2), s_founder(E1)
const emails = [
  {
    "id": 1,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Offer Letter — Data Scientist, Onion InfoSec",
    "date": "2025-12-31T10:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "important"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "Offer_letter_Internship.pdf",
        "size": "218 KB",
        "type": "pdf",
        "url": "/Offer_letter_Internship.pdf"
      }
    ],
    "body": "<p>Hi Manas,</p>\n<p>It is my pleasure to formally extend an offer to you to join <strong>Onion InfoSec</strong> as a <strong>Data Scientist (E3)</strong>.</p>\n<p><strong>Role:</strong> Data Scientist Intern — Analytics & ML<br>\n<strong>Team:</strong> Product Intelligence (reporting to SF, E1)<br>\n<strong>Start Date:</strong> January 3, 2026<br>\n<strong>Location:</strong> Remote-first with occasional on-site syncs<br>\n<strong>CTC:</strong> As discussed</p>\n<p>Your first project will be <strong>MAYA</strong> — our Enterprise Decision Intelligence Platform — where you will be leading the analytics engine, ML pipelines, and experimentation infrastructure.</p>\n<p>Please sign and return the attached offer letter by <strong>January 2, 2026</strong>.</p>\n<p>We are genuinely excited to have you on board. Happy New Year!<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 2,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "Re: Offer Letter — Data Scientist, Onion InfoSec",
    "date": "2026-01-01T11:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "important"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "Offer_Letter_Signed_MJ.pdf",
        "size": "221 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>Hi SF,</p>\n<p>I am delighted to formally accept the offer. Please find the signed letter attached.</p>\n<p>I have reviewed the scope for MAYA — it is an ambitious and well-architected platform and I am excited to contribute, especially on the analytics and ML layers. I will come prepared on January 3rd.</p>\n<p>Thank you for this opportunity. Looking forward to working with you and VP.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 3,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "MAYA onboarding pack & repo access",
    "date": "2026-01-03T09:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "important"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "MAYA_Onboarding_Checklist.pdf",
        "size": "142 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>MJ,</p>\n<p>Welcome aboard! Onboarding checklist is attached. Key things to set up today:</p>\n<ul>\n  <li>Clone the <code>maya/</code> monorepo and run <code>docker-compose up -d</code></li>\n  <li>Request access to the ClickHouse OLAP cluster (ping VP)</li>\n  <li>Review the <code>src/analytics/</code> and <code>src/ml/</code> directories — those are your primary ownership areas</li>\n  <li>Read the architecture doc in <code>docs/architecture.md</code></li>\n</ul>\n<p>Your first sprint starts Jan 5. Daily standups at 10 AM.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 4,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Hey! Quick intro + ClickHouse access",
    "date": "2026-01-03T10:15:00",
    "read": true,
    "starred": false,
    "labels": [
      "important"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>Hey MJ!</p>\n<p>Welcome to the team — really glad you're here. I'm VP, E2, and I own the ingestion and storage layers. You and I will be working very closely on the analytics engine and feature store.</p>\n<p>I've provisioned your ClickHouse read/write credentials — they'll arrive via secure channel shortly. Also added you to the <code>maya-dev</code> Slack channel.</p>\n<p>One heads-up: the Kafka ingestion pipeline currently has a lag spike issue on high-throughput windows. Not blocking but worth knowing as you explore the event store schema.</p>\n<p>Let's do a quick 30-min sync today at 3 PM to walk you through the codebase?<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 5,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: funnel query returning wrong conversion counts",
    "date": "2026-01-07T11:00:00",
    "read": false,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Found a bug in <code>src/analytics/funnels.py</code> — the conversion rate computation is double-counting users who re-enter the funnel after dropping off. The <code>DISTINCT user_id</code> filter isn't scoped to the funnel session window, so repeat entries inflate the numerator.</p>\n<p>Affects the \"Signup → Activation → Purchase\" funnel specifically. We're showing 34% conversion when the real number is closer to 21%.</p>\n<p>Can you take a look? I'd suggest adding a session-scoped CTE before the main aggregation.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 6,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: funnel query returning wrong conversion counts",
    "date": "2026-01-08T14:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Confirmed and fixed. The root cause was in the session boundary logic — we were using <code>event_timestamp</code> directly without anchoring to the first funnel entry per user. I've added a <code>session_start</code> window using <code>ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_timestamp)</code> and scoped the conversion check within a 72-hour window from session start.</p>\n<p>Conversion rates now match what we'd expect from the raw event counts. PR is up: <code>fix/funnel-session-scoping</code>.<br>Tests passing on the ClickHouse staging cluster.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 7,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Sprint 1 priorities — analytics engine",
    "date": "2026-01-09T09:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>Team,</p>\n<p>Sprint 1 focus for MJ:</p>\n<ol>\n  <li>Finish funnel analysis module — session-scoped, multi-step, with attribution support</li>\n  <li>Start cohort retention grid — weekly and monthly granularity</li>\n  <li>Schema review for the feature store (coordinate with VP)</li>\n</ol>\n<p>VP owns ingestion pipeline stabilisation and Kafka lag investigation.</p>\n<p>Demo to me on Jan 16. Let's build something solid.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 8,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: Kafka consumer lag spiking on batch import windows",
    "date": "2026-01-12T10:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>The Kafka consumer lag is spiking to ~80k messages during batch import windows (nightly ETL). The <code>src/ingestion/stream_processor.py</code> consumer group isn't scaling partitions dynamically — it's pinned at 4 partitions during a window that needs ~16.</p>\n<p>I'm going to add auto-scaling via the Kafka Streams DSL. Wanted to flag it since it could affect the feature store freshness you're designing against.</p>\n<p>Feature store writes may be delayed by up to 12 minutes during these windows. Okay for now, but we'll need to address before the retention analytics go live.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 9,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "Cohort retention module — design doc",
    "date": "2026-01-13T16:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "cohort_retention_design.pdf",
        "size": "188 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>SF,</p>\n<p>Attached is the design doc for the cohort retention module. Key decisions:</p>\n<ul>\n  <li>Using ClickHouse's <code>retention()</code> aggregate function for day-N retention rather than custom SQL — 40x faster on large cohorts</li>\n  <li>Supporting both event-based and calendar-based cohort definitions</li>\n  <li>Caching computed cohort grids in Redis with a 1-hour TTL for the dashboard layer</li>\n</ul>\n<p>Happy to walk through it on the Jan 16 demo.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 10,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Sprint 1 review — strong start",
    "date": "2026-01-16T17:30:00",
    "read": false,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>Team,</p>\n<p>Great Sprint 1. Funnel module is solid and the retention design doc is exactly the direction I wanted. A few notes:</p>\n<ul>\n  <li>Funnel fix was fast — well done MJ</li>\n  <li>Kafka lag needs to be fully resolved before Sprint 3 — VP please prioritise</li>\n  <li>Feature store schema needs sign-off next week</li>\n</ul>\n<p>Sprint 2 planning Monday 10 AM.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 11,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: Redis cache stampede on cohort grid expiry",
    "date": "2026-01-20T11:00:00",
    "read": false,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Hit a cache stampede on the cohort retention endpoint in staging. When the Redis TTL expires for a large cohort (e.g., monthly cohort with 500k users), all concurrent API requests try to recompute it simultaneously — killing the ClickHouse cluster.</p>\n<p>Suggest implementing a probabilistic early recomputation (PER) or a mutex lock with a background refresh. The <code>src/analytics/cohort.py</code> cache layer is the right place to add this.</p>\n<p>— <strong>VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 12,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: Redis cache stampede on cohort grid expiry",
    "date": "2026-01-21T15:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Fixed with a Redis-based distributed lock using <code>SET NX PX</code>. Only one worker recomputes on expiry; others get a 200ms retry loop until the fresh value is written. Also added jitter to TTL (±5 min) to prevent synchronised mass expiry across cohort keys.</p>\n<p>Tested under 200 concurrent requests — no stampede, ClickHouse CPU stayed under 30%. PR: <code>fix/cohort-cache-stampede</code>.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 13,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "ML layer kickoff — churn prediction & LTV",
    "date": "2026-01-23T09:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Time to start on the ML layer. Sprint 3 priorities:</p>\n<ol>\n  <li><strong>User LTV prediction</strong> — regressor, trained on 90-day transaction history</li>\n  <li><strong>Churn prediction</strong> — binary classifier, 30-day churn horizon</li>\n  <li>Both models should be wired into the feature store and exposed via the prediction API endpoint</li>\n</ol>\n<p>Use XGBoost as baseline. We can explore neural approaches later if the baseline underperforms.</p>\n<p>VP will handle the Airflow pipeline for scheduled retraining.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 14,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: feature store serving stale values during Airflow backfill",
    "date": "2026-01-27T10:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "bug",
      "urgent"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Critical issue — the feature store is serving stale feature values when Airflow runs a historical backfill. The problem is in <code>src/storage/feature_store.py</code>: the <code>get_features()</code> method isn't respecting the <code>as_of_timestamp</code> parameter correctly. It's defaulting to the latest value instead of the point-in-time value.</p>\n<p>This means your churn model training runs are leaking future information (data leakage). Models trained this week may be inflated.</p>\n<p>Please prioritise — this affects model validity.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 15,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: feature store serving stale values during Airflow backfill",
    "date": "2026-01-28T13:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Confirmed data leakage. The <code>as_of_timestamp</code> filtering was using a >= comparison instead of strict <. Fixed in <code>fix/feature-store-point-in-time</code>.</p>\n<p>Re-ran the churn model baseline after fix — AUC-ROC dropped from 0.91 to 0.78, which is expected and honest. Retraining is clean now. Will document the correct PIT join pattern in the feature store docs so this doesn't recur.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 16,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Sprint 2 review + Q1 roadmap alignment",
    "date": "2026-01-30T17:00:00",
    "read": false,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>Team,</p>\n<p>Sprint 2 done. Retention module is live on staging, feature store PIT issue resolved. The churn baseline at 0.78 AUC is a reasonable starting point.</p>\n<p>Q1 priorities going into February:</p>\n<ul>\n  <li>Improve churn model — feature engineering, hyperparameter tuning, target 0.84+ AUC</li>\n  <li>LTV regression — build and validate</li>\n  <li>Anomaly detection for metric spikes</li>\n  <li>A/B testing infrastructure (MJ leads)</li>\n</ul>\n<strong>— SF</strong>",
    "avatar": "SF"
  },
  {
    "id": 17,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Code review request — churn feature engineering PR",
    "date": "2026-02-03T11:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project",
      "review"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>PR up for the expanded feature set for churn: <code>feature/churn-v2-features</code>. Added RFM features (recency, frequency, monetary), session depth metrics, and product engagement score. </p>\n<p>Key things to review: null imputation strategy for cold-start users, the rolling window logic for the 7/14/30-day engagement features, and whether we should winsorise the monetary outliers at 99th percentile.</p>\n<p>Need review by Feb 5.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 18,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Code review request — churn feature engineering PR",
    "date": "2026-02-05T16:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "project",
      "review"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Reviewed. Overall solid. A few notes:</p>\n<ul>\n  <li>Cold-start imputation: median-fill is fine but we should flag these users with an <code>is_cold_start</code> boolean feature — lets the model learn a separate pattern</li>\n  <li>Winsorisation at 99th percentile: agreed, the top 1% are distorting the monetary distribution</li>\n  <li>Rolling windows: the 30-day feature is computing on calendar days, not 30 trailing business days — might matter for B2B users. Worth a flag.</li>\n</ul>\n<p>Approved with minor changes. Merge after addressing the cold-start flag.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 19,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "Churn model v2 — 0.86 AUC achieved",
    "date": "2026-02-10T14:00:00",
    "read": true,
    "starred": true,
    "labels": [
      "project"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "churn_v2_eval_report.pdf",
        "size": "340 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>SF,</p>\n<p>Churn model v2 is done. Results:</p>\n<ul>\n  <li>AUC-ROC: <strong>0.863</strong> (up from 0.78 baseline)</li>\n  <li>Precision @ top-20% risk decile: 71%</li>\n  <li>Key drivers: session_depth_7d, monetary_30d_winsorised, days_since_last_purchase</li>\n</ul>\n<p>XGBoost with 400 estimators, max_depth=6, learning_rate=0.05. Tuned via Optuna (150 trials). Full evaluation report attached.</p>\n<p>Ready to wire into the prediction API endpoint.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 20,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: prediction API OOM on large batch scoring requests",
    "date": "2026-02-12T10:30:00",
    "read": false,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>The <code>/predict/churn/batch</code> endpoint is running out of memory when request payloads exceed ~10k users. The whole feature matrix is being loaded into memory at once in <code>src/api/predict.py</code> before inference.</p>\n<p>Logs in <code>/var/log/maya/predict_oom.log</code>. Reproducible with a 15k user batch on staging.</p>\n<p>Suggest streaming the batch through the model in chunks of 1k.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 21,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: prediction API OOM on large batch scoring requests",
    "date": "2026-02-13T11:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Fixed. Batch endpoint now chunks input into configurable page sizes (default 1000, max 5000) and streams predictions back as newline-delimited JSON. Memory usage is flat at ~180MB regardless of batch size. Tested up to 50k users.</p>\n<p>PR: <code>fix/batch-predict-chunking</code>. Also added a <code>max_batch_size</code> config param in <code>config/api.yaml</code>.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 22,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "A/B testing infrastructure — scope & timeline",
    "date": "2026-02-16T09:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Time to build the experimentation layer. This is a critical piece of MAYA — clients will use it to measure the impact of product changes, pricing tests, and ML model upgrades.</p>\n<p>Requirements:</p>\n<ul>\n  <li>Assignment engine: deterministic user bucketing (hash-based), supports percentage splits</li>\n  <li>Stats engine: frequentist (t-test, chi-square) and Bayesian (beta-binomial) for conversion metrics</li>\n  <li>Sequential testing support with alpha-spending (O'Brien-Fleming)</li>\n  <li>CUPED variance reduction for continuous metrics</li>\n</ul>\n<p>Target: working prototype by Feb 28.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 23,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: LTV regression — negative predictions on low-engagement users",
    "date": "2026-02-19T11:00:00",
    "read": false,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>The LTV regression model is outputting negative predictions for users with near-zero engagement features. Mathematically possible from a linear model but semantically nonsensical (LTV can't be negative).</p>\n<p>Quick fix would be a <code>max(0, prediction)</code> clamp, but might be worth revisiting the model family — a log-space regression or Tweedie GLM might be a better fit for this distribution.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 24,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: LTV regression — negative predictions on low-engagement users",
    "date": "2026-02-20T14:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Switched to log-space regression (predicting log(LTV+1), then exponentiating). Eliminates the negative prediction issue entirely and the distribution fits much better. MAE improved by 18% on the holdout set.</p>\n<p>Also added a Tweedie GLM as a challenger in the model registry — we'll run both in shadow mode and pick the winner based on 2-week live performance. PR: <code>feat/ltv-log-regression</code>.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 25,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "A/B testing engine — prototype ready for review",
    "date": "2026-02-27T16:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "project"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "ab_testing_design_doc.pdf",
        "size": "275 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>SF,</p>\n<p>A/B testing engine prototype is done. What's in:</p>\n<ul>\n  <li>Hash-based deterministic bucketing with salt per experiment</li>\n  <li>t-test and chi-square for frequentist analysis</li>\n  <li>Beta-binomial Bayesian model with Thompson sampling for early stopping</li>\n  <li>CUPED implemented for session_duration and revenue metrics (reduces variance ~35%)</li>\n  <li>Basic sequential testing with Bonferroni correction (O'Brien-Fleming alpha-spending pending)</li>\n</ul>\n<p>Design doc attached. Ready for staging next week.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 26,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Q1 wrap + AlgoShastra pivot — need to talk",
    "date": "2026-02-28T18:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "important"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ, VP,</p>\n<p>Incredible Q1. MAYA's analytics and ML foundations are solid. I want to talk about what's next.</p>\n<p>I've been developing a separate idea — <strong>AlgoShastra</strong> — an AI-powered algorithmic trading platform for India. The ML and data infrastructure skills we've built on MAYA are directly transferable, and I think we have a real shot at this.</p>\n<p>I'd like you both involved. MJ — your work on the experimentation layer and ML pipelines is exactly the kind of rigour AlgoShastra needs for strategy verification and A/B testing of trading models.</p>\n<p>Can we meet Monday March 2 at 10 AM to discuss?<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 27,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "AlgoShastra — strategy verification engine design",
    "date": "2026-03-03T10:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "AlgoShastra_Strategy_Verification_v0.1.pdf",
        "size": "298 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>MJ,</p>\n<p>Attaching my initial design for the strategy verification engine. Key components I'm thinking about:</p>\n<ul>\n  <li>Walk-Forward Analysis framework — rolling train/test windows over 3 years of NSE data</li>\n  <li>Deflated Sharpe Ratio to penalise over-optimised strategies</li>\n  <li>Monte Carlo simulation for drawdown distribution (10,000 paths)</li>\n  <li>Out-of-sample holdout: last 6 months of data reserved, never touched during development</li>\n</ul>\n<p>Your experimentation background would be valuable here — especially the multiple testing correction piece. Happy to pair on this.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 28,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: AlgoShastra — strategy verification engine design",
    "date": "2026-03-04T14:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Great foundation. A few thoughts:</p>\n<ul>\n  <li>For multiple testing correction on strategy selection, Benjamini-Hochberg FDR control is probably better than Bonferroni here — we'll be running hundreds of strategies and Bonferroni will be too conservative</li>\n  <li>The Deflated Sharpe Ratio needs the number of trials as input — we should log every hyperparameter combination tested so we can compute this correctly</li>\n  <li>Consider adding Combinatorial Purged Cross-Validation (CPCV) — it's specifically designed for financial time series and handles the look-ahead bias problem more rigorously</li>\n</ul>\n<p>Let's pair Thursday.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 29,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "AlgoShastra — AI Copilot architecture discussion",
    "date": "2026-03-06T09:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>For the AI Copilot layer, I want to use a RAG pipeline on top of a Claude/GPT-4 class model. Key pieces:</p>\n<ul>\n  <li>Vector DB (Pinecone or Weaviate) indexed with strategy docs, SEBI circulars, and NSE data</li>\n  <li>Function calling so the LLM can invoke backtesting, portfolio queries, and paper trade APIs</li>\n  <li>Guardrails: the copilot must NOT give specific buy/sell recommendations — only analysis</li>\n</ul>\n<p>You built the MAYA ML APIs — can you define the function-calling schema for the AlgoShastra Copilot? Basically, what internal tools should the LLM be able to call?<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 30,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "Re: AlgoShastra — AI Copilot function-calling schema",
    "date": "2026-03-07T15:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "copilot_function_schema_v0.1.json",
        "size": "14 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>SF,</p>\n<p>Draft function-calling schema attached. Proposed tools the LLM can invoke:</p>\n<ul>\n  <li><code>get_portfolio_summary(user_id, as_of)</code> — returns positions, Greeks exposure, P&L</li>\n  <li><code>run_backtest(strategy_id, start_date, end_date, params)</code> — async, returns job_id</li>\n  <li><code>get_strategy_performance(strategy_id, metric)</code> — Sharpe, max drawdown, trust score</li>\n  <li><code>get_market_regime(symbol, timeframe)</code> — HMM-based regime classification</li>\n  <li><code>place_paper_trade(symbol, side, quantity, strategy_id)</code> — paper trading only</li>\n  <li><code>get_risk_alerts(user_id)</code> — active VaR breaches, correlation warnings</li>\n</ul>\n<p>Guardrail: <code>place_real_trade()</code> is deliberately absent from the schema — the copilot cannot trigger live execution.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 31,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: collaborative filtering recommender — cold start returning random results",
    "date": "2026-03-10T11:00:00",
    "read": false,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>The strategy recommender (collaborative filtering) is returning essentially random results for new users with fewer than 5 interactions. The matrix factorisation model has no embeddings for them so it's falling through to a default that returns arbitrary items.</p>\n<p>We need a proper cold-start fallback — probably popularity-based ranking (top strategies by subscriber count and trust score) segmented by risk profile. Users fill out risk profile on signup, so we have that signal.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 32,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: collaborative filtering — cold start fix",
    "date": "2026-03-11T14:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Fixed. Cold-start path now falls back to a content-based ranker using the risk profile questionnaire answers (risk_appetite, preferred_asset_class, capital_range, holding_period). Strategies are scored by cosine similarity against these attributes weighted by trust_score and 30-day subscriber growth rate.</p>\n<p>New users get meaningful, safe recommendations immediately. The CF model kicks in after 10 interactions. PR: <code>feat/recommender-cold-start-fallback</code>.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 33,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Market regime detection — model selection decision",
    "date": "2026-03-14T10:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>For regime detection, we've been discussing HMM vs LSTM. What's your take after the initial experiments? I want to make a call this week.</p>\n<p>Key consideration: this will be used in real-time by the AI Copilot and the Risk Shield, so latency matters. The regime signal updates every 15 minutes during market hours.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 34,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "Re: Market regime detection — recommendation",
    "date": "2026-03-14T16:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "regime_detection_model_comparison.pdf",
        "size": "220 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>SF,</p>\n<p>Recommendation: <strong>HMM for production, LSTM as challenger in shadow mode.</strong></p>\n<p>HMM results: 4-state model (bull trending, bear trending, high-vol choppy, low-vol ranging) on Nifty 50 daily data. Regime transitions are interpretable and align well with historical events (COVID crash, 2022 correction). Inference latency: ~4ms.</p>\n<p>LSTM (bidirectional, 3-layer) achieves marginally better classification accuracy on validation data but inference takes ~180ms and requires GPU. Not worth the latency cost for a 15-minute signal.</p>\n<p>Full comparison attached.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 35,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: anomaly detection — false positives on earnings announcement days",
    "date": "2026-03-18T11:00:00",
    "read": false,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>The Isolation Forest anomaly detector is flagging volume spikes on earnings announcement days as anomalies — which is technically correct but operationally useless (we expect high volume on results days). Traders are getting noise alerts every earnings season.</p>\n<p>We need an earnings calendar integration so the anomaly detector can treat these as expected events and set different thresholds on announcement days.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 36,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: anomaly detection — earnings calendar fix",
    "date": "2026-03-19T15:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Fixed. Integrated NSE corporate actions calendar. On earnings announcement days (±1 day), the Isolation Forest contamination parameter is adjusted from 0.05 to 0.15, effectively raising the bar for what counts as anomalous. Volume spikes up to 4x the 20-day average are treated as expected and suppressed from alerts.</p>\n<p>Also added a flag <code>is_announcement_day</code> in the alert payload so downstream consumers can filter if needed. PR: <code>feat/anomaly-earnings-calendar</code>.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 37,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Propensity scoring + dynamic position sizing models — sprint scope",
    "date": "2026-03-21T09:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Two more ML components for the next sprint:</p>\n<ol>\n  <li><strong>Propensity scoring</strong> — probability that a trader will subscribe to a paid tier within 30 days. Use logistic regression + calibration (Platt scaling). Feed into the AI Copilot so it can time upgrade prompts intelligently.</li>\n  <li><strong>Dynamic position sizing</strong> — Kelly Criterion variant adjusted for real-time confidence from the churn/LTV models. Positions scale down when the regime model shows high-volatility state.</li>\n</ol>\n<p>Target completion: March 31.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 38,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: trust score algorithm — strategies with <30 days data scoring too high",
    "date": "2026-03-25T10:30:00",
    "read": false,
    "starred": true,
    "labels": [
      "bug",
      "urgent"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Serious issue with the Trust Score algorithm. Strategies with less than 30 days of forward-test data are receiving inflated trust scores because the Sharpe ratio and drawdown components aren't penalised for short track records. A 10-day strategy with 5 great days is scoring 82/100.</p>\n<p>We need a minimum data penalty — probably a Bayesian shrinkage or a confidence interval adjustment on the Sharpe that widens significantly for short track records. This is a reputational risk if left in production.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 39,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: trust score — Bayesian shrinkage fix",
    "date": "2026-03-26T14:30:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Fixed using the Probabilistic Sharpe Ratio (PSR) — computes a p-value for the observed Sharpe against a benchmark, accounting for number of observations. Strategies with fewer than 90 days of data now have their Sharpe component shrunk toward the prior (0 Sharpe) proportionally.</p>\n<p>A strategy with 10 days and 5 great days now scores 31/100 instead of 82. A 90-day strategy with the same annualised performance scores 74/100. Much more honest. PR: <code>fix/trust-score-psr-shrinkage</code>.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 40,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Pre-seed pitch prep — data room & model metrics",
    "date": "2026-03-28T09:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "important"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ, VP,</p>\n<p>We're preparing for the pre-seed pitch. Investors will want to see technical proof points, not just the deck. I need from you:</p>\n<ul>\n  <li>Model performance metrics summary (churn AUC, LTV MAE, regime accuracy, trust score calibration)</li>\n  <li>Architecture diagram showing the ML + verification pipeline</li>\n  <li>A few concrete examples of strategies the verification engine correctly rejected (anonymised)</li>\n  <li>Latency benchmarks: order execution path and copilot response time</li>\n</ul>\n<p>Target: data room ready by April 3.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 41,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Bug: RAG pipeline — Copilot hallucinating strategy performance numbers",
    "date": "2026-04-01T10:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "bug",
      "urgent"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Critical issue with the AI Copilot. It's occasionally fabricating strategy performance numbers that don't match our database — for example, telling a user a strategy has a 1.8 Sharpe when our records show 1.2.</p>\n<p>Root cause: the RAG retrieval is sometimes fetching outdated vector chunks (cached before the latest trust score update), and the LLM is \"filling in\" numbers when the retrieved context is ambiguous.</p>\n<p>Two fixes needed: (1) invalidate stale vectors on trust score update, (2) add a verification step where the LLM's stated numbers are checked against a direct DB call before the response is returned.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 42,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "vk_pawar@infosecmail.com",
    "subject": "Re: Bug: RAG — hallucination guard implemented",
    "date": "2026-04-02T15:00:00",
    "read": true,
    "starred": false,
    "labels": [
      "bug"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>VP,</p>\n<p>Both fixes implemented:</p>\n<ol>\n  <li>Vector invalidation: trust score update now publishes to a <code>trust_score_updated</code> Kafka topic. The RAG ingestion service subscribes and re-embeds the affected strategy doc within 30 seconds.</li>\n  <li>Hallucination guard: added a post-generation verification step. Any numeric value in the Copilot response is extracted via regex, looked up in the DB, and compared. If the deviation exceeds 5%, the response is regenerated with a stricter prompt that includes the ground-truth numbers explicitly.</li>\n</ol>\n<p>PR: <code>feat/copilot-hallucination-guard</code>. Testing on 500 historical queries — zero numeric hallucinations in validation set.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 43,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "Data room ML metrics — ready for review",
    "date": "2026-04-03T17:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "important"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "AlgoShastra_ML_Metrics_Summary.pdf",
        "size": "412 KB",
        "type": "pdf"
      },
      {
        "name": "AlgoShastra_Architecture_Diagram.pdf",
        "size": "180 KB",
        "type": "pdf"
      }
    ],
    "body": "<p>SF,</p>\n<p>Data room materials attached. Summary of headline numbers:</p>\n<ul>\n  <li>Churn model: AUC-ROC 0.863, precision 71% @ top-20% risk decile</li>\n  <li>LTV model: MAE ₹1,240 on holdout set (log-space regressor)</li>\n  <li>Regime detection: 87% classification accuracy on 4-state HMM, 4ms inference latency</li>\n  <li>Trust Score: PSR-calibrated, strategies with <90 days appropriately penalised — examples of 3 correctly rejected over-fitted strategies included (anonymised)</li>\n  <li>Copilot response latency: p50 1.8s, p95 3.4s (including RAG retrieval + hallucination guard)</li>\n  <li>Order execution path: p99 latency 43ms end-to-end (Mumbai co-location)</li>\n</ul>\n<p>Architecture diagram included. Let me know if you need anything else before the pitch.<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 44,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Pre-seed deck finalised — pitch on April 8",
    "date": "2026-04-05T11:00:00",
    "read": false,
    "starred": true,
    "labels": [
      "important"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "AlgoShastra_Pitch_Deck_Final.pdf",
        "size": "3.2 MB",
        "type": "pdf"
      }
    ],
    "body": "<p>MJ, VP,</p>\n<p>Deck is finalised. Pitch with the first investor group is confirmed for <strong>April 8 at 2 PM</strong>.</p>\n<p>The ML metrics you provided are excellent — particularly the trust score calibration story and the hallucination guard. That's the kind of engineering rigour that differentiates us.</p>\n<p>Please be on standby April 8 in case investors have technical questions. We're targeting ₹2–3 Cr pre-seed at ₹12 Cr valuation.</p>\n<p>Let's do it.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  },
  {
    "id": 45,
    "from": "vk_pawar@infosecmail.com",
    "fromName": "VP",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Final check — strategy verification pipeline end-to-end test",
    "date": "2026-04-06T09:30:00",
    "read": false,
    "starred": false,
    "labels": [
      "project"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>MJ,</p>\n<p>Running a full end-to-end test of the strategy verification pipeline before the pitch. Can you check the following before EOD:</p>\n<ul>\n  <li>Walk-forward analysis completing correctly for a 2-year backtest window</li>\n  <li>PSR-based trust score updating correctly after each forward-test cycle</li>\n  <li>Overfitting detection flagging the synthetic over-fitted strategy we planted in the test suite</li>\n  <li>Copilot returning correct trust score for a test strategy (hallucination guard active)</li>\n</ul>\n<p>All green, we're good to go for Tuesday.<br><strong>— VP</strong></p>",
    "avatar": "VP"
  },
  {
    "id": 46,
    "from": "ms_jadhav@infosecmail.com",
    "fromName": "MJ",
    "to": "s_founder@infosecmail.com",
    "subject": "Request: Experience Letter — urgent college submission",
    "date": "2026-04-20T10:15:00",
    "read": true,
    "starred": false,
    "labels": [
      "important"
    ],
    "hasAttachment": false,
    "attachments": [],
    "body": "<p>Hi SF,</p>\n<p>I hope you are doing well. I wanted to reach out regarding an urgent requirement from my college.</p>\n<p>My institution requires an <strong>experience letter / internship certificate</strong> as part of my academic submission. The deadline is very close and I need to submit it at the earliest.</p>\n<p>Could you please issue the experience letter at your earliest convenience? It should ideally mention my role (Data Scientist Intern), the duration of the internship, and a brief note on the work done.</p>\n<p>I apologise for the urgency and would really appreciate your help with this.</p>\n<p>Thank you,<br><strong>— MJ</strong></p>",
    "avatar": "MJ"
  },
  {
    "id": 47,
    "from": "s_founder@infosecmail.com",
    "fromName": "SF",
    "to": "ms_jadhav@infosecmail.com",
    "subject": "Re: Request: Experience Letter — please find attached",
    "date": "2026-04-20T23:35:00",
    "read": false,
    "starred": true,
    "labels": [
      "important"
    ],
    "hasAttachment": true,
    "attachments": [
      {
        "name": "Manas_Jadhav_Certificate.pdf",
        "size": "312 KB",
        "type": "pdf",
        "url": "/Manas_Jadhav_Certificate.pdf"
      }
    ],
    "body": "<p>Hi Manas,</p>\n<p>Please find your experience letter attached. It has been signed and is ready for submission.</p>\n<p>It has been an absolute pleasure working with you. Your contributions to MAYA and AlgoShastra — from the analytics engine to the ML pipelines and the A/B testing infrastructure — have been exceptional. You brought rigour, ownership, and genuine curiosity to every problem.</p>\n<p>Wishing you all the very best with your academic submission and everything ahead.</p>\n<p>Do keep in touch.<br><strong>— SF</strong></p>",
    "avatar": "SF"
  }
];
module.exports = emails;