# Powerlifting Insights — Product Spec

## Vision

A performant, visually polished analytics dashboard built on [OpenPowerlifting](https://www.openpowerlifting.org) data. The core "aha" is OPL data visualized in a slick, interactive way that doesn't exist anywhere else. Think beautiful data visualization first, powerlifting second — appealing to competitive lifters and anyone with a passing interest in data.

**Audience:** Competitive lifters primarily, plus casual data and sports analytics fans.

---

## Design Principles

- Custom UI — not modelled after any existing site
- Dark and light mode (toggle implemented)
- Performant despite large datasets — charts aggregate millions of data points
- Charts respond to dark/light mode toggle instantly
- Filters are contextual per chart, not global

---

## Current State

- Single page dashboard at `/`
- One working chart: **SBD by Bodyweight** scatter (squat, bench, deadlift vs bodyweight)
- Dark/light mode toggle
- Data: OpenPowerlifting CSV, nightly import via GitHub Actions into Neon PostgreSQL

---

## Phase 2 — Full Dashboard

### Shared chart section component
Every chart section shares the same layout: title, subtitle, contextual filter bar, chart, loading/empty states. Build this once as a `ChartSection` wrapper component.

---

### Charts

#### 1. SBD by Bodyweight ✅
**Type:** Scatter
**Resolver:** `sbdByBodyweight` ✅
**Shows:** Individual squat, bench, deadlift attempts plotted against bodyweight. The clearest picture of what the human body can lift at a given size.
**Default filters:** Raw, all sexes

---

#### 2. Lift Distribution by Bodyweight
**Type:** Area chart
**Resolver:** `totalByBodyweight` ✅
**Shows:** Average and median total lifted per 2.5kg bodyweight bucket — the bell curve of strength. Shows clearly how total scales with size.
**Default filters:** Raw, Male
**Filters:** Equipment, Sex, Event

---

#### 3. Strength Progression Over Time
**Type:** Line chart
**Resolver:** `totalProgressionByYear` ✅
**Shows:** Average and max total lifted per year. Has the sport gotten stronger? By how much?
**Default filters:** Raw, SBD
**Filters:** Equipment, Sex, Event, Federation

---

#### 4. Biggest Federations
**Type:** Horizontal bar chart
**Resolver:** `liftCountByFederation` ✅
**Shows:** Total competition entries by federation — which organizations run the most meets?
**Filters:** Sex, Equipment

---

#### 5. Strength by Country
**Type:** Ranked vertical bar chart
**Resolver:** `strengthByCountry` ✅
**Shows:** Countries ranked by average Dots score (min. 20 lifters). Where in the world are the strongest lifters?
**Default filters:** Raw, SBD
**Filters:** Equipment, Sex, Event
**Interaction:** Clicking a bar drills into the Region chart below

---

#### 6. Strength by Region
**Type:** Bar chart
**Resolver:** `strengthByRegion` ✅
**Shows:** State/province breakdown within a selected country.
**Default:** Hidden until a country is selected above
**Filters:** Inherits country from chart 5; Equipment, Sex, Event

---

#### 7. Top Lifters Leaderboard
**Type:** Ranked card/table list
**Resolver:** `topLifters` ✅
**Shows:** All-time top lifters ranked by Dots. The definitive strength leaderboard.
**Default filters:** Raw, SBD
**Filters:** Equipment, Sex, Event, Weight class
**Scoring toggle:** Dots / Wilks / Total

---

#### 8. The Age Curve
**Type:** Line chart
**Resolver:** `strengthByAge` — new
**Shows:** Average Dots score by age — when do lifters peak, and how fast do they decline? One of the most universally relatable charts on the dashboard.
**Default filters:** Raw, SBD
**Filters:** Sex, Equipment
**New materialized view:** `mv_strength_by_age` — group by age bucket (whole years), avg Dots, count

---

#### 9. The Gear Effect
**Type:** Grouped bar chart
**Resolver:** `strengthByEquipment` — new
**Shows:** Average Dots score side-by-side for Raw / Wraps / Single-ply / Multi-ply, broken down by weight class. Concretely shows how much equipped lifting adds.
**Default filters:** Male, SBD
**Filters:** Sex, Event
**New materialized view:** `mv_strength_by_equipment` — group by equipment + weight class, avg Dots

---

#### 10. Tested vs Untested
**Type:** Side-by-side bar or split line chart
**Resolver:** `strengthByTestedStatus` — new
**Shows:** Average Dots score over time for tested vs untested federations. How big is the performance gap, and has it changed?
**Default filters:** Raw, SBD, Male
**Filters:** Sex, Equipment
**New materialized view:** `mv_strength_by_tested` — group by tested flag + year, avg Dots

---

#### 11. The Sport is Growing
**Type:** Bar chart (entries per year) with line overlay (unique lifters per year)
**Resolver:** `competitorGrowthByYear` — new
**Shows:** Total competition entries and unique competitors per year — the growth story of the sport.
**New materialized view:** `mv_competitor_growth` — group by year, count(entries) and count(distinct name)

---

#### 12. Lift Ratio Distribution
**Type:** Scatter
**Resolver:** uses existing `sbdByBodyweight` data — no new resolver needed
**Shows:** Squat vs deadlift plotted against each other (one point per lifter). Shows the classic pattern that most people deadlift more than they squat, and how wide the variance is.
**Default filters:** Raw, SBD
**Filters:** Sex, Weight class

---

#### 13. Career Length
**Type:** Histogram / area chart
**Resolver:** `careerLengthDistribution` — new
**Shows:** Distribution of how many years people compete. What does the typical lifter's career look like — is it a 1-year experiment or a decade-long commitment?
**New query:** Count years between first and last meet date per lifter, bucket into histogram

---

### Filter UI component
A reusable `<ChartFilters>` component — small row of toggle chips/buttons. Each chart declares which filters it uses; the component handles the rest. Filters drive GraphQL variables.

---

## Phase 3 — Lifter Search & Profile

### Global Search
- Name search input in the dashboard header
- Typing highlights the matching lifter's point on all scatter/distribution charts
- Other data stays visible — lifter's point emphasized (contrasting color, larger dot)
- Disambiguation UI if multiple lifters share a name

### Lifter Profile Page (`/lifter/:name`)

**1. Hero stats**
Best squat / bench / deadlift / total as large stat cards, with equipment and date context.

**2. Career progression**
Line chart of total lifted over time (one point per meet), colored by equipment category.

**3. Percentile ranking**
Where this lifter sits vs their weight class + equipment cohort — *"Top 12% of all Raw 93kg lifters by Dots."* Show as a highlighted position on a small distribution curve.

**4. Population comparison**
Their dot highlighted on the SBD by Bodyweight scatter — shows where they sit in the broader population.

**5. Meet history**
Full table of every competition: date, meet name, federation, squat/bench/deadlift/total, place.

**New resolvers needed:**
- `lifterHistory(name: String!)` — all lifts for a name, sorted by date
- `lifterPercentile(name: String!, weightClass: String!, equipment: Equipment!)` — rank and percentile within cohort

---

## Phase 4 — Drizzle ORM

Migrate all server resolvers from raw `pg` query strings to [Drizzle ORM](https://orm.drizzle.team).

**Why:**
- Type-safe queries — compile-time errors instead of runtime SQL bugs
- Autocomplete makes complex queries easier to write and review
- Phase 3 percentile and cohort queries are complex enough that hand-rolled SQL is error-prone

**Approach:** Migrate one resolver at a time starting with the simpler ones, then complex analytics.

---

## Implementation Approach

### Step 1 — ChartSection wrapper component
Before building any more charts, create the shared `ChartSection` component (title, subtitle, filter bar, loading/empty state). Every chart lives inside one. This avoids duplicating boilerplate across 12+ chart sections.

### Step 2 — Charts using existing resolvers (no backend work)
Quick wins — just frontend. Resolvers and materialized views already exist:
- Lift distribution by bodyweight
- Strength progression over time
- Biggest federations
- Strength by country + region (with drill-down interaction)
- Top lifters leaderboard

### Step 3 — New materialized views + resolvers
For the more interesting charts that need new backend work:
- Age curve (`mv_strength_by_age`)
- Gear effect (`mv_strength_by_equipment`)
- Tested vs untested (`mv_strength_by_tested`)
- Sport growth (`mv_competitor_growth`)
- Career length (ad-hoc query, probably no materialized view needed)

Each follows the same pattern: add SQL to `setupDatabase.ts`, write resolver, add GraphQL schema, run codegen, build chart.

### Step 4 — React Router + Lifter profile page
Add React Router, create the `/lifter/:name` route, build the two new resolvers, build the profile page sections.

### Step 5 — Global search
Wire up the name search to highlight on dashboard charts, link to the profile page.

### Step 6 — Drizzle migration
Parallel with or after Step 4. Migrate resolvers one at a time.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Database | Neon PostgreSQL (serverless) |
| Server | Node.js + Express + Apollo GraphQL, deployed on Railway |
| Nightly import | GitHub Actions (6am UTC), streams OPL CSV into DB |
| Client | React 19 + Vite + MUI v7 |
| Charts | chartai (WebGPU GPU-accelerated, canvas rendering) |
| GraphQL client | Apollo Client v4 with typed hooks via codegen |
| ORM (planned) | Drizzle |

### chartai Notes
- WebGPU only — works in Chrome/Edge by default, Safari requires a flag
- Chart must be **recreated** on dark mode toggle — `bgColor` is baked into the GPU clear color at creation time and cannot be patched via `configure()`
- Custom `tooltipPlugin` in `client/src/plugins/tooltipPlugin.ts` — fork of the built-in hover plugin with axis pills removed
