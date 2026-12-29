# Samson Social Media 101 Toolkit: Developer Handoff

Live site: https://samsonproperties-socialmedia.github.io/social-media-101/
GitHub repo: samsonproperties-socialmedia/social-media-101 (GitHub Pages, static, no build step)

## What this is
A static, single-page toolkit for Samson Properties agents. 15 lessons (Getting Started 1-6, Create Content 7-10, Grow Your Business 11-15) plus Resources: Recommended Tools, Compliance & Best Practices, Sources & Further Reading, Stay Connected. There is intentionally no Downloadable PDFs page and no print-page buttons (removed Dec 29, 2026 at Rachel's direction). Worksheet copy/download (HTML/text) features remain.

No backend, no database, no API keys, no login, no password. All worksheet/checklist/favorite state is browser localStorage only, keys prefixed `sm101_`. Nothing is transmitted. Generators are on-device templates, labeled in the UI as not live AI.

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
Opening index.html as a file mostly works, but a local server matches GitHub Pages hash behavior.

## File map
- `index.html` shell: sidebar, search, saved-work panel, script load order. Keep script order: data, app, modules, lessons, audience, brand, lesson34, lesson7, lesson8, lesson91112, lesson1415. Later files override earlier view registrations by design (register() replaces VIEWS[id]).
- `styles.css` all styling. Samson blue #0872BA, Montserrat + Playfair Display (Google Fonts), ivory background.
- `data.js` centralized content: modules list (id, number, category, title, description), 68 ideas, 34 hooks, CTAs, 15 prompts + quick bio prompt, tools, inspiration links, lead magnets. Edit content lists here first.
- `app.js` core engine (store, copy/download helpers, checklist/worksheet builders, GEN template generators, moduleHead, footer) + dashboard.
- `modules.js` prompts/tools/ads/compliance/sources/connected views, nav rendering, hash router, search, interaction wiring.
- `lessons.js`, `audience.js` (Lesson 1 persona builder), `brand.js` (Lesson 2), `lesson34.js` (Lessons 3-4), `lesson7.js`, `lesson8.js`, `lesson91112.js` (Lessons 9, 11, 12), `lesson1415.js` (Lessons 14-15).
- `assets/` logos, Rachel headshot (educational mockup only, she is not presented as a licensed agent), Instagram safe-zones graphic (do not alter, Rachel specified), `assets/photos/` 52 Pexels photos with `CREDITS.md` + `manifest.json` (photographer + source per photo, Pexels License).
- Favicons at root: favicon.svg/png/ico, apple-touch-icon.png (SP on Samson blue).

## Routing and stable anchors (do not rename)
Hash routing only; each lesson is a hash, e.g. `#audience`, `#prompts`, `#plan`. Tab anchors exist per lesson (e.g. `#hooks-captions`, `#filming-edit`, `#linkbio-build` style ids registered in the lesson files).
QR-code anchors that must keep working:
- `#prompt-02` and `#prompt-bio-quick` -> Lesson 10 AI Prompt Library
- `#intro-examples` -> Lesson 4 profiles
- `#inspiration` -> Lesson 7 Real Examples
- `#qr-codes` -> Lesson 8 Calls to Action tab
Old aliases `#m01`-`#m10` map to current lessons. Router: ANCHOR_ROUTES and ALIASES in modules.js.
Note: when looking up a module for a header, find by id (`D.modules.find(m=>m.id==="prompts")`), never by array index. An index mismatch caused Lesson 10 to show the 30-Day header; fixed Dec 29, 2026.

## localStorage
Keys prefixed `sm101_`: worksheets `sm101_ws_*`, checklists `sm101_check_*`, generators `sm101_gen_*`, favorites `sm101_fav_ideas` / `sm101_hook_favs`, persona builder `sm101_persona_builder_v2`, bio builders `sm101_brand_bio_builder` + legacy `sm101_bio_builder`, platform tool, monthly tracker records. Several legacy keys are read as seeds/migrations; do not rename keys or existing users lose saved work. Sidebar reset clears all `sm101_` keys.

## Cardinal Nest integration notes
- Simplest: link/embed as-is. It is fully static; host the folder anywhere (Cardinal Nest static hosting, S3, Netlify) with index.html at the served root or a subpath. All asset paths are relative, so a subpath works.
- If embedding in an iframe inside Cardinal Nest: hash routing works inside the frame, but deep links/QR codes should point to the standalone URL unless the parent page forwards hashes into the iframe. localStorage is per-origin, so saved work will not carry between the GitHub Pages origin and Cardinal Nest origin.
- If porting into a framework (React/Vue/etc.): data.js lists port directly; views are template-string functions registered in VIEWS; keep anchor ids and localStorage keys identical to preserve QR codes and saved work.
- Fonts load from Google Fonts; self-host if Cardinal Nest policy requires it.
- External links are plain anchors (Instagram examples, Meta help, Pew, NAR, HUD, Buffer, CapCut tutorials). No embeds that can break.
- Photos: Pexels License, credits in assets/photos/CREDITS.md. Keep credits file with the code.

## Content rules Rachel set
- Fifth-to-seventh-grade reading level, no em dashes in site copy, no corporate jargon.
- Muse tool card: free, accessed through your Meta account. No "ask Rachel" access wording.
- BoldTrail card: no brokerage-availability line.
- Walther Johnson bio example removed; bio inspiration is Sajaa Elhaj, Mich Doh, Cory Malveaux, David Shiling, Chris Perry (link out only, no quoted bios).
- Liinks.co: no free plan, Starter $5/month. Verify tool pricing before changing.
- Fair Housing / Meta housing ad guidance must stay; persona/audience content is for education planning, never ad targeting by protected characteristics.

## Publish
Upload folder contents to repo root (index.html at root), GitHub Pages from main branch root. Include assets/photos (about 7.5 MB). Exclude any local preview/printout/PDF folders if present in a working copy; the shipped site has no PDFs page.
