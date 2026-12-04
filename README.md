# 15_Team_Odyssey_2.0
🚀 ODYSSEY 2.0 — A creative team turning innovative ideas into visually stunning, responsive, and user-friendly web experiences through frontend design and development.

<<<<<<< HEAD
=======
<!-- Below is a full playbook you can use for the hackathon. I’ll break it into: research, product design, data/verification, scoring, staleness warnings, architecture, MVP scope, demo, and risks. Treat it as a build plan you can execute in 24–48 hours.

1. Problem reframing (what judges will care about)
Current gap: Taste ratings (4.5★) conflate “delicious” with “safe.” Customers cannot see:

Whether the kitchen was ever inspected
What the last inspection found
How recent that inspection is
Whether violations were critical (e.g., rodent activity, improper cold-holding)
Your value prop: A separate, verifiable Kitchen Safety Layer that (a) verifies safety using public health records, (b) displays it before checkout, and (c) degrades trust automatically when data goes stale.

One-line pitch: “We don’t replace taste ratings—we add a second axis: verified kitchen safety, with an automatic ‘data freshness’ warning so customers never trust a stale inspection.”

2. Research: where food safety data actually lives
Food safety is hyper-local. There is no single global API. Plan for city/county-level data first.

Primary sources (use these for MVP)
Region	Source	Format	Notes
NYC	NYC DOHMH Restaurant Inspection Results (Open Data)	Socrata API	Grades A/B/C, violations, dates. Excellent for MVP.
Los Angeles County	LA County Public Health (data.lacounty.gov)	Socrata	Letter grades + scores.
Chicago	Chicago Food Inspections (data.cityofchicago.org)	Socrata	Pass/Fail/Conditional.
Seattle/King County	King County Food Establishment Inspections	Open data	Score-based.
San Francisco	SF DPH health scores	Open data	
State-level (US)	FDA Food Code adoption varies; some states publish (e.g., Florida DBPR, Texas DSHS)	Mixed	Harder; do later.
International	UK FSA Food Hygiene Ratings, Singapore NEA, Dubai Municipality	APIs/CSV	Great if your team has local knowledge.
Aggregators / shortcuts
Yelp Fusion API: In some markets returns health_score/health_grade and is_claimed. Good supplement, not authoritative.
Google Places API: No health data. Use only for photos/location.
Inspect (commercial): Not free; skip for hackathon.
CDC / FDA outbreak data: Use as enrichment (e.g., “linked to outbreak” badge), not primary safety score.
Matching strategy (hardest part)
Health records are keyed by legal business name + address, not app listing names. Build a fuzzy entity matcher:

Normalize names (remove “LLC”, “Inc”, punctuation, lowercase).
Normalize addresses (USPS standardization or simple regex + geocode).
Match on (normalized_name, normalized_address) with Levenshtein / token-set ratio.
If no match, try phone number or geohash proximity + name similarity.
Store match_confidence (0–1). Only show safety badge if confidence ≥ threshold (e.g., 0.85); otherwise show “Unverified.”
3. What “safe kitchen” means (verification dimensions)
Don’t reduce to one number blindly. Compute from:

Last inspection date (recency)
Inspection result (Grade A/B/C, score, Pass/Fail)
Violation severity (critical vs. non-critical; e.g., rodent, temp abuse, bare-hand contact)
Violation count & trend (improving vs. worsening across last 3 inspections)
Repeat critical violations (same critical issue twice = red flag)
Inspection type (routine vs. complaint-driven vs. follow-up)
Closure history (any closure/order to vacate)
Data freshness (is the record older than X?)
Key insight for judges: Safety is temporal. A perfect score from 2 years ago is not trustworthy. Your staleness warning is the differentiator.

4. Safety Score model (separate from taste stars)
Create a 0–100 Kitchen Safety Score + a letter grade + a freshness status.

Suggested formula (tunable)
base = 100
- 25 if last grade B, -50 if C/Fail
- 15 per critical violation (cap 45)
- 5 per non-critical violation (cap 20)
- 20 if repeat critical violation
- 30 if closure in last 12 months
freshness_penalty:
  if days_since_inspection <= 180: 0
  elif <= 365: -10
  elif <= 730: -25
  else: -40 (and mark STALE)
trend_bonus: +5 if improving over last 2 inspections
score = clamp(base + adjustments, 0, 100)
Freshness statuses (this is your “out of date” feature)
Status	Condition	UI
Verified – Fresh	Inspection ≤ 6 months	Green badge, score shown
Verified – Aging	6–12 months	Amber badge, score shown + “Inspection older than 6 months”
Verified – Stale	12–24 months	Orange badge, score shown but muted + warning
Verified – Very Stale	> 24 months	Red badge, “May not reflect current conditions”
Unverified	No match / no record	Gray badge, “No inspection record found”
Inspection Pending	Known new restaurant, no first inspection yet	Blue badge
Hard rule for safety: If freshness_status is Stale or worse, do not let the safety score dominate; show warning prominently and optionally hide from “Safe kitchens” filter.

5. Customer-facing UX (before ordering)
Restaurant card (in feed/search)
Taste stars: ★★★★☆ (4.5)
Safety badge next to it: 🛡️ A · Fresh (green) or ⚠️ Unverified (gray)
One-tap tooltip: “Last inspected 42 days ago by NYC DOHMH. 0 critical violations.”
Restaurant detail page
Safety panel (above menu):
Score gauge (0–100) + letter grade
Freshness chip with days since inspection
Last inspection date & type
Violations list (critical highlighted red)
Trend mini-chart (last 3–5 inspections)
“What this means” explainer (plain language)
Source link (transparency): “View original inspection record ↗”
Warning banners:
Stale: “⚠️ Last inspection was 14 months ago. Conditions may have changed. Consider another option.”
Unverified: “No inspection record matched. We’re working to verify this kitchen.”
Critical repeat: “⚠️ Repeat critical violation (improper cold holding) on last two inspections.”
Filters & sort (powerful for demo)
Filter: “Hide unverified / stale kitchens”
Sort: “Safest first” (safety score desc, with freshness as tiebreak)
Toggle: “Show only A-grade, fresh inspections”
Checkout nudge
At cart: “This restaurant’s kitchen was last inspected 3 months ago — Grade A, 0 critical violations. ✅” (reassurance) or warning if risky.
6. Architecture (hackathon-feasible)
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  Mobile/Web │◄───►│  API (Node/  │◄───►│  PostgreSQL │
│  Frontend   │     │  FastAPI)    │     │  + Redis    │
└─────────────┘     └──────┬───────┘     └─────────────┘
                           │
                    ┌──────┴───────┐
                    │  ETL Worker  │  (cron: daily ingest)
                    └──────┬───────┘
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
        NYC Open Data   LA County    Chicago ...
        (Socrata APIs)
Services
Ingestion service: Pulls open data nightly, normalizes, upserts into inspections table.
Matching service: Links restaurants (app listings) to inspections via fuzzy match; stores match_confidence.
Scoring service: Computes safety score + freshness on read or via cached job.
API: /restaurants/:id/safety, /search?min_safety=80&hide_stale=true.
Frontend: React/Next.js or Flutter; badge components.
Data model (minimal)
restaurants(id, name, address, lat, lng, taste_rating, taste_count)
inspections(id, source, external_id, restaurant_name_raw, address_raw,
            inspection_date, grade, score, result, violations_json,
            critical_count, noncritical_count, closure_flag, inspection_type)
restaurant_inspection_links(restaurant_id, inspection_id, match_confidence, matched_at)
safety_snapshots(restaurant_id, computed_at, safety_score, grade, freshness_status, days_since)
7. MVP scope for a 24–48h hackathon (be ruthless)
Must-have (demo-able)
One city with open data (recommend NYC — best API + grades).
~200–500 real restaurants matched.
Safety badge on list + detail page.
Freshness warning logic with at least 3 statuses.
“Hide stale/unverified” filter.
Source link to original record.
Nice-to-have
Trend chart.
Multi-city.
User “report a mismatch” button (crowdsourcing correction).
Push notification when a saved restaurant’s inspection becomes stale or drops grade.
Stretch (if time)
Real-time alert: “A restaurant you ordered from last week dropped to Grade C.”
Integration with a mock delivery checkout flow.
8. Implementation steps (hour-by-hour)
Hour 0–2: Pick city (NYC). Register Socrata app token. Pull sample data. Explore schema.
Hour 2–5: Build DB + ingestion script. Normalize inspections. Store violations.
Hour 5–9: Build fuzzy matcher. Test match rate on 500 restaurants. Tune threshold.
Hour 9–12: Scoring + freshness logic. Unit test edge cases (no record, 3-year-old record).
Hour 12–18: Frontend: list badge, detail panel, filters, warnings.
Hour 18–22: Polish: loading states, empty states, “unverified” explanation, source links.
Hour 22–24: Demo data seeding, pitch deck, rehearse.

9. Tech stack suggestions
Backend: FastAPI (Python) — great for data/ML-ish logic; or Node/Express.
DB: PostgreSQL (Supabase for instant hosting) + Redis cache.
ETL: Python + pandas + sodapy (Socrata client) + APScheduler/cron.
Matching: thefuzz / rapidfuzz (Python) or fuse.js (JS).
Frontend: Next.js + Tailwind + shadcn/ui; or Flutter if mobile-first.
Maps/geo: Mapbox or Google Maps for address display.
Charts: Recharts for trend.
Hosting: Vercel (FE) + Render/Railway (BE) + Supabase (DB).
10. Demo script (what to show judges)
Show a 4.8★ restaurant with Unverified safety badge → explain the danger.
Filter “Hide unverified” → list shrinks; trust increases.
Open a verified restaurant: show Grade A, 12 days ago, 0 critical violations, trend improving.
Open a stale one: show amber/orange warning banner, “May not reflect current conditions.”
Open a bad one: Grade C, repeat critical violation, closure last year → red warning.
Show source link → credibility/transparency.
Close with: “We didn’t change taste ratings. We added a second, verifiable axis—and we made staleness a first-class citizen.”
11. Risks & mitigations
Risk	Mitigation
Low match rate	Use phone/address fallback; show “Unverified” honestly; add manual correction.
Stale open data	Display freshness; never present old data as current.
Legal/liability	Disclaimers: “Informational only, not official health advice.” Link to source. Don’t imply certification.
Scraping ToS	Use official open data APIs; avoid scraping private sites.
False confidence	Show match_confidence; hide badge below threshold.
Over-simplification	Explain components; don’t hide violations behind a single number.
12. Extra features worth adding (if you want to stand out)
“Safety vs. Taste” scatter plot on a city map: find high-taste + high-safety gems.
Order-time safety receipt: snapshot of safety status at order (audit trail).
Restaurant dashboard: let owners see their score and what to fix (B2B angle).
Crowd signals (secondary only): user reports of cleanliness, but clearly labeled as unverified vs. official inspection.
Outbreak overlay: CDC data flagging restaurants linked to active outbreaks.
Accessibility: plain-language summaries for non-expert customers (“This means the fridge wasn’t cold enough — food could spoil.”).
13. What to research tonight (concrete queries)
“NYC DOHMH restaurant inspection data Socrata API”
“Los Angeles County restaurant health grades open data”
“food inspection data matching restaurant names NLP”
“Yelp Fusion API health_score field”
“FDA Food Code critical violations list”
“restaurant health score staleness best practices”
Final advice
The judges will not care that you built a full platform. They’ll care that you identified the real gap (staleness + unverified kitchens) and built a credible, honest mechanism to address it. Your differentiator is not the score—it’s that you warn when the record is out of date and refuse to show a badge when you can’t verify. That honesty is the product.

If you want, tell me your chosen city + tech stack and I’ll give you a concrete repo structure, API contract, and starter code. Good luck at the hackathon. -->
>>>>>>> 77d995e0958331d9b606e472267cf7266ebaf9bb
