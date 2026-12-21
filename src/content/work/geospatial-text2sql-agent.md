---
title: "Natural-Language Geospatial Query Engine"
status: "published"
category: "transformation"
orgContext: "Public-Sector Agency (PoC & PoV)"
role: "Applied AI Architect & Lead"
timeframe: "2025"
outcomeOneLiner: "Bridging siloed geospatial layers and operational text records via plain-English queries, HITL transparency, and cost-tiered LLM routing."
heroStatement: "Proving value amid stakeholder skepticism—unifying siloed geospatial layers and operational text records behind a plain-English multi-agent loop with Human-in-the-Loop derivation, SQL audit logging, and 4-bit Llama 3 8B cost tiering."
tags:
  - "Text2SQL + Tool-Calling"
impactMetrics:
  - label: "Geometry Handling"
    value: "In-Memory GeoDataFrames"
  - label: "SLM Benchmark"
    value: ">90% Simple · >80% Mod"
  - label: "Governance"
    value: "HITL + SQL Audit Log"
stack:
  - "Python"
  - "GeoPandas"
  - "Shapely 2.0"
  - "PyProj"
  - "Llama 3 8B (4-bit)"
  - "Folium"
  - "Streamlit"
coverImage: "/projects/geospatial-agent-loop.svg"
coverAlt: "Supervisor and sub-agent orchestration loop combining probabilistic LLM planning with deterministic geospatial tools"
gallery:
  - src: "/projects/geospatial-agent-loop.svg"
    caption: "Supervisor & Sub-Agent Loop: Bridges siloed geospatial layers and textual DB records by pairing LLM probabilistic query planning with deterministic coded geospatial tools, DB value-probing LIKE retries, and Folium map verification."
hasBeforeAfterDemo: true
hasSvgPipeline: false
featured: true
order: 4
objectiveAndImpact: "Geospatial data (parcel boundaries, building footprints, location polygons) and operational data (leases, attributes, textual records) are traditionally stored in separate silos. Without GIS specialists writing custom scripts, business teams cannot combine both layers to visualize operational patterns on a map or run spatial analysis. Built as both a Proof of Concept (PoC) and Proof of Value (PoV) amid skepticism over whether LLMs could reliably interpret multiple metadata catalogs, this engine pairs plain-English querying with Human-in-the-Loop (HITL) transparency—showing officers exactly how every answer was derived—and logs every user query and LLM-generated SQL statement for continuous system improvement."
solutioningSteps:
  - phase: "Metadata & Layer Routing"
    summary: "Built a curated metadata catalog and runtime profiling so the Supervisor routes simple queries cleanly and selects the right spatial layer and operational table."
  - phase: "Deterministic Coded Tools"
    summary: "Built prior to embedded code interpreters—coded GeoPandas, Shapely, and PyProj operations as typed tools, pairing LLM planning with deterministic math."
  - phase: "DB Probing & Retry Loops"
    summary: "Added built-in DB value inspection and progressive SQL LIKE keyword searches inside a self-healing retry loop to recover from mismatched terms."
  - phase: "HITL, Logging & Model Tiering"
    summary: "Exposed SQL, layers, and Folium maps for HITL verification, logged every query/SQL pair, and benchmarked 4-bit Llama 3 8B (>90% simple, >80% moderate) to optimize cost."
systemBuildIntro: "To make plain-English spatial analysis trustworthy and cost-efficient for business users, the system combines five core mechanisms:"
systemBuildBullets:
  - label: "Probabilistic Routing & Planning"
    detail: "Lightweight routing handles straightforward layer/table selection, while complex multi-hop spatial and SQL queries escalate to a larger reasoning model."
  - label: "Deterministic Execution (Pre-Coded Tools)"
    detail: "Built before embedded code interpreters were available—popular GeoPandas, Shapely 2.0, and PyProj operations are coded as strict typed tools so spatial math never hallucinates."
  - label: "Value-Probing Retry Loop"
    detail: "When sparse metadata or inconsistent terminology causes an empty result, the DB sub-agent inspects actual column values and retries with progressive SQL LIKE keyword patterns."
  - label: "HITL Transparency & SQL Audit Logging"
    detail: "Officers see the exact SQL, layers, and interactive Folium map behind every answer (HITL), while all user queries and LLM-generated SQL are logged for ongoing system improvement."
  - label: "Cost-Tiered LLM Execution"
    detail: "Evaluation showed 4-bit quantized Llama 3 8B achieves >90% accuracy on simple queries and >80% on moderate queries, reserving larger models strictly for complex multi-hop reasoning."
deepDives:
  - title: "Deterministic Coded Tools, HITL Transparency & SQL Audit Logging"
    optionsConsidered: "Built before embedded code interpreters were available in our stack. Letting an LLM generate raw GeoPandas/SQL code freely risked syntax errors and wrong CRS projections, while returning a plain answer without derivation left skeptical stakeholders unable to trust the output."
    approachChosen: "Coded core geospatial operations (spatial_intersection_join, buffer, metric area, spatial join, and pre-aggregation) as deterministic Python tools, surfaced SQL/layer/map provenance for Human-in-the-Loop (HITL) verification, and logged every user query and generated SQL statement for continuous error analysis."
    image:
      src: "/projects/geospatial-tools-hitl.svg"
      caption: "Probabilistic Planning → Deterministic Coded Tools → Human-in-the-Loop Derivation View → Query & SQL Audit Logging."
  - title: "Layer Selection, Sparse Metadata & DB Value-Probing Retry Loops"
    optionsConsidered: "Early metadata catalogs were incomplete, making it easy for the agent to pick the wrong geospatial layer or fail exact-match filters when user phrasing differed from stored database values."
    approachChosen: "Paired the Supervisor metadata router with built-in DB value-inspection tools and progressive SQL LIKE keyword searches inside a diagnostic retry loop—allowing sub-agents to inspect real DB values, relax filters, or switch layers automatically."
    image:
      src: "/projects/geospatial-retry-flow.svg"
      caption: "Self-Healing Layer Selection & DB Value-Probing Loop: Inspects distinct DB values and relaxes SQL LIKE patterns before retrying."
  - title: "LLM Cost-Accuracy Tiering (4-bit Llama 3 8B vs. Larger Models) & In-Memory Geometries"
    optionsConsidered: "Running a large frontier model for every query and dumping raw polygon coordinates into LLM prompts was both expensive and prone to overflowing context limits."
    approachChosen: "Routed simple routing and simple/moderate queries (>90% and >80% accuracy) to 4-bit quantized Llama 3 8B while escalating complex multi-hop queries to a larger model—and kept raw geometries in Python GeoDataFrame memory, passing only column schemas and sample rows to the LLM."
    image:
      src: "/projects/geospatial-model-tiering.svg"
      caption: "Cost-Tiered LLM Benchmark (4-bit Llama 3 8B vs. Larger Model for Complex Queries) & In-Memory GeoDataFrame Isolation."
futureImprovements:
  - "Migrate custom tool definitions to Model Context Protocol (MCP) servers and add a sandboxed code interpreter so the agent can execute custom ad-hoc spatial logic beyond pre-coded tools."
  - "Invest in deeper upstream data pre-processing with business and domain teams to build comprehensive metadata catalogs and formal domain ontologies—strengthening automated layer selection and term disambiguation."
  - "Replace the single-process Streamlit prototype with a decoupled FastAPI + React/Leaflet web application backed by PostGIS persistence."
  - "Build an automated spatial-query evaluation suite from logged user/SQL pairs to benchmark multi-hop join accuracy and layer-selection precision."
---

A PoC and PoV that overcame stakeholder skepticism—bridging siloed geospatial polygons and operational text records with HITL derivation transparency, SQL audit logging, and cost-tiered LLM routing.
