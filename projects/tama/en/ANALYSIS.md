# Deep Analysis — "Riset Pasar: Riwayat Harga Sembako Indonesia" (Market Research Report, 2026)

**Analyst note (Cline) — analysis date: 12 December 2026**
**Source document:** `source_original.pdf` (20 pages, Bahasa Indonesia, dated 23 November 2026, classified "Rahasia")
**Full extracted text:** `sembako_full_text.txt`

> ⚠️ **File-integrity note:** The copy attached to the chat session was corrupted (every non-UTF-8 byte was replaced with the UTF-8 replacement character `�` by a text pipeline, which destroyed all 2,497 compressed PDF streams — irrecoverable). This analysis was performed on the **intact original** found at `C:\Users\Irma Janu\Downloads\Riset-Pasar-Harga-Sembako-Tama.pdf` (copied here as `source_original.pdf`). Metadata confirms it was saved from a web page via Headless Chrome on 2026-11-23 09:39:57 UTC.

---

## 1. What this document is

A 20-page, pitch-grade market research report (12 numbered sections) making the case for a **"Smart Sembako Tracker"**: an Indonesian mobile app that lets consumers **track and compare staple-food (sembako) price history across warung kelontong, traditional markets, minimarkets, supermarkets and e-grocery**.

**One-line thesis (page 2):**
> "Belum ada satu pun aplikasi komersial berskala besar di Indonesia yang membandingkan harga sembako secara real-time lintas warung kelontong, pasar tradisional, dan swalayan modern dalam satu platform terpadu — meskipun 58% konsumen sudah aktif mencarinya."

Structure: problem definition → market sizing → pain points → inflation data → commodity price history → competitor analysis → global benchmarks → consumer behavior → government initiatives → gap/TAM-SAM-SOM/SWOT/feasibility scoring → strategy/GTM/monetization → risks & conclusion.

---

## 2. Key numbers presented in the report (with fact-check status)

| Claim | Report value | External verification (Dec 2026) | Status |
|---|---|---|---|
| Indonesia grocery market size | ~$101–102B total; Traditional ~$77B (55–67%), Modern ~$24B (25–30%), E-grocery ~$5B (~5%), ~5% YoY | Grossly plausible (Euromonitor-type sizing); components sum to ~$106B ≠ stated $101–102B; $77B implies ~76% share, not 55–67% → **internal inconsistency** | ⚠️ Partially consistent |
| Volatile-food inflation 2025 | 6.21% (year-end) | BPS Dec 2025 headline IHK YoY **2.92% confirmed** (official BPS release, 5 Jan 2026); the 6.21% volatile-food figure is plausible/consistent with 2025 food-price pressure but not directly re-verified here | ⚠️ Plausible, single-source |
| IHK inflation 2024 Q1 peak | Volatile food 8–10% (El Niño + Lebaran) | Consistent with known 2024 El Niño rice/chili spike | ✅ Plausible |
| IHK end-2024 | 1.57% | Consistent with BPS reporting | ✅ Plausible |
| Internet users | 229.4M, penetration 80.66% (urban 84.5%, rural 77%, Gen Z/Millennial 89%) | **APJII 2025: 80.66% penetration confirmed** (Kompas, 6 Aug 2025; ~55M still offline per Suara) | ✅ Verified |
| Mobile connections | 356M active | **DataReportal Digital 2025: 356M mobile connections (125% of population) confirmed** (note: DataReportal puts internet users at 212M/74.6% — different methodology from APJII) | ✅ Verified |
| Warung kelontong | ~3.9M active (down from 6.1M in 2007) | Widely-cited industry figure; direction confirmed by 2026 press ("Napas Warung Kelontong…", Liputan6 Nov 2026), exact number not re-sourced | ⚠️ Estimated |
| UMKM retail units | ~14.44M usaha | Consistent with Kemenkop UMKM statistics; not re-verified | ⚠️ Estimated |
| Traditional markets | in 514 kabupaten/kota | 514 kab/kota is the correct administrative count | ✅ Verified (structural fact) |
| Alfamart + Indomaret | 44,000–50,000+ gerai combined | **CNBC Indonesia (27 Feb 2026): 44,366 gerai confirmed** | ✅ Verified |
| "58% use comparison apps" / "71% value shopper" | YouGov APAC Grocery Retail 2025 | Not independently re-verified; single-source; wording drifts between "58% actively seeking" (p.2) and "58% use comparison apps" (p.14) — treat as **intent signal, not usage reality** | ⚠️ Unverified / ambiguous |
| No integrated sembako price comparator exists | "0 apps" | Dec 2026 news scan found **no dominant integrated comparator**; only fragments (PIHPS/SP2KP/Panel Harga, retailer apps, promo catalogs, news price reports). Thesis holds today but must be re-checked at app-store level before launch | ✅ Directionally verified |
| mySupermarket UK: 2006–2020, closed | Closed because retailers pulled data feeds | **Wikipedia confirms 2006 launch, 1 Mar 2020 closure**, pricing pulled live from retailers' websites. Official closure reason was "strategic shift"; it followed its 2019 acquisition by Sainsbury's. Retailer-resistance narrative is directionally right but simplified | ✅/⚠️ Verified with nuance |
| Cabai peak Rp60–80k/kg; bawang merah ~Rp70k/kg (Apr 2024, floods); telur Rp26–28k/kg; ayam Rp35–41k/kg; beras GKP Rp6.8–7k/kg | Price levels | All within known 2024–2025 market ranges; indicative only (report itself labels prices "indikatif") | ✅ Plausible |
| Flipp model success | North-American digital-flyer aggregator | General knowledge consistent (Toronto-based digital circular platform working *with* retailers); scale figures not re-verified in-session | ⚠️ Directionally correct |

**Verdict on data quality:** The report is *directionally accurate and well-sourced in aggregate*, but contains (a) unit-label sloppiness ("$101 M" vs "$101 miliar" — should be billions), (b) a components-vs-total arithmetic inconsistency (~$106B vs $101–102B; $77B vs 55–67% share), (c) one single-source behavioral stat (YouGov 58%/71%) carrying most of the demand argument, and (d) a semantic drift between "actively seeking" and "using" comparison apps. None of these overturn the core thesis, but they matter for investor-facing reuse.

---

## 3. Section-by-section analysis (what the report actually argues)

### 01 — Problem definition (p.4)
Consumers want to shop cheaply → need multi-store price data → no integrated tool → manual checking store-by-store/multi-app → sub-optimal decisions and overspending. Scope of "sembako" is modernized beyond the classic 9 staples to include shallots, garlic, chili, flour and soybeans — the most volatile items. **Assessment:** the causal chain is clean and is the strongest part of the document. It also implicitly defines the product: an aggregation + history + recommendation layer, not another store.

### 02 — Market size & landscape (p.4–5)
- Traditional trade (warung, wet markets, independents): ~$77B, 55–67%, slowly declining.
- Modern trade (minimarket/supermarket/hypermarket): ~$24B, 25–30%, growing aggressively (proximity format wins; hypermarket shrinking).
- E-grocery/quick-commerce: ~$5B, ~5%, double-digit growth.
- Total ~$101–102B, ~5% YoY. ~3.9M warung (from 6.1M in 2007); 514 kab/kota with traditional markets; ~14.44M UMKM retail units; Alfamart+Indomaret 44–50k outlets.
**Assessment:** the *qualitative* picture (traditional dominant, modern growing, q-commerce small-but-fast) is standard industry consensus. The *quantitative* inconsistency (see §2) should be reconciled before investor use — likely conflating retail-sales value vs grocery-market value across sources.

### 03 — Six consumer pain points (p.6) — the report's core insight engine
1. **Information asymmetry** — real traditional-market prices diverge from official averages; PIHPS/SP2KP publish macro/aggregate, not per-store, non-real-time data.
2. **Source fragmentation** — WhatsApp groups, market social media, each retailer app, local news, promo catalogs.
3. **Geographic disparity** — archipelago pricing: chili 2–5× Jakarta vs Papua; non-Java markets un-digitized.
4. **Hidden shrinkflation** — same nominal price, smaller pack; consumers can't compute price-per-kg.
5. **Digital divide** — the most vulnerable (low-income, elderly) are least able to use digital tools.
6. **Complex supply chain** — farmer → middlemen (5–6 layers) → distributor → agent → retailer → consumer; each layer adds margin.
Each pain point maps to a product feature: AI receipt scanning, unified aggregator, geo-localized pricing, price-per-unit auto-calc, simple UI, crowd-sourcing. **Assessment:** coherent pain↔feature mapping; effectively the product requirements document.

### 04 — Inflation & volatility (p.8)
IHK vs volatile food: 2024 Q1 volatile-food peak 8–10% (El Niño + Lebaran); end-2024 IHK 1.57%, volatile food ~0.12%; end-2025 IHK 2.92% vs volatile food **6.21%** → "inflation paradox": headline looks contained while the food basket (what lower-income households actually buy) is under heavy pressure. Drivers: extreme weather, religious holidays (+20–40% demand), global commodities (CPO, soy, wheat), distribution disruptions (5–6 intermediary layers, inter-island logistics).
**Assessment:** this is the *demand driver* of the whole thesis — externally validated in direction (BPS Dec 2025: 2.92% headline confirmed; food pressure persisted; rupiah weakness in 2026 adds imported-inflation risk for wheat/soy — see §5).

### 05 — Commodity price history 2024–2025 (p.9)
| Komoditas | 2024 | 2025 | Volatility |
|---|---|---|---|
| Beras medium/premium | Sharp Q1–Q2 spike; GKP Rp6,800–7,000/kg (above HPP) | Stable-high, higher level; new HET | HIGH |
| Bawang merah | April spike ~Rp70k/kg (Java floods) | Cumulative +16%+ | VERY HIGH |
| Cabai merah/rawit | Main volatile-food inflation driver; Rp60–80k+/kg at peaks | (continued volatility) | EXTREME |
| Minyak goreng | Stable; Minyakita at HET | Minor premium-pack adjustments | LOW |
| Telur ayam ras | Rp26–28k/kg; seasonal | (seasonal) | MEDIUM |
| Daging ayam ras | Rp35–41k/kg; rises at HBKN | (seasonal) | MEDIUM |
**Insight given:** HET-regulated commodities (rice, cooking oil) provide a stable *anchor* for trust; extreme-volatility items (chili, shallots) create the *daily habit* need.

### 06 — Competitor landscape (p.10–11)
- **Government:** PIHPS/hargapangan.id (BI+Kemendag) — daily strategic prices, province/city comparison; limits: averages, limited monitored markets, poor UX. SP2KP (Kemendag) — price+stock monitoring, disparity maps; not real-time, macro, monthly bulletins. Panel Harga (Bapanas) — producer-to-consumer prices, daily fluctuation; impractical daily.
- **Retailer apps (walled gardens):** KlikIndomaret, Alfagift, Hypermart Online, Super Indo App — each shows only its own prices → 4–5 apps to compare one item.
- **E-grocery/q-commerce:** Sayurbox (farm-to-table, competitive fresh), TaniHub (farmer-to-consumer B2C+B2B), Astro (15-min q-commerce, premium markup), Pasarnow (B2C + supply chain, Jabodetabek/Bandung/Surabaya).
- **B2B warung platforms:** AYO Toko (SRC), Mitra Bukalapak, Mitra Tokopedia, SuperApp/Mitra Warga.
**Assessment:** accurate for the report's date; misses only (a) marketplace search behavior (Shopee/Tokopedia as de-facto price checks), (b) news-media daily price roundups (detik/Kompas publish "Harga Sembako Hari Ini" — itself evidence of unmet demand), (c) the 2025–26 **Kopdes Merah Putih** village-cooperative rollout (~80k outlets planned) — potential channel/white-label client (see §5).

### 07 — Gap analysis & global benchmarks (p.12–13)
Gap table (need vs availability): per-item multi-store comparison ❌; per-item per-store history ❌; cheapest-basket store recommendation ❌; price-drop alerts ❌; warung-vs-supermarket comparison ❌; promo checking ⚠️ partial; national/regional averages ✅.
Benchmarks: mySupermarket (UK 2006–2020) — CLOSED; lesson: don't depend on retailer data goodwill. Basket/Trolley.co.uk — active but hard to scale (scraping costs, bot blocking). **Flipp** — big success; work *with* retailers (flyer/catalog data). **Receipt-scanner AI** (Groceries Tracker, CartLens) — rising; consumer-sourced data, no retailer API needed. Q-commerce comparators (Quick Compare, Comparify, India) — developing; fits urban Indonesia.
Resistance matrix: Flipp (low resistance / promo-only accuracy / adaptable for RI), Basket-live (high resistance / fluctuating), CartLens receipt (low resistance / very high accuracy / **optimal for RI**), Quick Compare (medium / high accuracy / urban).
Conclusion: **receipt scanning + crowd-sourcing** is the most realistic model for Indonesia.

### 08 — Consumer behavior (p.14)
YouGov APAC Grocery Retail 2025: 71% "value shopper" behavior (only buy what's needed); 63% use supermarket apps; 59% make shopping lists; 58% use price-comparison apps. Savings playbook: cut instant food/snacks → cut protein frequency → brand downgrade → promo hunting via digital channels → hybrid channel shopping. "Selective saving" anomaly: strict on daily staples but splurging on lifestyle/viral premium products. Brand loyalty for staples is thin → every purchase is a switching opportunity → high engagement potential for a comparator.

### 09 — Government initiatives (p.14–15)
BI PIHPS + Kemendag SP2KP + Bapanas Panel Harga → GNPIP (national food-inflation control movement). Policy tailwinds: PP 29/2021 retail zoning (warung–minimarket coexistence), warung digitalization programs, QRIS for micro-merchants, SPHP & Minyakita official price benchmarks, 2025–2027 inflation roadmap with a transparency focus. **Assessment:** correct; add 2026 context in §5 (Kemkomdigi delivery-price transparency rule; Kopdes rollout).

### 10 — TAM/SAM/SOM, SWOT, feasibility (p.16)
TAM 282M grocery consumers; SAM 160–180M internet users × grocery buyers; SOM 25–40M early-adopter digital consumers.
SWOT: S — no direct competitor, demand-ready (58%), receipt-scanner avoids retailer resistance, mobile-first culture. W — traditional data hard to obtain, acquisition cost high, extreme regional fragmentation, needs a large database. O — volatile-food inflation raises demand, government accelerates warung digitalization, Gen Z/Millennial 89% digital, e-grocery/QRIS expansion. T — retailer refusal of transparency, mySupermarket precedent, monetization difficulty (consumers expect free), super-apps (Gojek/Grab/Shopee) could enter anytime.
Feasibility scoring (out of 20): Receipt Scanner + Price History **16/20**; Promo Aggregator (Flipp) 14/20; Crowd-sourced Price DB 13/20; Q-Commerce Comparator 13/20; B2B SaaS warung 12/20; Full API comparator 8/20.

### 11 — Strategy, product, GTM, monetization (p.17–18)
Product "Smart Sembako Tracker" — 5 core features: (1) AI receipt scanner (any store), (2) personal price history, (3) community crowd-sourcing, (4) smart price-drop alerts nearby, (5) basket comparison (cheapest store for your basket).
Targets: 🥇 urban housewives 25–45, price-sensitive, shopping 2–3×/week; 🥈 students/young workers (gamification); 🥉 warung owners/UMKM (B2B tertiary).
GTM 3 phases: **F1 Foundation (0–6 mo):** MVP receipt-scanner in Jakarta/Surabaya/Bandung, 10k early adopters, PIHPS seed data. **F2 Growth (6–18 mo):** community crowd-sourcing, PIHPS + promo-catalog integration, alerts + basket comparison, affiliate & brand-partnership monetization. **F3 Scale (18–36 mo):** tier-2/3 expansion, B2B data analytics for brands/retailers, partnerships with warung-digital & e-grocery, white-label for local governments.
Monetization: freemium (F1, ★★), affiliate (F2, ★★★), **B2B data & analytics (F2–3, ★★★★★ — main revenue)**, brand partnerships (★★★★), government white-label (★★★).

### 12 — Risks & conclusion (p.19–20)
Six risks × mitigation: retailer blocking (HIGH/HIGH → receipt-scanning); cold start (HIGH/HIGH → PIHPS seed + gamified early contributors); monetization (MED/HIGH → B2B pivot early, freemium+affiliate hybrid); crowd accuracy (MED/MED → AI verification + moderation + reputation); big competitor entry (MED/HIGH → first-mover + community/data moat); data-privacy regulation (LOW/MED → compliance-by-design, anonymization).
mySupermarket lessons: don't depend on retailer feeds; don't rely on grocery affiliate alone; build independent data; diversify to B2B early; work with the ecosystem, not against retailers.
Verdict: strong demand + real gap + adequate infrastructure + policy support → **enter 2026–2027**.

---

## 4. Outside the PDF — external context & live verification (as of 12 Dec 2026)

### 4.1 What I verified externally
1. **Internet penetration** — APJII 2025 survey (published Aug 2025): **80.66% penetration**, majority on Java (Kompas.com, 6 Aug 2025); ~55M Indonesians still offline (Suara.com). The report's 229.4M users / 80.66% is consistent with APJII methodology. (DataReportal's Jan-2025 Kepios/ITU-based estimate differs: 212M users / 74.6%, 356M mobile connections — the report's 356M mobile figure matches DataReportal exactly.)
2. **Headline inflation** — BPS official release (5 Jan 2026): **December 2025 YoY inflation = 2.92%** — exactly as the report states. This validates the report's inflation table baseline and the "inflation paradox" framing (headline contained, food pressure higher).
3. **Modern-trade footprint** — CNBC Indonesia (27 Feb 2026): **Alfamart + Indomaret combined = 44,366 gerai** — confirms the report's "44,000–50,000+" range (lower bound).
4. **mySupermarket** — Wikipedia: launched Oct 2006, closed 1 Mar 2020, prices pulled directly from retailer websites. Nuance: closure announcement cited "shift our activity toward other business areas"; the company had been acquired by Sainsbury's in 2019. The report's "retailers pulled their data feeds" explanation is a simplification — the safer lesson stands: *an independent comparator's access to retailer data is structurally fragile*.
5. **Competitive vacuum thesis** — a Dec 2026 scan of Indonesian news for sembako/grocery price-comparison apps surfaced **no dominant integrated comparator**; the space is served by PIHPS/SP2KP/Panel Harga (government aggregates), retailer walled-garden apps, promo-catalog content, e-grocery sellers, and daily "Harga Sembako Hari Ini" news roundups. The core claim "0 integrated apps" is directionally true, but should be re-validated at Google Play/App Store level (feature-level, not just news) before launch.

### 4.2 New developments after/around the report (Dec 2026) the report does not cover
- **Kemkomdigi is preparing price-transparency rules for goods/food delivery services** (news, 10 Oct 2026) — a regulatory tailwind for price transparency; also a potential compliance requirement for q-commerce comparators.
- **Rupiah weakness in 2026** is pressuring imported staples (wheat/flour, soybeans/tempe, some rice grades) — Kompas (27 Mar 2026) "Harga Sembako Berpotensi Naik Imbas Melemahnya Rupiah". This strengthens the tracker's value proposition but also means price data will be noisier.
- **Kopdes/Kelurahan Merah Putih** — the government's village-cooperative program (target ~80,000 outlets; detikFinance coverage 2026) is a new rural retail channel: potential data partner, distribution channel, or white-label customer — and a competitor for warung mindshare.
- **"Warung Madura" chains** (24-hour, often family-run warung networks; SWA, Jan 2025) — an emerging organized-traditional format; a promising crowd-sourcing/partnership segment.
- **2026 policy mood** — government focus remains on inflation control and digitalization (GNPIP, QRIS expansion), consistent with the report's timing thesis. Entry window 2026–2027 remains open, with the caveat that super-apps could move first.

### 4.3 Independent read on market sizing
- Traditional trade remaining ~60–76% of grocery value is consistent with FMCG industry consensus (warung still the dominant channel, slowly losing share to minimarkets and q-commerce).
- The report's segment values ($77B + $24B + $5B = $106B vs stated $101–102B) should be normalized to one source (e.g., Euromonitor retail value) before external use. If $101–102B total is kept, traditional ~$77B implies ~76% share (not 55–67%); alternatively traditional at 55–67% implies ~$55.6–67.7B. Either way, **the qualitative hierarchy is unchanged**.
- TAM/SAM/SOM (282M / 160–180M / 25–40M) is a reasonable funnel framing; SOM of 25–40M "early adopters" is ambitious for a 3-year horizon (10–17% of SAM) and should be re-cut to realistic acquisition capacity (e.g., 1–3M MAU by year 3 in 6–10 cities) for a fundraising model.

---

## 5. Strategic interpretation — what this means if we build the service

### 5.1 Why the thesis is strong
- **Real, structural gap:** price data for the same SKU genuinely lives in dozens of disconnected places, and 60%+ of grocery volume (traditional trade) is the least digitized — receipts + community are the only realistic capture path.
- **Demand asymmetry:** food inflation (volatile food > headline CPI) makes price discovery a recurring, high-frequency, high-emotion need; staples have near-zero brand loyalty → comparison directly changes purchase behavior.
- **Moat potential:** a normalized, geo-tagged, per-store price-history corpus compounded over 12–24 months (SKU catalog + store identity + receipt OCR training data) is hard to replicate quickly; it also powers a B2B analytics product with genuinely scarce data.
- **Timing:** 2026–2027 has policy tailwinds (transparency agenda, QRIS penetration, warung digitalization, Kopdes rollout) and no entrenched incumbent.

### 5.2 Where the report is optimistic or thin (be honest in planning)
1. **The 58% demand stat** carries the argument but is single-source (YouGov) and semantically unstable ("actively seeking" vs "using apps"). MVP must validate actual scanning frequency, not survey intent.
2. **Cold start + data quality** are understated: receipts vary wildly by store; SKU normalization (e.g., "Beras Pandan Wangi 5kg" across 20 brands/pack sizes) is the single hardest engineering problem. Budget ML/NLP effort explicitly and design manual fallback from day one.
3. **Monetization**: consumer willingness-to-pay for price comparison is near zero; affiliate margins on staples are thin (sub-2–5%). The report's own B2B-analytics-first recommendation should be pulled forward into Phase 1 (sell pilot dashboards to 2–3 FMCG brands while collecting data).
4. **Competitive endgame**: super-apps (Grab/Gojek/Shopee) or B2B warung platforms (Mitra Bukalapak/Tokopedia) can bolt on price feeds. The defense is community + data depth in specific cities, not feature breadth.
5. **Legal/compliance** (not in the report): UU PDP No. 27/2022 (receipt data contains personal/transaction data), retailer ToS on scraping (avoid scraping; prefer OCR/consented contribution), and app-store policies. Design privacy-by-default (on-device OCR where possible, anonymized aggregation).
6. **Financial model absent** — no CAC/LTV, no funding ask, no unit economics, no org design. These are the first gaps to fill when operationalizing this research.
7. **Currency/scale labels** ("$101 M" vs "$101 miliar") must be corrected in any investor reuse; a spreadsheet model reconciling market sizing sources is needed.

### 5.3 Recommended application roadmap (derived from the report + external checks)
- **Phase 0 (now–3 mo):** validate demand with a concierge MVP (WhatsApp bot + manual price index for 2–3 Jakarta kecamatan); recruit 500 pilot users; build the SKU taxonomy v1; secure PIHPS usage terms; choose legal entity; draft UU PDP compliance.
- **Phase 1 (0–6 mo):** ship receipt-scanner MVP (Jakarta first, then Bandung/Surabaya), seed with PIHPS + manual market surveys, gamified contributor loops; publish a monthly "Sembako Price Index" for PR and B2B lead-gen.
- **Phase 2 (6–18 mo):** community crowd-sourcing scaled; promo-catalog ingestion (Flipp-style partnerships with retailers — complement, not conflict); alerts + basket comparison; first paid B2B dashboards (brands: distribution/price monitoring; retailers: competitive intelligence; Pemda: market monitoring).
- **Phase 3 (18–36 mo):** tier-2/3 expansion; white-label for Pemda/Kopdes; API/data licensing; explore B2B SaaS for warung procurement analytics.
- **North-star metrics:** receipts scanned/week; active SKU-store-cells covered per city; % SKUs with ≥3 price observations/week; D30 retention; B2B ACV & data-freshness SLAs.

### 5.4 What to build vs. what to partner
- **Build:** receipt OCR (Indonesian receipt formats), SKU normalization engine, geo store-identity graph, price-history time series, alerting, consumer app UX.
- **Partner/buy:** promo-catalog feeds (retailers), PIHPS/Panel Harga baseline (government), QRIS/merchant networks for store identity, community distribution (WhatsApp/Facebook groups, campus ambassadors, arisan/PKK networks).
- **Avoid:** scraping retailer apps/sites at scale (ToS + bot-blocking risk, mySupermarket lesson), and retailer-guaranteed price feeds as a dependency.

---

## 6. Bottom line

This is a **solid, directionally accurate, pitch-ready research report** whose core conclusion survives external scrutiny: *Indonesia lacks an integrated sembako price-history/comparison platform, demand pressure is real, and the receipt-scanning + crowd-sourcing model is the most defensible entry path.* Its weaknesses are quantitative hygiene (unit labels, component sums, single-source demand stat) and missing operational depth (financial model, SKU/data architecture, compliance). Fix those, keep the strategy, and the 2026–2027 window is credible.




