---
title: "WhatsApp AI Diet Coach & Multimodal Nutrition Engine"
status: "published"
category: "systems"
orgContext: "Applied AI Product & Personal Systems Build"
role: "Principal Architect & Full-Stack AI Engineer"
timeframe: "2026"
outcomeOneLiner: "Multimodal WhatsApp nutrition coach fusing 2,482 HPB food benchmarks, live web grounding, standing memory, and anti-ban delivery."
heroStatement: "Turning casual WhatsApp meal photos and natural-language messages into calibrated nutrition tracking—fusing a 2,482-dish Singapore HPB hybrid search engine (<7ms), live web grounding, versioned standing habits, and humanized anti-ban delivery, synced to a live web portal."
tags:
  - "Multimodal AI"
impactMetrics:
  - label: "Food Benchmark"
    value: "2,482 HPB Dishes (<7ms)"
  - label: "Memory Control"
    value: "Append-Only Versioning"
  - label: "Live Companion"
    value: "meals.limsz.uk"
stack:
  - "Python / FastAPI"
  - "PostgreSQL 16 + pg_trgm"
  - "NumPy 768-dim Search"
  - "Gemini & OpenRouter"
  - "Evolution API"
  - "MinIO S3"
  - "APScheduler"
  - "Docker"
coverImage: "/projects/diet-cover-hero.jpg"
coverAlt: "ZhongWAE WhatsApp AI Diet Coach hero showing meal photo logging and live nutrition summary"
gallery:
  - src: "/projects/diet-architecture-flow.svg"
    caption: "End-to-End Pragmatic Hexagonal Architecture: Evolution API webhook ingestion & photo-burst debounce → 3-stage multimodal decomposition → parallel HPB hybrid + live web grounding → anti-ban outbound gatekeeper → live companion portal."
  - src: "/projects/diet-portal-overview.jpg"
    fullWidth: true
    caption: "Live Companion Portal (meals.limsz.uk — Overview & Trends): Tracks Fair Rolling Avg (averaging only complete days so missed logs never skew targets), 7-day consistency, and 14-day calorie/protein trends."
  - src: "/projects/diet-portal-today.jpg"
    fullWidth: true
    caption: "Transparent Meal Explainability (Today View): Pairs scale-verified meal photos with expandable 'Why this estimate?' clinical rationales synced directly from WhatsApp."
hasSvgPipeline: false
featured: true
order: 1
objectiveAndImpact: "Calorie-tracking apps already exist, but they demand tedious manual entry—opening an app, searching menus, attaching photos, and filling structured forms. Built on a Pragmatic Hexagonal Architecture, this WhatsApp AI Diet Coach prioritizes effortless convenience: users simply message whatever they ate in unstructured text, snap casual photos, and send unstructured edits directly in chat, backed by Singapore HPB benchmarks, live web grounding, versioned standing habits, and a live companion portal."
liveUrl: "https://meals.limsz.uk/"
liveLabel: "Visit Live Companion Portal (meals.limsz.uk)"
systemBuildIntro: "The backend uses a Pragmatic Hexagonal (Ports & Adapters) architecture to eliminate vendor lock-in without enterprise boilerplate:"
systemBuildBullets:
  - label: "LLMProviderPort"
    detail: "Hot-swappable between Gemini (Google Search Grounding) and OpenRouter (with Tavily web search fallback)."
  - label: "StoragePort"
    detail: "Decouples media persistence across local MinIO S3 and AWS S3."
  - label: "MessageGatewayPort"
    detail: "Isolates Evolution API multi-device mechanics from core logic, enabling clean test mocks and future migration to Meta Cloud API."
  - label: "NutritionBenchmarkPort"
    detail: "Abstracts the sub-7ms hybrid HPB lookup (NumPy 768-dim cosine + PostgreSQL pg_trgm)."
  - label: "Pragmatic Persistence"
    detail: "Queries PostgreSQL 16 directly via asyncpg and Pydantic v2 unified contracts—avoiding redundant repository boilerplate."
solutioningSteps:
  - phase: "Multi-Source Ingestion"
    summary: "Harvested 2,482 official Singapore HPB food records via public BFF APIs, pre-computed 768-dim float32 embeddings (<7ms NumPy cosine), and paired them with live Gemini Search and Tavily web grounding."
  - phase: "Multimodal Pipeline"
    summary: "Debounced rapid photo bursts (30s–300s), decomposed Text, Photo, or Photo+Text inputs into structured food items, queried per-item HPB benchmarks, and added a 0ms regex fast-path for explicit user calories."
  - phase: "Memory & Versioning"
    summary: "Applied Mem0-style natural-language updates (add, update, delete) with append-only versioning (v1 → v2) for meals and standing habits, gating AI-distilled habits behind human coach approval."
  - phase: "Anti-Ban Gatekeeper"
    summary: "Isolated calculation from delivery behind an outbound queue with dual-path triage, 3-tier randomized jitter, proportional typing presence, quiet hours (01:00–07:00 SGT), and 5-minute coalescing."
deepDives:
  - title: "Multi-Source Nutrition Fusion & 3-Stage Multimodal Decomposition"
    optionsConsidered: "Single-shot vision prompts hallucinate portion densities for local dishes, while raw SQL text search misses semantic synonyms. Evaluated pure SQL pg_trgm against a 768-dim in-memory NumPy cosine index + live web search across Text-Only, Image-Only, and Image+Text inputs."
    approachChosen: "Harvested 2,482 HPB dishes via public BFF APIs and fused 0.35 pg_trgm + 0.65 768-dim cosine (<7ms, graceful SQL fallback) with parallel Gemini/Tavily web grounding. Inputs decompose into structured FoodComponent items (form, cooking method, sauces, oiliness) before clinical synthesis, with weight-scaled fallback and a 0ms regex fast-path when users supply explicit calories."
    image:
      src: "/projects/diet-nutrition-fusion.svg"
      caption: "3-Stage Multimodal Decomposition & Multi-Source Grounding: Parallel local HPB hybrid search (<7ms) + live web grounding + 0ms explicit-value fast-path."
  - title: "Humanized Outbound Gatekeeper: Preventing WhatsApp Bot Detection"
    optionsConsidered: "Allowing the CalorieEngine to reply immediately over Evolution API creates robotic burst patterns and high WhatsApp account ban risk. Evaluated direct synchronous replies against an asynchronous gatekeeper queue with humanized pacing."
    approachChosen: "Strictly isolated CalorieEngine from WhatsApp APIs. Intake triage routes user questions and memory updates to WINDOW_1 (5–30s jitter) and routine photo/scale logs to SCHEDULED_CHECKPOINT (09:30, 13:30, 20:00, 23:00 SGT + 2–30m jitter)—enforcing 5-min coalescing, proportional typing indicators, quiet hours (01:00–07:00 SGT), and dispatch-time SQL chaser suppression."
    image:
      src: "/projects/diet-outbound-gatekeeper.svg"
      caption: "Anti-Ban Outbound Gatekeeper: Deterministic intake triage, 5-minute queue coalescing, SQL chaser suppression, proportional typing presence, and 3-tier jitter."
  - title: "Natural-Language DB Updates, Standing Habits & Append-Only Versioning"
    optionsConsidered: "In-place UPDATE mutations erase audit history when users correct a meal or habit via chat, and naive LLM memory writes create duplicate keys. Evaluated destructive overwrites against Mem0/LangMem-style reconciliation and append-only versioning."
    approachChosen: "Enforced append-only versioning (v1 → v2, is_latest=true via uq_entity_memory_latest) for both meals and entity_memories, with a 0.72 token-Jaccard dedup guard* and 4-layer Pydantic cross-field validation. Explicit chat rules ('Remember that...') activate immediately, while AI-distilled habits stay quarantined in PENDING_APPROVAL until coach sign-off."
    image:
      src: "/projects/diet-memory-versioning.svg"
      caption: "Standing Memory Lifecycle: 3 acquisition pathways → Mem0-style reconciliation & 0.72 dedup guard* → append-only versioning → 4-stage LLM prompt injection."
    footnote: "*0.72 Token-Jaccard Dedup Guard: A fast, zero-API-cost similarity check that prevents duplicate rules when the AI paraphrases an existing habit (e.g., naming a new rule 'breakfast_egg_preparation' when 'morning_eggs' already exists). It strips filler words, compares key word overlap (scoring 0 to 1), and—whenever similarity reaches 0.72 or higher—updates the existing rule (v1 → v2) or suppresses already-dismissed AI suggestions instead of cluttering the database with near-duplicates."
futureImprovements:
  - "Calibrate individual metabolic baselines and dietary goals to compute personalized daily calorie targets and progressive deficit recommendations."
  - "Incorporate additional regional food nutrition datasets, packaged-food barcode registries, and wearable energy-expenditure telemetry (Apple Health / Garmin)."
  - "Migrate messaging transport from self-hosted Evolution API to enterprise Meta WhatsApp Cloud API (incorporating business verification and per-conversation template pricing) for commercial multi-tenant SLA and zero ban risk."
  - "Expand multi-user group role overrides so individual per-user standing memories seamlessly supersede shared group-level habits."
---

Combines pragmatic hexagonal architecture, multi-source nutrition grounding, and humanized anti-ban orchestration in a live daily system.
