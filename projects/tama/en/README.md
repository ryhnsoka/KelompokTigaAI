# AI VC Candidate — Riwayat Harga Sembako

Market research & product research workspace for **"Smart Sembako Tracker"** — a service to track and compare Indonesian staple-food (sembako) price history across warung kelontong, traditional markets, minimarkets, supermarkets and e-grocery.

> ⚠️ **Confidentiality note:** the source document (`source_original.pdf`) is classified **"Rahasia" (Confidential)**. This repository is currently **public** — switch it to private if the material must remain confidential.

---

## 📁 Repository contents

| File | Size | Description |
|---|---|---|
| **`ANALYSIS.md`** | 25.8 KB | Deep analysis of the original 20-page market research report (2026) — fact-check table with verification status, section-by-section critique, external verification (APJII, BPS, CNBC, DataReportal), strategic interpretation, build-vs-partner guidance. |
| **`ADDENDUM.md`** | 24.3 KB | Extended gap-fill research — missed competitors (Snapcart, app-store landscape, iPrice/Priceza, Astro, Kopdes), live Dec-2026 market snapshot, channel economics, financial model & unit economics, tech feasibility (OCR/SKU stack), legal (UU PDP + PP 33/2026), monetization benchmarks, funding landscape, expanded risk register, and **research completeness certification**. |
| **`UX_RESEARCH.md`** | 42.1 KB | Scientific methodology & evidence base for service-website UX — research paradigms, evidence hierarchy, measurement instruments (SUS/SEQ/HEART), experimental design standards, the twelve evidence-backed laws of effective sites, domain evidence (price comparison/grocery/receipt apps), weighted UX-effectiveness model, design blueprint, performance/accessibility budgets, and a full validation & experimentation plan. |
| **`MEMORY.md`** | 18.3 KB | Condensed "memory card" — all key numbers, competitor map, benchmarks, GTM, risks, plus addendum and UX highlights (17 sections). The reference for future sessions. |
| **`facts.json`** | 16.1 KB | Machine-readable structured facts (validated JSON, 22 top-level keys): market, inflation, digital, consumer, competitors, gap analysis, TAM/SAM/SOM, GTM, monetization, risks, verification deltas, addendum data, UX research standards. |
| **`sembako_full_text.txt`** | 20.7 KB | Complete extracted text of the original 20-page PDF (all sections, Indonesian). |
| **`source_original.pdf`** | 2.16 MB | The intact original research report (dated 23 Nov 2026). |
| `LICENSE` | 1.2 KB | MIT License. |
| `CONNECTION_TEST.md` | 128 B | End-to-end git access verification (kept for history). |

---

## 🔑 Key findings at a glance

- **Market:** Indonesia grocery ≈ **$101–102B** (traditional trade ~$77B; modern ~$24B; e-grocery ~$5B; ~5% YoY).
- **Core gap:** no integrated consumer app compares **sembako price history across warung, pasar and modern retail** — confirmed at app-store level (Dec 2026 scan of 14 apps) and news level.
- **Demand signals:** volatile-food inflation **6.21%** (2025) vs headline **2.92%**; chili **Rp105,900–120,000/kg** (Dec 2026); rice **+13.01% YoY**; 58% actively seek price comparison (YouGov, single-source).
- **Incumbent to watch:** **Snapcart** (receipt-scanning B2B data; clients Nestlé, Wardah, L'Oréal) — potential partner/competitor, not a consumer comparator.
- **Recommended product:** "Smart Sembako Tracker" — AI receipt scanner + price history + community crowd-sourcing + smart alerts + basket comparison.
- **UX standard:** weighted effectiveness model **Performance 20 · Clarity 20 · Trust 20 · Ease 15 · Habit 15 · Inclusion 10**; launch target ≥75/100; LCP ≤2.5 s, SUS ≥75, WCAG 2.2 AA.

## 🧭 How to use

1. **Quick recall:** read `MEMORY.md` (all numbers + strategy in 17 sections).
2. **Deep dive:** `ANALYSIS.md` → `ADDENDUM.md` → `UX_RESEARCH.md`.
3. **Programmatic use:** parse `facts.json` (validated schema).
4. **Original source:** `source_original.pdf` / `sembako_full_text.txt`.

## 📌 Status

- Desk research: **complete** across market, competitors, consumer, tech, legal, financial, UX (as of 12 Dec 2026).
- Remaining unknowns require **primary research** (pilot): consumer WTP, actual CAC/LTV/retention, SKU/receipt mix, partner willingness, legal opinion.
- Next step: MVP spec & design system based on `UX_RESEARCH.md` §6–7.

