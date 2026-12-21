# SEO plan — contrafaba.com

Written 21 December 2026. Data from Google Search Console (domain property
`sc-domain:contrafaba.com`, 28 Aug 2025 – 20 Dec 2026), Ahrefs (free tier: Domain
Rating only), a crawl of the live site, and Google results for the target terms.

Goal: enquiries from people searching for a quantity surveyor or cost consultant
in **London & the South East**, **Glasgow**, **Edinburgh** and **Scotland**.

---

## 1. Where things stand

| | |
|---|---|
| Clicks, last 90 days | **30** (prior 90 days: 21) |
| Impressions, last 90 days | 736 |
| Clicks, all 16 months | ~170, of which **148 to the homepage** |
| Pages Google knows about | 14 — every page on the site, all indexed and healthy |
| Domain Rating (Ahrefs) | **1.6 / 100**, so almost no sites link to it |
| Words on the homepage | ~590, including the nav and footer |

**What people actually search to find it:** nearly all of it is the brand name
(`contra`, `faba`, `jamie gould`, the Glasgow phone number). The only
non-brand searches with any volume:

| Query | Impressions (16 mo) | Avg position |
|---|---|---|
| quantity surveyor | 19 | 7.6* |
| quantity surveyor glasgow | 14 | 17.1 |
| contractors quantity surveyor | 9 | 8.7 |
| quantity surveyor london | 6 | 29 |
| quantity surveying firms london / companies london | 2 | 41–43 |

\* Probably people near the Glasgow office, or the old Google Business listing.
It is not a real national ranking.

The case-study pages appear for odd long-tail queries ("facade restoration
tufnell park", "luxury spa construction west london") at positions 30–60.
Google is trying to rank them, but they have one paragraph each and nothing to
rank on.

**Diagnosis.** The technical build is clean, so nothing is broken. The site gets
no traffic because:

1. **There is no page about any place.** No page targets "quantity surveyor
   Glasgow", "…Edinburgh", "…London" or "…Scotland". Locations get one paragraph
   on the About page.
2. **There is no page about any single service.** All six services share one
   page, each with a ~50-word summary. "Cost consultant", "cost plan for an
   extension" and "QS for a basement" have nowhere to land.
3. **The site is thin overall.** 14 pages, and most have a few hundred words of
   generic copy. Nothing on the site says something only Contra Faba could say.
4. **Almost no other sites link to it** (DR 1.6), so Google has little reason
   to trust it over the established firms.
5. **The local signals are unclear** (see 2c below). For "near me" and
   "[city] + service" searches, the map pack usually matters more than the site.

---

## 2. Fix the basics (≈1 day of work, all in this repo or GSC)

### 2a. Search Console housekeeping
- [ ] **Remove the two stale sitemaps** (`sitemap1.xml`, `sitemap2.xml`, submitted
      in 2020, listing 9,568 URLs, all errored). They belong to the old WordPress
      install.
- [x] **Submit `https://contrafaba.com/sitemap-index.xml`** (done 21 Dec 2026). The current sitemap
      has never been submitted. Google found the pages on its own, but submitting
      it speeds up discovery of the new pages below.
- [ ] Turn on email alerts in GSC for coverage problems.

### 2b. On-page fixes
- [x] **Homepage title and H1 say no place and no "quantity surveyor".** (done 21 Dec 2026) At the
      moment: *"Contra Faba — Cost consultants for the construction industry"*.
      Suggested: *"Quantity Surveyors & Cost Consultants | London & Glasgow |
      Contra Faba"*, with an H1 along the lines of *"Quantity surveying and cost
      consultancy for London, the South East and Scotland"*.
- [x] Rewrite the page titles and meta descriptions on About, Services, Our Work and
      Contact so each one names a service and a place (they are currently "About",
      "Services", and so on).
- [x] Case-study meta descriptions are generated with `summary.slice(0, 155)`,
      which cuts off mid-word. Add an optional `metaDescription` field to the
      projects schema, or trim at a word boundary.
- [ ] Add `Person` schema for Jamie (basic version done; add memberships and `sameAs` in `founder` in `src/lib/site.ts` once confirmed) (job title, any RICS or CIOB membership,
      LinkedIn `sameAs`), and add `sameAs` links on the Organization (LinkedIn,
      Companies House, RICS listing if there is one).
- [ ] Put `Service` schema on each new service page, and the `areaServed` of
      each location on its location page.
- [ ] Link the case studies from the relevant service and location pages, and
      link them back the other way. At the moment the internal linking is flat.

### 2c. Local presence (outside the repo, and the most important item here)
- [ ] **Google Business Profile.** Find out whether one exists for London or
      Glasgow. **27 Old Gloucester Street WC1N 3AX is a well-known virtual-office
      address.** Google's rules don't allow a verified profile at a virtual
      office, and listings there are often suspended. Options:
      - **Glasgow:** if Jamie works from a real address, verify it as a
        *service-area business* with the address hidden, serving Glasgow,
        Edinburgh, Lanarkshire, and so on. This is the most valuable single
        action for the Scottish searches.
      - **London:** if there is no staffed address, a service-area profile is
        still possible from a real address, which need not be in London. Don't
        verify the virtual office.
- [ ] **Business-name, address and phone consistency.** List the business with
      the same name, phone and city on: RICS Firms (if Jamie is RICS
      registered, this ranks on page 1 for "quantity surveyor glasgow"),
      Checkatrade, Yell, Houzz (architects and homeowners use it), Bark,
      FreeIndex, and LinkedIn company page. Some of these directories rank
      above the firms themselves for the city searches.
- [ ] **Reviews.** Ask the homeowners on the 7 case-study projects and the
      architect clients for Google reviews. Even 5–10 reviews put a profile ahead
      of most small QS firms.

### 2d. Measurement
- [ ] Add privacy-friendly analytics (Plausible, Fathom, or Netlify Analytics).
      **Update the privacy notice in the same change**: it currently says the
      site does no tracking.
- [ ] Count form submissions and phone clicks as conversions, so we can see
      enquiries as well as visits.

---

## 3. Site structure: from 14 pages to ~30

The current site is a brochure. It needs a page for each thing someone searches
for. Proposed structure (new pages in **bold**):

```
/                                     Home (retitled)
/services/                            Hub: short cards linking down
  /services/quantity-surveying/         ← "quantity surveyor [city]"
  /services/cost-estimating/            ← "construction cost estimate", "cost plan"
  /services/feasibility-estimates/
  /services/cost-planning/              (Budget Development & Cost Planning)
  /services/cost-control/
  /services/value-engineering/
  /services/contract-administration/    (needs real copy, see README)
/quantity-surveyors-london/            ← London & SE
/quantity-surveyors-glasgow/          ← Glasgow & West of Scotland
/quantity-surveyors-edinburgh/        ← Edinburgh & East of Scotland
/quantity-surveyors-scotland/         ← Scotland hub, Highlands
/residential/  or  /for-homeowners/   ← the real niche (see §4)
/for-architects/
/for-contractors/
/our-work/ + case studies             (rewritten with body copy)
/guides/                              (§5)
```

The existing `/services/` URL stays. The service-page slugs come from the
markdown files that already exist in `src/content/services/`, so in Astro this
is one `[slug].astro` page plus body copy. The structure is cheap to build. The
writing is the real work.

### The rule for location pages
Google demotes location pages that are copies of each other with the town name
swapped (it treats them as "doorway pages"). Each one needs **material that is
specific to that place**:

- **Glasgow:** Crossbasket (Lanarkshire), Scottish building warrants and how
  they affect cost timing, SBCC contracts compared with JCT, Glasgow tenement
  and sandstone villa work, and costs per m² in the Glasgow market.
- **Edinburgh:** New Town and listed-building or conservation-area cost
  premiums, City of Edinburgh planning, tenement and mews conversions. **But:**
  only publish this page if Contra Faba really takes Edinburgh work and has, or
  will soon have, a project or client there to show. Otherwise, cover Edinburgh
  on the Scotland page.
- **London:** basements and party-wall costs, the Victorian and Edwardian
  terrace renovations already in the portfolio (Battersea, Wandsworth,
  Hammersmith, Ravenscourt, Tufnell Park, Limehouse), and the London cost
  premium. London is the strongest page, because six of the seven case studies
  are there.
- **South East:** fold it into the London page as "London & the South East" unless
  there are named projects in Surrey, Kent, and so on.

Each page: 600–1,200 words, the local case studies, local phone number, an FAQ,
and a clear call to action.

---

## 4. Positioning: compete where it can be won

"Quantity surveyor London" and "…Glasgow" are contested by large practices,
directories and **job boards**. A large part of the Glasgow and Edinburgh
results are QS *job* adverts, because more people search to *be* a QS than to
*hire* one. A DR-1.6 site won't win the head terms quickly.

The portfolio shows a clear niche that the big firms don't serve well:
**high-end residential renovation, extensions and basements (£900k–£2.5m) for
homeowners and the architects who design them.** Lean into it:

- "quantity surveyor for house renovation london"
- "QS for basement extension"
- "cost consultant for homeowners"
- "independent cost plan for extension"
- "do I need a quantity surveyor for an extension"
- "quantity surveyor for architects" / "residential QS Glasgow"
- "tender analysis for a residential build", "checking a builder's quote"

These searches have smaller volumes, much less competition and far stronger
buying intent: the person searching has a project and a budget. Ranking for
these also makes the site more relevant to the city head terms over time.

> ⚠ **Keyword volumes not verified.** The Ahrefs account is on the free tier,
> which can't return search volumes. Before writing the pages, check these terms
> in Google Keyword Planner (free with a Google Ads account) or a one-month
> Ahrefs Lite subscription, and adjust the list.

---

## 5. Content strategy

### 5a. Rewrite the case studies first (highest return)
All seven have a one-paragraph summary and no body. They already appear in
results for long-tail searches. Give each one 400–700 words:
the brief, the budget challenge, what Contra Faba did (cost plan, tender,
value engineering, valuations), a **specific number** ("value engineering saved
£x / x%", "final account within x% of the tender"), and a quote from the client
or architect. Credit and link the architect, because they will often link back.

### 5b. Guides that answer what homeowners and architects ask
One guide per month is enough. Each one should be something Jamie can write
quickly from experience and that no generic site can match:

1. *How much does a house renovation cost in London in 2027?* (cost per m² by
   spec level, from real projects)
2. *Basement extension costs in London: what drives the price*
3. *Do I need a quantity surveyor for my extension or renovation?*
4. *What does a quantity surveyor cost?* (fees, and what affects them)
5. *Renovation costs in Glasgow and Edinburgh compared with London*
6. *Building warrants in Scotland: what they mean for your budget and timeline*
7. *How to compare builders' tenders (and spot a low bid that isn't)*
8. *JCT or SBCC: which contract for a residential project?*
9. *Contingency: how much to hold back, and when to release it*
10. *Listed buildings and conservation areas: the hidden cost uplift*

The guides with real cost data (1, 2, 4, 5) are also what other sites cite and
link to, which is how the DR rises.

### 5c. Links
DR 1.6 is the long-term limit on everything above. Realistic ways to earn links
in this sector:
- **Architect partners:** the 14 architect logos on `/our-work/`. Ask each to
  link to Contra Faba from their "collaborators" or project pages, and credit
  them in return.
- **Contractor partners** (Hawksmore, Maro, Highline Homes, Oaktree, Eco
  Construction Scotland…): the same approach.
- **Professional bodies:** RICS Firms, CIOB, BCIS listings.
- **Trade and home press:** Homebuilding & Renovating, Houzz articles and local
  property journalists cite cost figures. The cost guides in §5b give them
  something to cite.
- **Companies House, LinkedIn, Google Business Profile.**

---

## 6. Order of work

| When | What | Who |
|---|---|---|
| Week 1 | GSC sitemaps · retitle all pages · schema fixes · analytics + privacy notice | Dev (this repo) |
| Week 1 | Google Business Profile decision and set-up · RICS / directory listings | Jamie |
| Weeks 2–3 | Split services into 7 pages · build location page template · London + Glasgow pages | Dev + Jamie for facts |
| Weeks 2–4 | Rewrite the 7 case studies with numbers and quotes | Jamie (interview → draft) |
| Month 2 | Scotland hub (+ Edinburgh if it's real) · homeowner / architect pages · first 2 guides | |
| Months 2–6 | One guide a month · ask for a review after each project · ask partners for links | Jamie |
| Every month | Check GSC: non-brand impressions, new queries, positions for the target set | |

**What to expect.** Local SEO for a new, low-authority site takes time.
Expect long-tail and case-study queries to move within 2–3 months, and the map
pack within weeks of a verified profile with reviews. "Quantity surveyor
Glasgow/London" on page one will take 6–12 months, and only if the links and
reviews come in. Measure it by **non-brand impressions and enquiries**, not
by total clicks.

---

## Questions for Jamie
1. Is there a real (non-virtual) address in Glasgow or London that could verify
   a Google Business Profile? Does a profile already exist?
2. Is Jamie RICS, CIOB or otherwise accredited? Is Contra Faba on RICS Firms?
3. Edinburgh: an actual market with work in hand, or an aspiration?
4. South East: any named projects outside London?
5. Can we use real figures in case studies (savings, final account against
   tender)? Will clients give quotes and reviews?
6. Which architects and contractors are the 12 unidentified logos? (Each is a
   possible link.)
7. How much time can Jamie give to content each month? That sets the pace of
   §5.
