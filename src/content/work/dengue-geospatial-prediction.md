---
title: "Early Dengue Prediction & Geospatial Analytics"
status: "published"
category: "systems"
orgContext: "Public Health & Urban Analytics"
role: "Geospatial & NLP Lead"
timeframe: "2024"
outcomeOneLiner: "14-day, 150m-radius dengue cluster prediction combining spatial engineering and LDA news signals."
heroStatement: "Solving an 11.25-billion-row pairwise geodesic distance bottleneck (70× faster via NumPy vectorization and float32 sharding) to predict 14-day urban dengue clusters within 150m of residential blocks—achieving 0.962 test recall and 0.977 AUROC."
tags:
  - "Geospatial"
impactMetrics:
  - label: "Prediction Horizon"
    value: "14 Days · 150m"
  - label: "Pairwise Matrix"
    value: "11.25B Rows Solved"
  - label: "Test Recall / AUROC"
    value: "0.962 / 0.977"
stack:
  - "Python"
  - "NumPy Vectorization"
  - "Geodesic / WGS84"
  - "OneMap & OSM"
  - "FuzzyWuzzy / Levenshtein"
  - "Random Forest"
  - "LDA Topic Modeling"
coverImage: "/projects/dengue-cover.jpg"
coverAlt: "Geospatial feature extraction radius (1500m) and dengue prediction zone (150m) on OneMap"
gallery:
  - src: "/projects/dengue-feature-pipeline.jpg"
    caption: "Multi-Domain Feature Engineering Architecture: Integrates Dengue Case & Cluster features across 10 radii (50m–1,500m; last 14 days and since cluster start), yearly Construction Site counts, and 9 rolling Meteorological features (l14, l14_28, l28) into a unified 210-date modeling dataset."
  - src: "/projects/dengue-cover.jpg"
    caption: "Multi-Radius Spatial Scope: Evaluates HDB blocks within 3km of 15 NEA weather stations, extracting built-environment and cluster features within 1,500m to predict dengue emergence within 150m over the next 14 days."
  - src: "/projects/dengue-eval.jpg"
    caption: "Model Evaluation & Tuning (4:1 Stratified Split): Monthly stratified under-sampling on imbalanced data (1.59% positive; 2015–2019 train, 2020 test) paired with statistical + domain feature selection and threshold tuning lifted Random Forest to 0.962 Recall (0.977 AUROC, 0.720 Precision)."
  - src: "/projects/dengue-lda.jpg"
    caption: "5-Cluster LDA News Topic Modeling (pyLDAvis, coherence 0.527): Surfaces 5 public-health discourse clusters (government plans, reported cases, research, therapy/diagnostics, insecticides) across 2015–2020 dengue news."
hasSvgPipeline: false
featured: true
order: 6
objectiveAndImpact: "Public health and pest-control teams need early warning of emerging dengue clusters before cases spike. Drawing on civil construction domain intuition—where active earthworks and water-pooling sites correlate with vector breeding—this system predicts whether a dengue case will occur within 150m of an HDB block over the next 14 days, paired with 5-topic LDA media surveillance."
solutioningSteps:
  - phase: "Address Standardization"
    summary: "Resolved >20% coordinate deviations (>22.26m, up to >1km) across 3 messy address schemas using a 6-stage OneMap/OSM reference database, Levenshtein fuzzy scoring, and rule-based fallbacks."
  - phase: "Distance Matrix Scaling"
    summary: "Solved an 11.25B-row (~360 GB) pairwise geodesic bottleneck via float32 downcasting, 15,000 per-location sharded files, NumPy vectorization (~70× speedup), and 10 concurrent notebook workers (2-day build)."
  - phase: "Multi-Domain Feature Engineering"
    summary: "Engineered concentric-radius (50m–1,500m) dengue (l14, d0) and construction-site counts plus 9 rolling (l14, l14_28, l28) rainfall and temperature features from 3-nearest-station imputed NEA weather data."
  - phase: "Imbalanced Modeling & NLP"
    summary: "Combined 4:1 monthly stratified under-sampling, Z-test/IV/domain feature selection, and threshold tuning (Random Forest 0.962 recall on the 4:1 split) alongside 5-topic LDA news surveillance."
deepDives:
  - title: "Address Standardization & Rule-Based Geocoding Cascade"
    optionsConsidered: "Raw datasets exhibited >20% coordinate deviation (>22.26m, some >1km) and 3 inconsistent address schemas (Type 1: Blk + Street, Type 2: Street + Building/Project, Type 3: Street-only). Abbreviated street names such as '117 C'WEALTH DR' vs. OneMap's 'COMMONWEALTH DRIVE' scored only 69 on fuzzyscore_street under naive matching."
    approachChosen: "Constructed an iterative 6-stage OneMap + OpenStreetMap reference database paired with FuzzyWuzzy (Levenshtein) scoring and sequenced rule-based matching tailored to each schema type—automating nearly the entire corpus with only 38 edge-case addresses requiring manual verification."
    image:
      src: "/projects/dengue-fuzzy-address.jpg"
      caption: "Abbreviated HDB Address Challenge: 'C'WEALTH DR' records scored 69 on fuzzy street matching against OneMap's 'COMMONWEALTH DRIVE', motivating sequenced rule-based matching."
  - title: "Solving the 11.25-Billion-Row Pairwise Distance Bottleneck"
    optionsConsidered: "Naive float64 all-pairs geodesic computation across 150k coordinate sets × 15k base HDB locations required 11.25B rows (~360 GB raw, ~20× RAM expansion) and >1 month on pandas loops; programmatic multiprocessing.Pool() also degraded due to deeply nested functions and chunking overhead."
    approachChosen: "Downcast coordinates to float32 (sufficient 6-decimal precision), sharded outputs into 15,000 per-location files (<5 MB each) and per-date/per-year matrices, vectorized geodesic calculations via numpy.vectorize (~70× speedup), and ran 10 concurrent Jupyter Notebooks—completing the full build in 2 days."
    image:
      src: "/projects/dengue-distance-pipeline.jpg"
      caption: "Memory-Safe Sharded Distance Pipeline: Splitting 11.25B coordinate pairs into per-location files before consolidating into per-date and per-year matrices."
  - title: "Multi-Radius Feature Engineering, Weather Imputation & Selection"
    optionsConsidered: "Evaluated Haversine vs. WGS84 Geodesic minimum-distance buffers, dropping missing NEA weather rows vs. spatial imputation, and raw 1.59%-positive class imbalance vs. stratified under-sampling and domain-guided feature pruning."
    approachChosen: "Standardized on WGS84 Geodesic minimum distances across 10 radii (50m–1,500m), imputed missing NEA weather via 3-nearest stations (validated with 2-sample t-tests), and combined Z-tests, IV/WoE, and domain rules (14-day dengue incubation and mosquito lifecycle) to retain high-signal predictors."
    image:
      src: "/projects/dengue-weather.jpg"
      caption: "Multi-Scale Spatial Join: 3,000m Weather Station Influence & 1,500m Built-Environment Features."
futureImprovements:
  - "Pursue cross-agency data collaboration to incorporate granular population density, eatery/food-outlet proximity, and Wolbachia mosquito release zones."
  - "Run causal A/B testing on Wolbachia release areas to quantify statistically significant case reduction and guide risk-based targeting of future release zones."
  - "Integrate managing-agent and estate maintenance records (drainage clearing, grass cutting, and groundskeeping crews) to test whether maintenance cadence correlates with cluster emergence."
  - "Convert the sharded per-date and per-year distance matrices into an automated incremental ETL pipeline feeding a weekly hotspot dashboard for field inspection teams."
---

Connects civil engineering domain intuition with large-scale spatial feature engineering and unsupervised NLP.
