# Same Day Home Services USA — Website

Static HTML/CSS/JS site (GitHub Pages-ready, no build step, no backend, no trackers) for Joe's nationwide home-services referral marketplace. This build **replaces** the ChatGPT draft at `homeservice-titans.ruddybarge12.chatgpt.site` as the finished version. **Status: BUILT ONLY — not published, pushed, or deployed anywhere.**

## What was built

| File | What it is |
|---|---|
| `index.html` | Homepage: hero with service picker (junk removal / house cleaning / moving labor + ZIP → request page), 3-step "how it works" (from the draft), why homeowners use it, FAQ, provider teaser, footer with phone |
| `request.html` | Customer request form (name, phone, service, ZIP, timing + date, details). The button composes a prefilled text to **347-321-4392** (`sms:` link built by `assets/app.js`) — no backend, no fake submission; the page says plainly that nothing sends until the visitor presses send in their messaging app |
| `providers.html` | Provider application page: benefits (free to apply, no subscription, review requests by service + ZIP, terms shared privately after approval), honest manual-review process, application form (service, base ZIP, other ZIPs, business name, email, phone, licensing/insurance status, contact name/area/availability) handed off by prefilled text or email |
| `cities.html` | Honest service-area directory (see correction #2 below): NYC five boroughs as "now serving," the CA / FL / TX cities from the draft as "building coverage," and a "request by ZIP — we're expanding" path for everywhere else. Every city links into the one request flow |
| `junk-removal.html` | Service page: what's covered, how requesting works, FAQ, request CTA |
| `house-cleaning.html` | Service page: what's covered, how requesting works, FAQ, request CTA |
| `moving-labor.html` | Service page: what's covered, how requesting works, FAQ, request CTA |
| `404.html` | Branded not-found page with request/call CTAs |
| `robots.txt`, `sitemap.xml` | Sitemap lists exactly the 7 public pages above (404 excluded) |
| `assets/site.css`, `assets/app.js` | Shared styles (deep blue + emerald — its own branding, not Trash Titans') and the form-to-text helpers |

Every page has Open Graph tags (`og:title`, `og:description`, `og:type`, plus `og:url`/`og:site_name`), a tap-to-call header, a sticky mobile call/request bar, and mobile-friendly responsive layout. No photos, no stock images, no AI-generated lettering — clean type-and-CSS design only. No fabricated reviews, testimonials, provider counts, or job numbers anywhere.

URLs in canonical/OG/sitemap tags assume the intended domain **samedayhomeservicesusa.com** (see go-live steps).

## What differs from the ChatGPT draft, and why

1. **All public lead pricing removed.** The draft stated "$5 per accepted lead" on the homepage provider teaser, the providers page (twice), and inside the application consent text ("I understand the $5 accepted-lead model"). Joe's standing rule: contractor/lead pricing is **never public**. This build says instead, everywhere it matters: *"Pricing and terms are shared privately with approved providers only."* There are no dollar figures for leads anywhere on the site. (Customer-side copy still says requesting is free and customers agree job prices directly with providers — that's the customer model, not lead pricing.)
2. **The city directory is honest now.** The draft's /cities page claimed "209 city guides" while most state sections were empty and only CA, FL and TX actually listed cities. This build drops the count claim entirely: New York City (all five boroughs) is presented as the launch market ("now serving"), the draft's actual CA (20), FL (12) and TX (15) cities are presented as "building coverage," and everywhere else routes to "request by ZIP — we're expanding." No per-city guide pages were fabricated; one directory page links each city into the single request flow.
3. Smaller honesty fixes carried along: the draft's fake "Application received" confirmation state is gone (the form is a transparent text/email handoff), and the draft's "Already approved? Sign in" link is gone (there is no provider portal to sign into).

Good copy kept from the draft: the hero line "Local help, as soon as today," the 3 how-it-works steps, and the full 5-question customer FAQ (minus pricing).

## Remaining steps to go live — ALL need Joe's approval first

1. **Domain purchase decision (Joe's call, unapproved):** `samedayhomeservicesusa.com` was available at IONOS at **$10 first year (~$20 renewal)** on Dec 26, 2026. Joe approved only a $1 purchase and refused $10, so **nothing was bought**. If he approves $10 (or a different registrar/price), buy it on the account/email he specifies.
2. **GitHub repo:** create a repo for this folder (e.g. under the `sibsoner77` account used for the other sites), push these files, enable GitHub Pages. Not created or pushed yet.
3. **DNS:** point the domain at GitHub Pages (A/AAAA records for the apex + `www` CNAME), add the `CNAME` file containing `samedayhomeservicesusa.com` to the repo root, and verify HTTPS in the Pages settings. No DNS changes have been made.
4. **After it's live:** verify every page loads at the real domain, submit `sitemap.xml` to Google Search Console, and check a shared link renders the Open Graph preview.

Nothing above has been done. The site is a local folder only: `~/workspace/sameday-homeservices-site/`.
