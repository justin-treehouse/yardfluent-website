# CLAUDE.md — Yard Fluent website

Standing context for any agent working in this repo. Read before editing. For a specific revision task, also read the current QC report (`yardfluent_site_qc_report.md`) if one is attached.

---

## What this site is

Yard Fluent is a landscaping **education and advisory** practice in Grand Rapids / West Michigan. It does **not** do the work — it teaches homeowners to understand and care for their own yards. The product is confidence and competence, not landscaping labor. Every design and copy choice is judged against one question: *does this make the customer feel Yard Fluent understands their yard and will make them capable in it?*

Primary customer ("Megan"): late-30s–50s, educated, curious, mildly frustrated/embarrassed about not knowing her yard, not price-driven, reads the whole site before booking, discovers via Nextdoor/neighbors.

---

## Source-of-truth documents

- `brand/yardfluent_design_brief.html` — visual identity system (palette, type, logo). **Canonical for design.**
- `brand/YardFluent_MarketResearch.docx` — customer avatar + copy direction. **Canonical for copy.**

If either disagrees with this file, the source docs win — update this file to match, don't drift from them.

---

## Brand tokens

**Palette — these 10 hex values only. Flag anything off-list (neons, harsh blues, aggressive reds).**

```
Forest    #2C4A24   logo, headlines, primary CTAs
Canopy    #3B5C2F   headlines, CTAs, support
Sage      #6B8F5E   accents, eyebrow labels, icons
Meadow    #A8C5A0   accents, supporting elements
Moss Tint #E4EBD9   section background bands
Harvest   #C4A265   warm accent, call-outs, secondary CTA
Soil      #8B6840   warm accent
Linen     #F5F3EE   page / card backgrounds
Stone     #D4DCCC   borders
Bark      #2E2C27   body text
```

**Typography (design brief is canonical — ignore any older Georgia/Calibri note):**
- Headlines + pull-quotes → **Lora** (serif)
- Body + UI + nav + eyebrow labels → **Source Sans 3** (humanist sans)

**Logo:** botanical leaf/branch mark + lowercase "yard fluent" wordmark + tagline "Confidence grows here." Horizontal lockup in nav, reversed (light-on-dark) lockup in footer. Clear space = wordmark cap height. Don't scale below stated minimums. **Logo + palette assets come from Canva — never redraw them.**

**CTAs:** flat fills only. Solid Forest primary; outlined or Harvest secondary. **No gradient buttons, ever.**

---

## Copy rules

**Voice:** knowledgeable neighbor — warm, specific, first-person, plain language. Concrete real-yard detail over abstraction. The avatar is intelligent and notices filler.

**Lead with empowerment** ("finally understand," "know what's growing"). Never lead with "we do landscaping."

**Pricing is always visible** — consult starts at $75–100. Never hide or bury it.

**Natives/pollinators = credibility signal, not the headline.** Mention as available expertise; don't make it the brand.

**Banned words/moves:** "solutions," "affordable," "cheap," and anything that positions Yard Fluent *against* lawn crews. Differentiate by teaching, not by attacking.

**The concreteness rule (apply to every edit):** ask "what's the concrete image here?" If the answer is abstract, replace it with a specific thing that happens in a real Michigan yard (e.g. a hydrangea that won't bloom, plants dying in shade, pulling a flower thinking it's a weed). Don't add filler — swap abstraction for specificity.

---

## Hard rules for agents (do not violate)

1. **Never invent testimonials, client names, photos, or reviews.** Missing real content → insert a clearly-marked placeholder + `TODO` comment so it cannot ship as if real. Use a `status: placeholder` flag and filter such items out at build time where content is data-driven.
2. **Never redraw brand assets** (logo, palette swatches). They come from Canva.
3. **Don't refactor the design system.** Fonts, palette, logo usage, layouts, and the pricing-card design are verified on-brief. Edit content/copy/function, not the visual system, unless a task explicitly says otherwise.
4. **Tier 3 (brand/vision) decisions are Kacy's, not yours.** Anything about what the business fundamentally is, how it's positioned, naming the founder, or the service experience → leave a `TODO` escalating to Kacy; do not auto-decide. (Example: whether the About page should be Kacy-named with a real bio.)
5. **Real photography must be real West Michigan yards / hands-on.** Never stock "perfect lawn," crews, or heavy equipment. Agents don't source images — mark the slot and move on.
6. **No fake/dead links.** A button must not point at a placeholder URL (e.g. `REPLACE-ME`). Either wire the real destination or give an honest disabled/fallback state.

---

## Known standing tasks (as of 2026-06-17 QC)

- `/book` Calendly widget is a placeholder with a `REPLACE-ME` URL — **launch-blocker**; every CTA funnels here.
- Fake "Megan R." testimonials live on `/` and `/services` — must be placeholdered (it's the avatar's name from the research doc).
- ~8 "PHOTO TO COME" slots sitewide awaiting real photography.
- `/blog/` ships four "coming soon" stubs with dead "Read the note →" links — publish one or remove the read affordance.
- About page is built around an anonymous advisor — Tier 3 decision pending Kacy on naming/bio.

---

## Verification note

This repo's managed-Chrome environment blocks DevTools, so automated computed-style extraction (exact hex, font-family) isn't available via browser tooling. When verifying design, check against the **compiled CSS / design tokens directly** rather than relying on rendered-style inspection.
