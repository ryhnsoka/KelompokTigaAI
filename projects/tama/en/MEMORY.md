# MEMORY CARD — Riset Pasar: Riwayat Harga Sembako Indonesia (2026)

> Memorized from: *Riset Pasar — Riwayat Harga Sembako Indonesia*, 20 pp., 23 Nov 2026, "Rahasia" (Indonesian, pitch-grade). Original PDF: `C:\Users\Irma Janu\AppData\Local\Cline\sembako_research\source_original.pdf`. Full text: `sembako_full_text.txt`. Deep analysis: `ANALYSIS.md`. Structured data: `facts.json`.
> When the user says "the sembako research", this card is the reference. All figures below are as reported in the PDF unless flagged.

## 1. Identity of the research
- **Purpose:** make the case for a **"Smart Sembako Tracker"** — app to track & compare staple-food (sembako) price history across warung kelontong, traditional markets, minimarkets/supermarkets and e-grocery.
- **Core claim:** **No integrated, large-scale commercial app in Indonesia compares sembako prices in real time across traditional and modern retail — despite ~58% of consumers actively seeking it. (The "0" comparator is the whole opportunity.)**
- **Scope note:** "sembako" extended beyond the classic 9 staples to include shallots/garlic, chili, wheat flour, soybeans (the most volatile).

## 2. The 10 numbers to never forget
| # | Metric | Value |
|---|---|---|
| 1 | Indonesia grocery market 2025 | **~$101–102B** (Traditional ~$77B/55–67%; Modern ~$24B/25–30%; E-grocery ~$5B/~5%), ~5% YoY |
| 2 | Volatile food inflation 2025 | **6.21%** (vs headline IHK 2.92% → "inflation paradox") |
| 3 | Active warung kelontong | **~3.9M** (down from 6.1M in 2007) |
| 4 | Value shoppers | **71%** (YouGov APAC Grocery Retail 2025) |
| 5 | Actively seek/use price comparison | **58%** |
| 6 | Internet penetration 2025 | **80.66%** (229.4M users; urban 84.5%, rural 77%; Gen Z/Millennial 89%; 7h22m online/day; 356M mobile connections) |
| 7 | Modern retail footprint | Alfamart+Indomaret **44,000–50,000+ gerai** (external check Feb 2026: 44,366) |
| 8 | Inflation 2024 | IHK 1.57% end-2024; volatile food ~0.12% end-2024; Q1-2024 volatile food peak **8–10%** (El Niño + Lebaran) |
| 9 | TAM / SAM / SOM | **282M** grocery consumers / **160–180M** internet×buyer / **25–40M** early-adopter digital |
| 10 | Feasibility winners (of 20) | Receipt Scanner+Price History **16**, Promo Aggregator 14, Crowd DB 13, Q-commerce 13, B2B SaaS warung 12, Full API 8 |

## 3. Six pain points → six features (the product DNA)
1. Information asymmetry (PIHPS/SP2KP = macro averages, not per-store, not real-time) → **AI receipt scanner**
2. Source fragmentation (WhatsApp, medsos, 4–5 retailer apps, news, promo catalogs) → **unified aggregator**
3. Geographic disparity (chili 2–5× Jakarta vs Papua; non-Java un-digitized) → **geo-localized pricing**
4. Hidden shrinkflation (same price, smaller pack) → **price-per-unit auto-calc**
5. Digital divide (low-income/elderly least served) → **simple UI**
6. Complex supply chain (5–6 intermediary layers) → **crowd-sourced community data**

## 4. Commodity price facts (2024–2025, indicative)
- **Beras:** Q1–Q2 2024 sharp spike; GKP Rp6.8–7k/kg (above HPP); 2025 stable-high with new HET. Volatility HIGH.
- **Bawang merah:** Apr 2024 ~Rp70k/kg (Java floods); 2025 cumulative +16%+. VERY HIGH.
- **Cabai:** main volatile-food driver; Rp60–80k+/kg at peaks. EXTREME.
- **Minyak goreng:** stable, Minyakita at HET; minor premium-pack tweaks. LOW.
- **Telur:** Rp26–28k/kg seasonal. MEDIUM. **Ayam:** Rp35–41k/kg, up at HBKN. MEDIUM.
- Insight: HET items (rice, oil) = trust anchor; chili/shallots = daily habit driver.

## 5. Competitor map (who exists, why they don't solve it)
- **Gov:** PIHPS/hargapangan.id (BI+Kemendag; daily, province/city, aggregates, poor UX); SP2KP (Kemendag; price+stock, disparity maps, not real-time); Panel Harga (Bapanas; producer→consumer, daily, impractical UI).
- **Retailer walled gardens:** KlikIndomaret, Alfagift, Hypermart Online, Super Indo App → own prices only.
- **E-grocery/q-commerce:** Sayurbox (farm-to-table, competitive fresh), TaniHub (B2C+B2B), Astro (15-min, premium markup), Pasarnow (Jabodetabek/Bandung/Sby).
- **B2B warung:** AYO Toko (SRC), Mitra Bukalapak, Mitra Tokopedia, SuperApp/Mitra Warga.
- **External additions (not in PDF):** marketplace search (Shopee/Tokopedia), daily "Harga Sembako Hari Ini" news roundups (detik/Kompas) = demand evidence; Kopdes Merah Putih (~80k village co-ops) — 2025–26 channel; Warung Madura chains.

## 6. Gap analysis (what's missing vs. available)
❌ multi-store per-item comparison · ❌ per-store price history · ❌ cheapest-basket store rec · ❌ price-drop alerts · ❌ warung-vs-swalayan comparison · ⚠️ promo checking (partial) · ✅ national/regional averages (gov).

## 7. Global benchmarks & lessons
| Model | Example | Status | Lesson |
|---|---|---|---|
| Whole-basket comparator | mySupermarket (UK 2006–2020) | CLOSED | Don't depend on retailer data feeds |
| Whole-basket live | Basket (US), Trolley.co.uk | active, hard to scale | Scraping costly; retailers block bots |
| Flyer aggregator | Flipp (N. America) | big success | Work WITH retailers |
| Receipt scanner/AI | Groceries Tracker, CartLens | rising | Consumer-sourced data, no API needed |
| Q-commerce comparator | Quick Compare, Comparify (India) | developing | Fits urban Indonesia |
| **Winner for RI** | **Receipt scanning + crowd-sourcing** | — | No retailer cooperation, covers warung, real transactions, high accuracy |

Resistance matrix: Flipp (low resistance/promo-only); Basket-live (high/fluctuating); CartLens receipt (low/very high accuracy = **optimal RI**); Quick Compare (medium/high, urban).

## 8. Consumer behavior (YouGov APAC Grocery Retail 2025)
- Saving playbook: cut instant food/snacks → cut protein frequency → brand downgrade → promo hunt via digital → hybrid channels.
- "**Selective saving**" anomaly: strict on staples, splurges on lifestyle/viral premium. Staples brand loyalty thin → every purchase = conversion opportunity. 71% buy only what's needed; 63% use supermarket apps; 59% use lists; 58% use comparison apps.
- ⚠️ Internal wording drift: p.2 says "58% actively seeking", p.14 says "58% use comparison apps" — treat as intent signal; validate in MVP.

## 9. Government & policy tailwinds
PIHPS + SP2KP + Panel Harga → GNPIP (BI food-inflation program). PP 29/2021 retail zoning (warung–minimarket coexistence) · warung digitalization programs · QRIS micro-merchants · SPHP & Minyakita price benchmarks · 2025–2027 inflation roadmap (transparency focus). 2026 additions: Kemkomdigi delivery price-transparency rule in drafting (Oct 2026); Kopdes rollout; rupiah weakness pressuring imported staples (wheat/soy) — Kompas Mar 2026.

## 10. SWOT (compressed)
- **S:** no direct competitor; demand-ready (58%); receipt-scan bypasses retailers; mobile-first.
- **W:** traditional data hard; high acquisition cost; extreme regional fragmentation; needs big DB.
- **O:** high food inflation → demand; gov digitalization; Gen Z 89%; e-grocery/QRIS boom.
- **T:** retailer transparency refusal; mySupermarket precedent; monetization hard (users expect free); super-apps can enter anytime.

## 11. Product & GTM (as recommended)
- **Product "Smart Sembako Tracker":** (1) AI receipt scanner any store; (2) personal price history; (3) community crowd-sourcing; (4) smart alerts on nearby price drops; (5) basket comparison (cheapest store).
- **Personas:** 🥇 urban housewives 25–45, price-sensitive, shop 2–3×/week; 🥈 students/young workers (gamification); 🥉 warung owners/UMKM (B2B).
- **Phases:** F1 0–6 mo: MVP receipt scanner, Jakarta/Surabaya/Bandung, 10k early adopters, PIHPS seed. F2 6–18 mo: community scale, PIHPS + promo catalogs, alerts + basket compare, affiliate + brand partnerships. F3 18–36 mo: tier-2/3 cities, B2B analytics, warung/e-grocery partnerships, white-label Pemda.
- **Monetization:** freemium ★★ (F1) · affiliate ★★★ (F2) · **B2B data & analytics ★★★★★ (F2–3, main)** · brand partnerships ★★★★ · gov white-label ★★★.

## 12. Risk register (report's own)
| Risk | P × I | Mitigation |
|---|---|---|
| Retailer blocks transparency | H×H | Receipt scanning (consumer-side data) |
| Cold start (empty DB) | H×H | PIHPS seed + gamified early contributors |
| Monetization difficulty | M×H | B2B pivot early; freemium+affiliate hybrid |
| Crowd accuracy | M×M | AI verification + moderation + reputation |
| Big competitor entry | M×H | First-mover + community/data moat |
| Data-privacy regulation | L×M | Compliance-by-design; anonymization |

mySupermarket lessons: ❌ no reliance on retailer feeds; ❌ no affiliate-only revenue; ✅ independent data (receipts, crowds); ✅ B2B diversification early; ✅ work with ecosystem.

## 13. Verdict (report)
Strong demand + real gap + adequate infrastructure + policy support → **timing optimal 2026–2027**.

## 14. My (Cline) verification deltas — apply these corrections when reusing
- ✅ Verified: APJII 80.66% (Kompas 6 Aug 2025); BPS Dec-2025 IHK 2.92% (official, 5 Jan 2026); 44,366 Alfamart+Indomaret gerai (CNBC 27 Feb 2026); mySupermarket 2006→1 Mar 2020 (Wikipedia; closure nuance = Sainsbury's acquisition 2019 + strategy shift, not simply "retailers pulled feeds"); no dominant integrated comparator found in Dec-2026 scan.
- ⚠️ Fix before investor use: "$101 M" → **$101B**; components sum $106B ≠ $101–102B; $77B implies ~76% share, conflicting with "55–67%" — reconcile to one source. 58%/71% YouGov stats = single-source, intent-level. TAM/SAM/SOM's 25–40M SOM is ambitious; re-cut for fundraising. Report lacks financial model, SKU/data architecture, CAC/LTV, compliance (UU PDP 27/2022).
- 📌 External opportunities not in PDF: Kopdes Merah Putih (~80k outlets) as channel/white-label; Kemkomdigi delivery-price transparency rule; Warung Madura networks; rupiah-driven imported inflation (wheat/soy) as demand driver.

## 15. Ready-to-use elevator pitch (derived)
> "Sembako prices are scattered across warung, pasar, minimarket apps and government portals that only publish averages. We build the first price-history and comparison layer for Indonesia's $100B+ grocery market: users scan receipts, the community fills the gaps, and our AI normalizes every SKU into a living price map — so households always know where their basket is cheapest, and brands/retailers finally see real shelf prices in real time. No retailer cooperation required."

## 16. ADDENDUM HIGHLIGHTS (extended research, 12 Dec 2026 — see ADDENDUM.md)

### 16.1 New competitor findings (biggest delta from the PDF)
- **Snapcart** (the missed incumbent): Indonesian **receipt-scanning consumer panel + B2B shopper data**; services TASC (surveys/crowdsourcing), OPTI (offline purchase tracking), CART (retail tracking); clients incl. Nestlé, Wardah, L'Oréal (site, Dec 2026). **Proves the receipt→data→B2B model works**; not a consumer price comparator. Potential partner/acquirer; watch for consumer-comparator pivot.
- **Play Store scan ("harga sembako", Dec 2026):** 14 apps — static price directories (Daftar Harga Sembako 4.6, Harga Sembako Provinsi 3.9), gov apps (BI 3.7, Bapanas 2.6 — poor UX), B2B grosir apps, Hargapedia (Malaysia, general comparison 3.9), PriceSnap (price-list builder 4.8). **No integrated cross-store sembako comparator exists** — gap confirmed at app-store level.
- **iPrice / Priceza:** legacy, only 2018-era coverage; no current grocery presence → low threat.
- **Astro:** won **Google Play Best of 2026** (Nov 2026) — q-commerce strong; potential data source/partner.
- **GetPlus:** Indonesia's first AI retail media network (Jan 2024) — retail-media monetization signal.
- **Kopdes Merah Putih:** **31,397 built, Rp403.58B revenue** (Kumparan, 2 Dec 2026); transactions dominated by **fertilizer & sembako** (InvestorTrust, 13 Jul 2026); target ~80k — new rural channel/partner.

### 16.2 Live market proof (Dec 2026)
- **Chili: Rp105,900/kg** nationally (Bloomberg Technoz, 12 Dec 2026), **Rp120,000/kg Mamuju** (Kompas, 8 Dec 2026) — EXTREME volatility live.
- **Rice +13.01% YoY** (1 Dec 2026); Bulog preparing **400,000 tons** for Nataru (Kompas, 10 Dec 2026).
- **Inflation:** 2.23% YoY Oct 2026 (Bloomberg Technoz) — headline contained, food hot.
- **Digital 2026 (DataReportal):** 230M internet users, 80.5%, 331M mobile connections, 180M social identities, pop 286M, 60% urban.
- **QRIS: 65.77M users, 44.86M merchants** (ANTARA, Aug 2026); transactions **+75.80%** Q3 2026.
- **Funding:** Rp7.02T YTD 2026, investors selective (youngster.id); eFishery overhang.

### 16.3 New research artifacts added
- **ADDENDUM.md** — 11-part deep dive: missed competitors (§1), live snapshot (§2), channel economics (§3), financial model & unit economics (§4), tech stack/OCR/SKU (§5), legal/UU PDP + PP 33/2026 (§6), monetization benchmarks (§7), funding (§8), expanded risk register 14 items (§9), updated strategy (§10), **research completeness certification (§11)**.
- **facts.json** now includes `addendum_2026_12` and `research_completeness`.

### 16.4 Legal status update
- **UU PDP No. 27/2022** effective since 17 Oct 2024; **PP No. 33/2026** implementing regulation in force (Hukumonline 21 Oct 2026; Kompasiana 31 Aug 2026); PDP agency formation accelerated (Bisnis Tekno 13 Sep 2026). Sanctions up to **2% annual revenue**. Build privacy-by-design: on-device OCR, PII stripping, anonymization, DPO, consent flows.

### 16.5 Completeness verdict
All desk-researchable domains (market, competitors, consumer, prices, channels, tech, legal, monetization, funding, benchmarks, risks, GTM) are **done and documented**. Only 5 unknowns remain, all requiring primary research: consumer WTP, actual CAC/LTV/retention, SKU/receipt mix, partner willingness, legal opinion. Exact competitor roadmaps are unknowable → monitor. **Everything else is known as of 12 Dec 2026.**

## 17. UX RESEARCH — SCIENTIFIC STANDARDS FOR THE SERVICE WEBSITE (see UX_RESEARCH.md)

### 17.1 The twelve evidence-backed laws (compressed)
1. **Speed = UX:** LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; 53% abandon >3s; 0.1s → +8.4% mobile retail conversions (Deloitte/Google).
2. **50ms first impressions** (Lindgaard 2006); aesthetic–usability effect (Kurosu 1995) — visual quality changes perceived usability.
3. **Clarity beats cleverness:** F-pattern scanning (NN/g); headings start with information words; design for scan, not read.
4. **Fewer choices:** Hick–Hyman law; jam study 24 → 3% vs 6 → 30% (Iyengar & Lepper 2000); progressive disclosure.
5. **Minimize interaction cost:** Fitts's law; WCAG 2.2 min target 24×24 px; use ≥48dp + thumb zones.
6. **Respect working memory:** Miller 7±2 → Cowan 4±1; persist, autofill, never make users remember.
7. **Trust in seconds:** 75% of credibility is design-driven (Stanford, Fogg 2003); show source, freshness, observation count, neutral ranking.
8. **Forms kill conversion:** 70.22% avg cart abandonment (Baymard 2026); top causes: extra costs 48%, forced account 26%, no total 22%, distrust 19%.
9. **Accessibility = reach:** 1.3B disabled (WHO); WCAG 2.2 AA / ISO 40500:2025; elderly & low-literacy are core Indonesia personas.
10. **Mobile-first = Indonesia-first:** 230M users/80.5%; Android-dominant; data-cost sensitive; WhatsApp distribution; PWA/offline; QRIS rails.
11. **Habits retain:** Fogg B=MAP; weekly digest + threshold alerts; savings counter; ethical gamification; notification overload is real.
12. **No dark patterns:** 23 types (deceptive.design); especially comparison prevention, hidden costs, preselection, fake urgency — instant trust death for a comparator.

### 17.2 The effectiveness scorecard (weights)
**Performance 20 · Clarity 20 · Trust 20 · Ease 15 · Habit 15 · Inclusion 10.** Launch target ≥75/100; world-class ≥88. Thresholds: task success ≥90%, first-click ≥60%, SEQ ≥5.5, SUS ≥75 (avg 68), LCP ≤2s goal, INP ≤200ms, CLS ≤0.1, D30 ≥8%, activation ≥25%, alerts opt-in ≥30%.

### 17.3 Design blueprint essentials
- IA: search-first home + "Harga hari ini" + promo module + bottom nav (Beranda/Cari/Pindai/Notifikasi/Akun); card-sorted categories; deep links + WhatsApp share cards.
- SKU page: range+median, sparkline + 7/30/90/365 chart, Rp/kg unit price, store list (price, distance, freshness, observations), alert CTA, report-price CTA, disclosed sponsorship.
- Scan flow: in-context permission → auto-capture → editable extraction table → reward; manual fallback; graceful failure.
- Performance budget: ≤170KB initial JS/CSS; LCP ≤2.0s; TTFB ≤0.8s; zero third-party JS by default; SSR/SSG + CDN + PWA.
- Accessibility gate: WCAG 2.2 AA, zero criticals, TalkBack/VoiceOver pass, "Mode Lansia", 16px base, 4.5:1, 48dp, chart table alternatives.
- Trust: provenance + freshness + counts on every price; methodology page; privacy center (UU PDP/PP 33/2026).
- Habit: weekly digest default, quiet hours, one-tap unsubscribe, savings counter, reputation tiers.

### 17.4 Validation plan (how "most effective" gets proven)
- Phase 0: heuristic evaluation (3 evaluators) + competitive scorecard (PIHPS, Panel Harga, KlikIndomaret, Alfagift, Hargapedia, Keepa, Flipp).
- Phase 1: 3×RITE rounds, 5 users each (housewives/students/warung owners); task success ≥80%→≥90%; card sort + tree test (n≥50) + first-click (n≥30, ≥60%).
- Phase 2: unmoderated n≥100/flow; SUS ≥75; HEART + funnels + cohorts; Lighthouse CI gates + RUM p75.
- Phase 3: 10 pre-registered A/B tests (search vs scan first; Rp/kg prominence; freshness badge; top-3 card; digest vs daily; sponsorship disclosure; savings counter; guest-first; sparkline; WA share card). α=0.05, power 80%, SRM checks, guardrails.

### 17.5 UX completeness verdict
16/20 UX domains fully documented; 3 require primary testing (our task success/SUS/retention; conversion effects; notification cadence); 1 monitored (WCAG 3). **No desk-researchable UX question remains open as of 12 Dec 2026.**



