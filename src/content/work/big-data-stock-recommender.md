---
title: "Scalable Big Data Hybrid Stock Recommender Engine"
status: "published"
category: "systems"
orgContext: "Enterprise Financial Analytics"
role: "Data & ML Systems Engineer"
timeframe: "2026"
outcomeOneLiner: "Automated Lakehouse ingestion, MLflow champion-challenger training, and PostgreSQL serving under 24 GB RAM."
heroStatement: "From 300k+ raw SEC filings and daily market feeds to automated champion-challenger ML signals—engineered to run end-to-end inside a 24 GB local Lakehouse with zero cloud spend."
tags:
  - "Medallion Lakehouse"
impactMetrics:
  - label: "Ingestion & Training"
    value: "Automated Airflow DAGs"
  - label: "Model Governance"
    value: "MLflow Champion-Challenger"
  - label: "Compute Ceiling"
    value: "24 GB RAM Local PoC"
stack:
  - "PySpark"
  - "Apache Airflow"
  - "Delta Lake / MinIO"
  - "PostgreSQL"
  - "XGBoost"
  - "MLflow"
  - "Docker"
  - "Streamlit"
coverImage: "/projects/stock-cover.jpg"
coverAlt: "Containerized Medallion Lakehouse architecture with Airflow, Spark, MinIO, Delta Lake, XGBoost, MLflow, PostgreSQL, and Streamlit"
gallery:
  - src: "/projects/stock-cover.jpg"
    caption: "End-to-End Dockerized Architecture: Airflow orchestrates idempotent ingestion into MinIO/Delta Lake; PySpark engineers Gold features for MLflow champion-challenger training; PostgreSQL serves sub-second predictions to Streamlit."
  - src: "/projects/stock-ui-dashboard.jpg"
    caption: "Live Analyst Dashboard: Surfaces real-time technicals (RSI, SMA-200), SEC 10-Q fundamentals, insider trading activity, and AlphaVantage news sentiment in one unified view."
  - src: "/projects/stock-ui-predictions.jpg"
    caption: "ML Predictions & Confidence Screening: Analysts filter daily per-ticker XGBoost buy signals by sector and confidence tier alongside computed target prices, stop-loss levels, and upside."
  - src: "/projects/stock-precision.jpg"
    caption: "Consolidated Precision Across S&P 500 Tickers: Per-ticker XGBoost evaluation ranked from best to worst, demonstrating why specialized per-asset models outperform a single generic market classifier."
hasSvgPipeline: false
featured: true
order: 3
objectiveAndImpact: "Investment analysts often lose hours stitching together market prices, macro indicators, insider filings, and news sentiment from separate feeds. Designed as a zero-cloud-cost SME trial, this platform automates daily data ingestion, feature engineering, champion-challenger model retraining, and signal serving in one reproducible system."
solutioningSteps:
  - phase: "Automated Ingestion"
    summary: "Idempotent Airflow DAGs with retries ingest Yfinance, FRED macro, SEC EDGAR filings, and AlphaVantage sentiment—safe to re-run without duplicates."
  - phase: "Delta Lakehouse"
    summary: "PySpark processes Bronze, Silver, and Gold tables on MinIO/Delta Lake using ACID upserts, schema enforcement, and full time-travel lineage."
  - phase: "Automated MLflow Training"
    summary: "Per-ticker XGBoost pipelines train on Gold features, log artifacts to MinIO/MLflow, and promote winners via champion-challenger checks."
  - phase: "Decoupled Serving"
    summary: "Final daily inference outputs and peer-asset similarity scores write to PostgreSQL, keeping Streamlit queries sub-second without touching Spark."
deepDives:
  - title: "Storage Strategy: Delta Lakehouse (MinIO) vs. Traditional Lake or RDBMS"
    optionsConsidered: "Evaluated schema-on-write relational databases (brittle for 300k+ SEC XML filings and JSON feeds) and raw object lakes (no ACID transactions, prone to duplicate rows on DAG retries) against Delta Lake on MinIO."
    approachChosen: "Used Delta Lake on MinIO for Bronze/Silver/Gold storage with idempotent ACID upserts, schema enforcement, and time travel, while reserving PostgreSQL strictly for MLflow metadata and fast serving."
    image:
      src: "/projects/stock-deltalake.jpg"
      caption: "Delta Lake ACID Transactions, Schema Enforcement & Time Travel vs. Traditional Data Lakes"
  - title: "Deployment Topology: Local Containerized SME Trial vs. Full Cloud Stack"
    optionsConsidered: "Weighed managed cloud services (AWS EMR/SageMaker/GCP) against a local Docker Compose + WSL2 stack given the SME trial budget and strict 24 GB RAM hardware ceiling."
    approachChosen: "Built a 1:1 containerized local mirror using Dockerized Airflow, Spark, MinIO, MLflow, and PostgreSQL—delivering zero cloud spend during trial with zero-code migration to AWS ECS or GKE."
    image:
      src: "/projects/stock-local-cloud.jpg"
      caption: "Containerized Local Mirror (Docker / WSL2) Designed for Zero-Code Cloud Migration"
  - title: "Triple-Barrier Event Labeling & Per-Ticker MLflow Pipelines"
    optionsConsidered: "Considered naive next-day return thresholds (noisy and imbalanced) and a single global market model against event-based triple-barrier labeling with specialized per-ticker XGBoost sklearn Pipelines."
    approachChosen: "Bundled preprocessing and XGBoost inside per-ticker MLflow sklearn Pipelines trained on triple-barrier events (+1 profit-take, -1 stop-loss, 0 horizon) with strict 95-feature input schemas."
    image:
      src: "/projects/stock-triple-barrier.svg"
      caption: "Triple-Barrier Event Labeling: Upper Profit-Take (+1), Lower Stop-Loss (-1), and Time Horizon (0)"
futureImprovements:
  - "Replace the rapid-prototype Streamlit interface with a decoupled React/Next.js web frontend backed by a FastAPI serving layer for multi-user concurrency, richer charting, and role-based access control."
  - "Combine sector-level regime models with per-ticker expert models using a weighted composite scoring layer for stronger cross-asset ranking."
  - "Add automated feature-drift alerts and scheduled champion-challenger promotion gates in Airflow."
  - "Promote the Docker Compose stack directly to managed cloud containers (AWS ECS / GKE) with zero application code changes."
---

Clearly separates ingestion, Lakehouse storage, MLflow model governance, and PostgreSQL serving so every layer scales independently.
