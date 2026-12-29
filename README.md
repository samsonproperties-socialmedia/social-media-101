# Samson Properties | Social Media 101 Digital Resource Hub

Static website, ready for GitHub Pages. Built for Rachel Vieira, Social Media Manager, Samson Properties (HQ2U). No password gate: the site opens directly to the dashboard, per Rachel's direction on Dec 28, 2026.

## Preview locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. Check desktop and phone widths. Note: opening index.html directly as a file mostly works, but a local server matches GitHub Pages behavior (hash navigation).

## Files

- `index.html` - page shell, sidebar, search box, saved-work panel
- `styles.css` - all styling (Samson blue #0872BA, Montserrat + Playfair Display, ivory background)
- `data.js` - centralized content lists: sections, 68 ideas (including 18 Listings ideas), 34 hooks, CTAs, 15 prompts, tools, inspiration links, lead magnets. Edit lists here first.
- `app.js` - core engine plus dashboard and Sections 01-03
- `modules.js` - Sections 04-10, compliance/sources/stay-connected pages, and all interaction wiring (calculators, search). Filename kept from the original build.
- `assets/samson-logo-original.png` - logo file as supplied. See logo note below.

Worksheets, checklists and favorites are stored only in each visitor's browser localStorage (keys prefixed `sm101_`). Nothing is transmitted. The sidebar has a reset-all option.

Every typed worksheet (branding journal, target audience, intro carousel, Reel planner, campaign worksheet) has a Generate button. It builds a summary from the visitor's own answers on the device using templates in `app.js` (the `GEN` registry), saves it under `sm101_gen_<worksheet>`, and also produces a ready-made prompt, already filled in with their answers, to paste into ChatGPT. It is labeled honestly in the UI as not live AI. No API key or backend is involved, and answers never leave the browser. To change what a generator produces, edit its `build` function in the `GEN` registry in `app.js`.

## Publish to GitHub Pages (Rachel does the account step)

1. Create/sign in to GitHub with rvieira@samsonproperties.net. GitHub will email a verification code; Rachel must enter it. Do not share the code.
2. Create a new public repository, for example `social-media-101`.
3. Upload the contents of this folder (index.html at the repository root, not inside a subfolder).
4. Repository Settings, then Pages. Source: deploy from branch, `main`, root folder. Save.
5. Wait a minute, then open the published URL shown in Pages settings (format: https://USERNAME.github.io/social-media-101/).
6. Test on a phone: navigation, search, a worksheet save.
7. Create the QR code from the final live URL (any QR generator, or Canva Apps, QR Code). Test the printed QR with a phone camera before class.

Note: a public GitHub Pages site is public to anyone with the link. There is no password. If access control is ever required, that needs an authentication service in front of the site (for example Cloudflare Access) or a different host; a client-side password screen is not real security.

## Updating content

- Add an Instagram inspiration link: add a row to `inspiration` in data.js: `["Category", "Title", "https://..."]`. New categories appear automatically.
- Add an AI prompt: add a row to `prompts` in data.js: `["Title", "Category", "Prompt text"]`.
- Add ideas/hooks/CTAs/tools: same pattern in data.js.
- Change branding: colors and fonts are CSS variables at the top of styles.css.
- Section prose lives in app.js (Sections 01-03) and modules.js (04-10). Search for the section id, for example `register("m07"`.

## Known placeholders and asset needs

- Logo: the supplied PNG is a white logo flattened onto a white background (pixels are 255 white with only faint 254 edges, and the S and N are cropped at the image edges). Recoloring it produced a broken dashed outline, so the site uses a clean text wordmark instead and keeps the original file in assets/. Supply a transparent PNG or SVG (white version for blue backgrounds, blue version for light backgrounds) and it can be dropped into the sidebar and footer in minutes.
- Cardinal Title Group Facebook (https://www.facebook.com/cardinaltitlegroup) and Instagram (https://www.instagram.com/CardinalTitleGroup) are linked on Stay Connected, along with Samson Facebook and Instagram and Cardinal Nest (https://cardinalnest.net/).
- Muse tool card: free, accessed through your Meta account (Rachel, Dec 29, 2026).
- Nurse Tulsi custom site linked as https://nursetulsi.github.io/.

## Verified locally

See the Dec 28, 2026 edit round: 10 sections, no progress or completion tracking (toolkit, not a course), Content Planning and Performance Tracking section removed, Liinks pricing corrected (paid only, Starter $5/month), phone mockup at normal phone proportions with internal scroll, Hook Hotline, Buffer trending-audio and Canva listing-template links on Sources, Canva listing templates also linked from the Section 06 Canva tool card, confident statistics source list, including the Unbounce simple-words finding (5th-7th grade copy at 11.1% versus professional-level copy at 5.3%, 41,000 landing pages). PDFs contain clickable link annotations where links exist. No em dashes in site or PDF copy.


## Stable links for QR codes

- Prompt 02, Write your Instagram bio: `https://samsonproperties-socialmedia.github.io/social-media-101/#prompt-02`
- Quick Instagram bio prompt: `https://samsonproperties-socialmedia.github.io/social-media-101/#prompt-bio-quick`
- Introductory Reels and carousels examples: `https://samsonproperties-socialmedia.github.io/social-media-101/#intro-examples`
- Full inspiration library: `https://samsonproperties-socialmedia.github.io/social-media-101/#inspiration`

The prompt links open the AI Prompt Library, expand or highlight the prompt, and scroll to its copy button. The same prompt cards also appear in Section 01. The intro-examples and inspiration links open Section 02 and scroll to and highlight that part of the inspiration library. Do not rename these anchor IDs, or printed QR codes will break.
- QR code guidance (Section 07, with a short reminder in Section 01): `https://samsonproperties-socialmedia.github.io/social-media-101/#qr-codes`

## Dec 29, 2026 improvement brief (local preview, not published)

- 15 lessons in Getting Started (1-6), Create Content (7-10), Grow Your Business (11-15), plus Resources: Recommended Tools, Compliance & Best Practices, Sources & Further Reading, Stay Connected.
- New lesson code lives in `lessons.js` (audience, platforms, profiles, how, strategy, results). Existing lessons keep their content in `app.js`/`modules.js` under semantic ids (brand, ideas, hooks, prompts, filming, tools, leads, linkbio, ads, plan).
- Old hashes `#m01` to `#m10` alias to the matching lesson. Stable QR anchors unchanged: `#prompt-02`, `#prompt-bio-quick`, `#intro-examples`, `#inspiration`, `#qr-codes`.
- Single-file preview: `~/workspace/samson-hub-preview-dec29.html`.
- Rachel approved going live Dec 29, 2026.

## Dec 29 Target Audience redesign (local preview, not published)

- New `audience.js` overrides Lesson 1 with 8 sections, clickable contents, 17 expandable audiences with filters, 3 illustrative personas, 6-step persona builder with chips/custom answers/live preview, research evidence labels, template persona/content strategy generation, ChatGPT prompt copy, and copy/download/print export.
- Builder saves to `sm101_persona_builder_v2`; older `sm101_ws_audience` and `sm101_ws_persona` worksheets are preserved and used only to prefill.
- NAR 2026 median first-time buyer age 40 verified against NAR source and linked on the page.
- No authentic lifestyle photography was added; visual panels/tiles are labeled design placeholders pending Rachel-supplied or licensed photos.
- Preview: `~/workspace/samson-hub-preview-dec29.html`. Do not publish until Rachel approves.

## Dec 29 Lesson 2 Personal Brand redesign (local preview, not published)

- New `brand.js` (loaded after `audience.js`) overrides Lesson 2 with 11 sections and a clickable contents list: profile first impression with fictional Jane Smith mockup and 4 numbered callouts, what a personal brand is, grouped expandable journal, brand summary generator, profile picture, display name and bio, link in bio, pinned posts, introduction post, Highlights, and a categorized final checklist with progress bar.
- Rachel override applied: Walther Johnson bio inspiration removed from the site, `app.js`, `make_pdfs.py` and regenerated PDFs. Added bio inspiration profiles @sajaaelhaj, @michdoh, @thecorymalveaux and @davidshiling_realtor, plus Chris Perry kept. No bios quoted or invented for these profiles; cards link to the live profiles to study.
- Saved data preserved: journal answers keep original field indexes 0-16 in `sm101_ws_journal` (two new questions appended as 17-18; generator reads by question label), intro carousel keeps `sm101_ws_intro-carousel`, old `sm101_check_audit` answers seed the new `sm101_check_brand_audit_v2` checklist, Lesson 4 bio builder data untouched. New Lesson 2 bio builder saves to `sm101_brand_bio_builder`; intro Reel script planner to `sm101_ws_intro-script`.
- Stable QR anchors unchanged: `#prompt-02`, `#prompt-bio-quick`, `#intro-examples`, `#inspiration`, `#qr-codes`.
- No authentic profile or pinned-post photography added; mockups and labeled visual panels are used pending Rachel-supplied or licensed images.
- Preview: `~/workspace/samson-hub-preview-dec29.html`. Do not publish until Rachel approves.

## Dec 29 late update (preview only, not published)
- Real Pexels photos in `assets/photos/` (52, credits in `assets/photos/CREDITS.md`) replace blue initial panels.
- New override files loaded after brand.js: lesson34.js (Lessons 3, 4; Lesson 2 brand-only in brand.js), lesson7.js, lesson8.js (QR guidance here, #qr-codes routes to hooks), lesson91112.js, lesson1415.js.
- #intro-examples routes to profiles (Lesson 4); #inspiration to ideas; #prompt-02/#prompt-bio-quick to prompts (also in Lesson 4).
- Rebuild single-file preview: `python3 build_preview.py` -> `~/workspace/samson-hub-preview-dec29.html`.
