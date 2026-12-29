# Same Day Home Services USA — Website

Static HTML/CSS/JS site (GitHub Pages, no build step, no backend, no trackers) for Joe's nationwide home-services referral marketplace. This build **replaces** the ChatGPT draft at `homeservice-titans.ruddybarge12.chatgpt.site` as the finished version, and is maintained in ONE repository so ChatGPT and Muse work on the same site.

- **Repository:** https://github.com/sibsoner77/samedayhomeservicesusa (owner: `sibsoner77`)
- **Domain:** `samedayhomeservicesusa.com` (IONOS, registered Dec 26, 2026, in Joe's sibsoner IONOS account)
- **Business phone:** 347-321-4392
- **Full build spec:** `~/workspace/goals/homeservice-titans-marketplace-launch/files/sameday-home-services-usa-build-spec.md`

## Status — what's live vs. prototype

**Pushed and deployed (static front-end):** the repo exists under `sibsoner77`; all files below are pushed; GitHub Pages is ON (main branch, root) with the custom domain recognized and the `CNAME` file in place. Pages reports "DNS Check in Progress" until the IONOS DNS records are set (see Remaining tasks #1) — so the site serves on its GitHub Pages address, and the custom domain goes fully live once DNS is pointed.

**NOT built — prototype/front-end only:** there is **no marketplace backend**. Specifically NOT built: contractor accounts or dashboards, lead notifications, automatic lead distribution, duplicate-purchase prevention, payment processing, AI intake/estimates/matching/fraud detection, and customer accounts. The request and provider forms are a transparent front-end handoff: they compose a prefilled text message (or email) on the visitor's own device to 347-321-4392. Nothing is submitted to a server, because there is no server yet. No private information or credentials are stored in this public repository.

## Page inventory — 22 HTML pages

| File | What it is |
|---|---|
| `index.html` | Homepage: hero with service + ZIP picker, how it works, why homeowners use us, FAQ, provider teaser. JSON-LD: Organization + WebSite + FAQPage |
| `request.html` | Customer request form (name, phone, service, ZIP, timing + date, details) → prefilled SMS handoff to 347-321-4392 via `assets/app.js`. Accepts `?service=`, `?zip=` and `?city=` preselects |
| `providers.html` | Provider application page: free to apply, no subscription, terms shared privately after approval; application form → text/email handoff |
| `cities.html` | Service-area directory: NYC "now serving," building-coverage city lists for AZ/CA/FL/GA/IL/TX, guide-page links for the 12 cities below, request-by-ZIP for everywhere else |
| `junk-removal.html` | Service page with Service + FAQPage JSON-LD matching its visible FAQ |
| `house-cleaning.html` | Service page with Service + FAQPage JSON-LD matching its visible FAQ |
| `moving-labor.html` | Service page with Service + FAQPage JSON-LD matching its visible FAQ |
| `cities/houston-tx.html` | City guide: Houston — neighborhoods, locally framed services, city FAQ, honest "building coverage" status |
| `cities/dallas-tx.html` | City guide: Dallas |
| `cities/fort-worth-tx.html` | City guide: Fort Worth |
| `cities/atlanta-ga.html` | City guide: Atlanta |
| `cities/phoenix-az.html` | City guide: Phoenix |
| `cities/miami-fl.html` | City guide: Miami |
| `cities/fort-lauderdale-fl.html` | City guide: Fort Lauderdale |
| `cities/orlando-fl.html` | City guide: Orlando |
| `cities/tampa-fl.html` | City guide: Tampa |
| `cities/los-angeles-ca.html` | City guide: Los Angeles |
| `cities/san-diego-ca.html` | City guide: San Diego |
| `cities/chicago-il.html` | City guide: Chicago |
| `privacy.html` | Privacy policy: what we collect, one-provider-with-consent sharing, no sale of personal data |
| `terms.html` | Terms of service: referral service (not the contractor), free requests, price/payment between customer and provider, provider terms |
| `404.html` | Branded not-found page with request/call CTAs and legal links |

Supporting files: `assets/site.css`, `assets/app.js`, `robots.txt`, `sitemap.xml` (21 URLs — every public page except the 404), `CNAME`.

Every page carries canonical + Open Graph URLs on `https://samedayhomeservicesusa.com/`, a tap-to-call header, a sticky mobile call/request bar, and footer links to the privacy policy and terms. All internal links were verified against the built files (no broken links) on Dec 26, 2026. No fabricated reviews, testimonials, ratings, provider counts, or job numbers anywhere — and **no lead pricing anywhere public** (see below).

## What differs from the ChatGPT draft, and why

1. **All public lead pricing removed.** The draft stated a per-accepted-lead price on the homepage provider teaser, the providers page (twice), and inside the application consent text. Joe's standing rule: contractor/lead pricing is **never public**. This site says instead, everywhere it matters: *"Pricing and terms are shared privately with approved providers only."* There are no dollar figures for leads anywhere on the site.
2. **The city directory is honest.** The draft's /cities page claimed "209 city guides" while most state sections were empty. This site claims only what exists: NYC as the launch market ("now serving"), named cities as "building coverage," and a real guide page only where one has actually been built (12 so far, listed above). Everywhere else routes to "request by ZIP — we're expanding."
3. Smaller honesty fixes: the draft's fake "Application received" confirmation state is gone (the form is a transparent text/email handoff), and the draft's "Already approved? Sign in" link is gone (there is no provider portal to sign into).

Good copy kept from the draft: the hero line "Local help, as soon as today," the 3 how-it-works steps, and the 5-question customer FAQ (minus pricing).

## Remaining tasks

1. **DNS (blocker for the custom domain):** set the GitHub Pages records for `samedayhomeservicesusa.com` in Joe's **sibsoner IONOS account** (A records `@` → 185.199.108.153 / .109.153 / .110.153 / .111.153; CNAME `www` → sibsoner77.github.io). The domain is NOT in Shannon's IONOS account (verified). A browser task is paused waiting for Joe's sign-in to that account. Do NOT touch the Trash Titans site or its DNS.
2. **HTTPS verification:** after DNS resolves, confirm GitHub's DNS check passes, enable "Enforce HTTPS" in Pages settings, and verify both `www` and non-`www` addresses load the site.
3. **ChatGPT access:** add the `samedayhomeservicesusa` repo to ChatGPT's GitHub (Codex) installation (currently covers only `trashtitansnyc.github.io` + `joescornerstore`) so ChatGPT can maintain this same repo.
4. **Search Console:** connect Google Search Console for the domain and submit `sitemap.xml` (spec §5). Not done yet.
5. **City expansion (spec §2):** continue unique city guide batches toward 200 major US cities. Batch 1 (12) is built. Next candidates already listed as building coverage in `cities.html` (Austin, San Antonio, Sacramento, San Francisco, San Jose, Jacksonville, etc.). Never claim a page exists before it's built.
6. **Marketplace backend (spec §3):** contractor registration/accounts, dashboards, lead notifications, automatic distribution, duplicate-purchase prevention, payment processing — requires a secure backend decision (hosting + stack) and Joe's approval. Private lead pricing stays private and is never committed to this public repo.
7. **AI features (spec §4):** AI-assisted intake, photo-based preliminary estimates, automated matching, duplicate/fraud detection, AI support — not started; depends on #6.
8. **Google Ads prep (spec §6):** campaign structure for customer acquisition + contractor recruitment, keyword/negative-keyword research, conversion tracking. Planned budget $20/day × 6 months is **subject to Joe's final approval — do not activate or spend anything** without it.
9. **Ongoing testing (spec §7):** re-run the link/404 check after every batch; test the request and provider form handoffs on a real phone after DNS goes live.
