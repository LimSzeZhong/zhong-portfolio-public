---
title: "Enterprise Document Intelligence Platform for Construction Operations"
status: "published"
category: "systems"
orgContext: "Construction Engineering (Company Redacted)"
role: "Applied AI Systems Lead"
timeframe: "2026"
outcomeOneLiner: "Multimodal RAG across complex engineering drawings, technical specifications, and subcontracts with citation provenance."
heroStatement: "Transforming complex 2D engineering & architectural drawings, multi-hundred-page technical specifications, and commercial subcontracts into a citation-backed multi-agent RAG platform—benchmarked across 12 extraction configs, 6 RAG architectures, and 4 PostgreSQL index tiers."
tags:
  - "Multimodal RAG"
impactMetrics:
  - label: "Extraction Accuracy"
    value: "91.6% vs. 85.8% Human"
  - label: "Drawing Retrieval"
    value: "3-Tier Hybrid (75% Hit@10)"
  - label: "Spec & Contract Chunking"
    value: "71.1% Win · 50% Less Embed"
stack:
  - "Python"
  - "Direct Vision LLMs"
  - "Docling & LlamaParse"
  - "PostgreSQL / pgvector"
  - "BGE-M3 + Reranker"
  - "LiteLLM"
  - "FastAPI"
  - "Docker"
coverImage: "/projects/construction-cover.jpg"
coverAlt: "Engineering Assistant UI showing hybrid RAG drawing search and 2D PDF drawing viewer"
gallery:
  - src: "/projects/construction-rag-flow.svg"
    caption: "End-to-End Multi-Agent RAG & Document Intelligence Flow: Zero-Trust Cloudflare ingress → FastAPI Supervisor (Normal / Deep Thinking 2× retry) → parallel Drawing & Spec/Contract specialists → local thread-safe BGE-M3 → Neon PostgreSQL (pgvector/pg_trgm) + private MinIO PDF.js proxy."
  - src: "/projects/construction-pareto.jpg"
    caption: "2D Pareto Efficiency Frontier: End-to-End Latency vs. Cost per 1,000 Drawings across 4 parser tiers (Local Qwen SLM, Docling + Lite, Direct Vision Flash, LlamaParse + Lite) × 3 prompt tiers."
  - src: "/projects/construction-spec-ui.jpg"
    caption: "Structure-Preserving Specification Search UI: LlamaParse preserves nested clauses and engineering tables (e.g., concrete slump tables) with side-by-side PDF.js page grounding."
  - src: "/projects/construction-cover.jpg"
    caption: "Hybrid RAG Drawing Search UI: Engineers query Architectural, C&S, and M&E drawings by sheet code, gridline, or semantic intent and inspect the exact 2D PDF inline."
hasSvgPipeline: false
featured: true
order: 2
objectiveAndImpact: "While upstream design teams author in BIM and CAD, field engineers and site supervisors still rely on PDFs and 2D printouts on site for practical construction execution—alongside multi-hundred-page technical specifications and commercial subcontracts. Built for a major infrastructure contractor (company redacted), this platform unifies complex engineering & architectural drawings with contractual documents into a single citation-anchored multi-agent RAG system."
solutioningSteps:
  - phase: "Document-Specific Parsing"
    summary: "Separated spatial 2D engineering/architectural PDFs (3-Pass Direct Vision LLM extracting metadata, content, and location) from multi-hundred-page specifications and subcontracts (LlamaParse preserving nested clauses and tables)."
  - phase: "Tailored Storage & Chunking"
    summary: "Stored drawings in a 34-column relational + JSONB + text[] schema with 3 BGE-M3 vectors (vec_content, vec_components, vec_locations); stored specs and subcontracts via TOC-aware Parent-Child hierarchical chunking (50% less embedding compute)."
  - phase: "Embedding, Reranking & Index Experiments"
    summary: "Benchmarked bge-m3 vs. mxbai-embed-large-v1 + cross-encoder rerankers, mapped 4 PostgreSQL index tiers (B-Tree, GIN, pg_trgm, HNSW), and tested 6 RAG architectures (lifting Hit@3 from 40% to 60%, 75% Hit@10)."
  - phase: "Multi-Agent Grounded Runtime"
    summary: "Orchestrated parallel Drawing, Specification, and Contract specialists under a Normal vs. Deep Thinking (2× self-eval retry) Supervisor, streaming inline PDF.js citations from private MinIO storage behind Cloudflare Zero Trust."
deepDives:
  - title: "Document-Specific Parsing & Storage: Drawings vs. Specs & Subcontracts"
    optionsConsidered: "2D engineering PDFs encode title blocks, gridlines, and callouts spatially—breaking prose chunkers—while 572-page specifications and 25 subcontracts lose table rows and governing preambles under naive 500-token sliding windows (Method A). Benchmarked a 12-cell OCR/SLM/LLM 3-pass matrix for drawings and Method A vs. LlamaParse + TOC-aware Parent-Child chunking (Method B) for specs/contracts."
    approachChosen: "Used Direct Vision Flash + Simple Prompt for drawings (91.6% deterministic accuracy vs. 85.8% human registry, $13.78 per 1,000 sheets) into structured JSONB/array columns, and LlamaParse + Parent-Child chunking (200–350-token child → 1,200–2,500-token parent, 50% less embedding compute) for specs/contracts—winning 71.1% overall (81.7% Specs, 65.8% Contracts) and lifting completeness from 3.28 to 4.17 / 5.0."
    image:
      src: "/projects/construction-drawing-scores.jpg"
      caption: "Deterministic Composite Accuracy Benchmark (35% Drawing No., 30% Title Levenshtein, 20% Revision, 15% Domain) vs. 85.8% Human Registry Baseline."
  - title: "Embedding, Reranking & Multi-Index RAG Experimentation"
    optionsConsidered: "Tested bge-m3 vs. mxbai-embed-large-v1 paired with bge-reranker-v2-m3 vs. mxbai-rerank-large-v1 across 100 synthetic engineering queries, and compared 6 RAG architectures (Naïve RAG1, Advanced Lite RAG2, Hybrid RAG3, Graph RAG4, 3-Tier RAG5, and Acronym-Expanded 3-Tier RAG6). Rejected early dynamic LLM SQL domain filtering after it added ~2,660ms latency and dropped cross-discipline recall."
    approachChosen: "Standardized on BGE-M3 + bge-reranker-v2-m3 (65% Hit@5, 0.4791 MRR, 4.50/5 dual-LLM judge) and PostgreSQL 4-index routing (B-Tree <2ms, GIN, pg_trgm <15ms, HNSW 1.10ms)—lifting Hit@3 from 40% (RAG1) to 60% (RAG5, 75% Hit@10, 280ms) with Dual-Track Option 5 vs. Option 6 Acronym Expansion & Arbitration."
    image:
      src: "/projects/construction-drawing-rag.jpg"
      caption: "Dual-Track 3-Tier Cascade + Acronym Expansion & Arbitration Judge Architecture."
  - title: "Multi-Agent Supervisor, Thread-Safe Runtime & In-Context PDF Grounding"
    optionsConsidered: "Parallel specialist dispatch initially triggered OpenMP thread contention inside local BGE-M3 encoding, while browser native PDF settings ('Download PDFs instead of opening') and rotated 2D CAD media boxes broke standard iframe previews."
    approachChosen: "Built a Normal vs. Deep Thinking (2× self-evaluation & retry) Supervisor with thread-safe BGE-M3 singleton locks (_INIT_LOCK / _INFERENCE_LOCK), private MinIO Range streaming via FastAPI, and an HTML5 PDF.js canvas viewer using 4-quadrant screen-space projection to auto-orient rotated CAD sheets and pin citations directly to #page=X."
    image:
      src: "/projects/construction-supervisor-flow.jpg"
      caption: "Supervisor Grounded Synthesis: Aggregates specialist feeds into inline PDF.js citation badges or transparent advisory responses."
futureImprovements:
  - "Extract structured drawing metadata directly from native BIM/IFC sources and partner with engineering teams to standardize title-block and schedule metadata upstream before 2D PDFs are issued to site."
  - "Integrate with the project Common Data Environment (CDE) for automated revision governance and change-diffing so superseded drawings and updated specification addenda are flagged immediately."
  - "Add visual grounding with interactive bounding-box overlays on 2D PDF drawings—paired with role-aware session memory and an adaptive construction-acronym dictionary—so citations highlight exact detail callouts and gridlines."
  - "Enable automated cross-document compliance checks that validate drawing callouts (e.g., material grades, tolerances) against governing technical specifications and subcontract scopes during design review."
---

Designed for high-stakes engineering workflows where speed only matters when backed by verifiable source provenance.
