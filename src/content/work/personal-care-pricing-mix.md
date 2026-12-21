---
title: "Palm Oil Forecasting & Prescriptive Decision Engine"
status: "published"
category: "systems"
orgContext: "Commodity & Commercial Analytics"
role: "Predictive & Prescriptive Modelling Lead"
timeframe: "2025"
outcomeOneLiner: "12-week palm oil spike early-warning ML paired with forward-buying rules, achieving 0.884 Test AUC-ROC."
heroStatement: "Engineering a 12-week palm oil early-warning system across 615 commodity features, 8 target formulations, and 2,376 model combinations—achieving 0.884 Test AUC-ROC (0.889 Recall) and 1–3% simulated procurement cost savings."
tags:
  - "Predictive → Prescriptive"
impactMetrics:
  - label: "Test Performance"
    value: "0.884 ROC · 0.889 Recall"
  - label: "Feature Funnel"
    value: "615 → 35 Features"
  - label: "Simulated Impact"
    value: "1–3% Cost Savings"
stack:
  - "Python"
  - "Random Forest + SMOTE"
  - "XGBoost"
  - "ARIMA / SARIMAX"
  - "LSTM / FFNN"
  - "GridSearchCV"
coverImage: "/projects/pricing-feature-pipeline.jpg"
coverAlt: "Feature engineering pipeline transforming 7 commodity charts into 615 model features"
gallery:
  - src: "/projects/pricing-feature-pipeline.jpg"
    caption: "Feature Engineering Pipeline: Transforming 7 commodity price/volume charts into 615 engineered features via technical indicators and direct, state-based, and multi-horizon transforms."
  - src: "/projects/pricing-domain-trend.jpg"
    caption: "Domain Analysis — Macro-Economic Regimes: 2012–2019 oversupply & EU biofuel phase-out, 2020–2022 COVID/Ukraine/export ban shock, and 2023+ normalization."
  - src: "/projects/pricing-domain-seasonal.jpg"
    caption: "Domain Analysis — Nov–Feb Seasonality Check: Recurring supply-shortage window showing why seasonality alone is too inconsistent without ML."
  - src: "/projects/pricing-arimax-tiers.jpg"
    caption: "Cross-Commodity Predictor Tiers: Pairwise correlation ranking across Tier 1 (Canola, Soyoil), Tier 2 (Soybean), and Tier 3 (USD/MYR, WTI & Brent Crude)."
hasSvgPipeline: false
featured: true
order: 5
objectiveAndImpact: "Palm oil accounts for 70–75% of bar soap manufacturing cost, swinging from USD 900 to USD 1,800 per metric ton within months and eroding margins when companies only react after costs rise. Within a 4-part commercial analytics framework, I led the end-to-end Predictive Modeling & Prescriptive Procurement Strategy engine—turning 3-month price spike forecasts into forward-buying rules—while teammates led the complementary Price Elasticity, Choice-Based Conjoint, and Salesforce Optimization tracks."
solutioningSteps:
  - phase: "Econometric Baseline"
    summary: "Benchmarked ARIMA, SARIMA, and ARIMAX via rolling and walk-forward splits (7.37% MAPE), revealing that classical models behaved like lagged trackers rather than early warnings."
  - phase: "615 → 35 Feature Funnel"
    summary: "Engineered 615 direct, state-based, and multi-horizon indicators across 7 commodities, then pruned to 35 core features (Set 6) using 96 baseline models."
  - phase: "8-Target & Model Pairing"
    summary: "Iteratively tested 8 regression/classification targets across RF, XGBoost, FFNN, and LSTM (2,376 tree + 900 NN configs); RF + SMOTE on rolling 90th-percentile spikes hit 0.884 Test AUC-ROC."
  - phase: "Prescriptive Rules"
    summary: "Coupled top-10% 12-week return alerts to capped forward-buying rules (Strategy A & B against 26X annual BAU volume), delivering ~1–3% simulated savings."
deepDives:
  - title: "Iterative Target Formulation & the 3-Month Horizon Challenge"
    optionsConsidered: "Predicting 12 weeks (3 months) ahead in volatile commodity markets is far harder than 1-week forecasting due to macro regime shifts. We iteratively tested 8 target variables—raw/max regression returns, fixed 20%/30% spikes, static 90th/95th percentiles, and rolling 120-week quantile spikes—paired across econometric, tree, and LSTM models."
    approachChosen: "Paired `target_class_rolling_quantile_spike_90pct_12w` (top 10% of returns over the trailing 120 weeks) with Random Forest + SMOTE, achieving 0.884 Test AUC-ROC (0.889 Recall) while avoiding both lag-prone ARIMA predictions and severe LSTM overfitting (0.96 Val ROC dropping to 0.598 Test ROC)."
    image:
      src: "/projects/pricing-targets.jpg"
      caption: "Iterative Target & Model Pairing Matrix: Rolling 120-week quantile spike targets paired with SMOTE unlocked usable recall."
  - title: "Systematic Feature Pruning (615 → 35) & Exhaustive GridSearchCV"
    optionsConsidered: "Weighed keeping all 615 technical and cross-commodity indicators (Canola, Soyoil, USDMYR, WTI, Brent) against progressive feature-importance pruning (Set 1 → Set 4 → Set 5 → Set 6), and compared Bayesian Optimization against GridSearchCV."
    approachChosen: "Applied rule-based importance pruning across 96 models to isolate 35 clean features, then ran 2,376 GridSearchCV combinations for full reproducibility and transparent hyperparameter sensitivity analysis."
    image:
      src: "/projects/pricing-features.jpg"
      caption: "615 → 35 Feature Importance Pruning Funnel Across 96 Baseline Models (XGBoost & Random Forest)"
  - title: "Bridging Predictive Alerts into Prescriptive Procurement Rules"
    optionsConsidered: "Evaluated acting on uncalibrated regression forecasts against discrete alert-driven procurement policies (Strategy A: +0.5X on alert; Strategy B: +1.0X on alert with remaining-period rebalancing) capped at 3X over a 26X annual BAU baseline."
    approachChosen: "Selected capped alert-driven forward buying so procurement teams lock in cheaper stock before predicted 12-week spikes without over-accumulating inventory."
    image:
      src: "/projects/pricing-zoomed-savings.jpg"
      caption: "Year-End Cost Cushioning (Nov–Dec 2024): Early-warning alerts triggered pre-emptive forward buying (Strategy A: +0.5X, Strategy B: +1.0X rebalance) ahead of late-year surges."
futureImprovements:
  - "Subscribe to paid real-time commodity news and geopolitical sentiment feeds—this build relied strictly on historical price/volume data, leaving sudden policy shocks (such as export bans) unseen."
  - "Automate weekly walk-forward retraining and alert delivery for procurement buyers."
  - "Incorporate warehouse holding costs and supplier lead-time constraints directly into the forward-buying cap."
---

Built as the predictive-to-prescriptive core of a broader 4-part commercial analytics framework, proving how iterative target engineering and simple business rules turn noisy 3-month forecasts into measurable margin protection.
