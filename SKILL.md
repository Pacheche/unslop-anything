---
name: unslop-anything
description: Audit or fix AI-generated-looking UI, visual design and writing. Use for unslop, deslop or cleanup requests on landing pages, dashboards, charts, app screens, UI copy, posters, slides, icons, product illustrations, animated demos, posts, docs and emails. Includes targeted browser implementation guidance and explicit legacy web audits or modernization.
metadata:
  version: "0.15.0"
  author: Pacheche
  source: https://github.com/Pacheche/unslop-anything
---

# Unslop Anything

AI slop is whatever nobody decided. The model reached for the most common answer, so the result looks like a thousand other results: the violet gradient, the emoji in every label, the greeting headline, the "not just X, it's Y" sentence. Even good patterns turn into slop once everyone ships them by default.

So unslopping has two halves, and you need both:

1. **Remove the defaults.** Find every named sign, fix it with a concrete value or a concrete sentence.
2. **Add a decision.** A clean result that could belong to any product is the next template. The finished work must carry at least one thing that only this product, brand or writer would have.

You do the work yourself: read the files, edit them, render, compare. Whenever the request is thin or misses key context (target screen/file, audience, whether to audit only or fix, or which brand elements must stay), pause and ask **at most 3 plain-language questions with numbered choices and one (Recommended) option** before editing, so anyone gets a tailored cleanup instead of generic changes. Skip waiting only if the user already gave the context or said "just do it".

**Boundary with `design-anything`:** `unslop-anything` audits and strips AI slop from existing work. When the user wants to design something new from scratch (greenfield website, app, `DESIGN.md` system, slide deck, diagram or 3D showcase), use [`design-anything`](https://github.com/Pacheche/design-anything) first and return here for the final anti-slop pass.

## What this skill can do (at a glance)

If a user asks what this skill does or how to use it, summarize these capabilities simply:
- **Detect or fix AI slop** in web UI, mobile screens, visual design (images, icons, slides, logos) and writing (English, Spanish, Portuguese) with a clear slop percentage and before/after comparison.
- **Automated code & text scanning:** `scripts/slop_scan.py` (about 95 rules, zero dependencies) plus bundled `unslop-ui` U1-U20 copy/chrome/chart rules and project `Bans`/`Keep` exceptions (`.unslop-ui/taste.md`).
- **Tiered quality gates:** **Floor** (never ship), **Reflex** (fix or waive with a reason) and **Finish** (craft detail).
- **Focused audits:** interactive motion audit (remove, reduce or adjust janky animations), frontend diff cleanup, PR/branch interface regression reviews, hostile component stress-tests, Vercel Web Interface Guidelines audits, Modern Web Guidance / Chrome extension modernization, and desktop/mobile browser verification.

## How to use this skill

Paths are relative to this skill's folder. Load references on demand, never all at once.

1. **Route.** Decide what you are unslopping and open only its references.

| Medium | Read |
|---|---|
| Web app, dashboard, landing page, any HTML/CSS/React/Vue/Svelte UI | `references/ui-signs.md`, `references/ui-passes.md`, `references/direction.md` |
| Web interface accessibility, usability or behavior audit | `references/web-interface-audit.md`, `references/browser-verification.md` |
| Excessive, slow or janky interactive motion | `references/motion-audit.md`, `references/polish.md` |
| Frontend implementation cleanup, PR/branch interface regression review or component stress-test | `references/frontend-diff-review.md` |
| Mobile app screen (iOS, Android, React Native, Flutter, SwiftUI) | the UI files above plus `references/mobile.md` |
| Image, illustration, icon set, poster, social graphic, slide, logo | `references/visual-design.md`, `references/direction.md` |
| Writing: post, thread, article, email, docs, README, UI copy | `references/writing.md` |
| UI copy, decorative chrome, charts or dashboards | `references/ui-cleanup.md`; use its U1–U20 pass within the scope below |
| Web UI with HTML/CSS/client-side behavior to change, web modernization or a Chrome extension | `references/web-guidance.md`; consult it before choosing an implementation |

Then name the surface's mode, because it sets how much expression fits:
   - **Persuade** (landing, marketing, pricing): the visitor decides. Full commitment to a direction, real imagery, a strong headline.
   - **Operate** (app, dashboard, editor, settings): the visitor finishes a task. Scanability, consistency and platform conventions beat expression; the brand lives in precise details.
   - **Read** (docs, articles, help, changelog): the visitor understands. Measure, hierarchy and rhythm first.
   - **Experience** (portfolio, gallery, showcase): the work leads from the first screen; the interface recedes.
   Pick it from the surface, not the company: a dev tool's landing page is Persuade, its docs are Read.

   For constructive component vocabulary, editorial art direction, reference-led builds or faux product illustrations, use [`design-anything`](https://github.com/Pacheche/design-anything).

2. **Pick the job.**
   - **Detect.** The user asks "is this slop?", wants an audit, or says not to change anything. Load the signs for the medium and any targeted UI or web reference needed to verify the reported issues. Do not edit. Answer in this shape:
     ```text
     Slop level: N% (heavy | light | none)
     <Category>
     - <sign>: <where: file:line, screen region or "quoted sentence"> -> <fix in a few words>
     Dropped: <finding: evidence that it is deliberate, or none>
     Claims to confirm: <unverifiable claims, or none>
     Not checked: <what you could not see, or none>
     Want me to fix it?
     ```
   - **UI cleanup.** For a request limited to interface copy, decoration or charts, use the subtractive workflow in `references/ui-cleanup.md`. A targeted surface polish request (or `--surface`) includes U17–U20. An explicit request to redesign uses the full UI workflow instead.
   - **Web modernization.** For an explicit broad modernization or legacy audit, use the separate scan and verification workflow in `references/web-guidance.md`. A named screen or component gets targeted guidance.
   - **Fix (default).** Run the workflow below for other requests.

3. **Get the material in front of you.**
   - Code: find the files that render the screen. If you can run it, render it and take a screenshot. Judge what people see, not only the code.
   - A URL with no code: open it in a browser tool, screenshot it, and save the HTML as a local copy to work on. The output is a redesigned file the user can hand to whoever owns the site. Say so.
   - Only a screenshot: rebuild a clean static baseline only when the user owns the design or has permission; otherwise use `design-anything` for original reference-led design work.
   - No browser or render tool, or the app will not start: extract the screen into a static HTML file and render that if you can; otherwise work from the code and list every visual check under `Not checked:`.
   - Writing: ask for the draft if it is not pasted. If the audience is unclear, ask one question: who reads this and where.

For interaction audits or a second source scan, use [task evidence](references/task-evidence.md). Confirm the consequence on the relevant surface before proposing a change.

## Workflow

1. **Scan.** For code or text files, run the scanner. It finds candidates, not verdicts:
   ```bash
   python3 <skill folder>/scripts/slop_scan.py <files or folders>
   python3 <skill folder>/scripts/slop_scan.py --text draft.md      # writing rules on any file
   ```
   On Windows use `py` instead of `python3`. It needs only Python 3. Exit 0 means no candidates, 1 candidates, 2 nothing scanned.
   Scan only the target: the screen's files and the shared components and styles it uses, not the whole repo, unless the user asked for a repo-wide audit. For a repo-wide audit, use `--json` and group hits by rule before reading them. Confirm each hit by reading it. Drop false positives and say why in the report.
2. **Audit.** Walk the signs file for the medium. One line per sign: what, where (`file:line`, screen region or quoted sentence), fix. Add signs the scanner cannot see: hierarchy, rhythm, composition, meaning.
   **Then defend the work.** Before rating, argue the other side of every finding that would change a brand element, remove something or raise the level: is it in the brand, the brief, the platform's convention or the user's task? Drop the finding when you can point to that evidence (a file, a token, a sentence in the brief), and list it with its reason. "It might be on purpose" is not evidence, and Floor items are never excused. When subagents are available and the audit is large, give this pass to a fresh one with the findings and the source, without your reasoning.
   For UI, use U1–U16 where relevant during subtraction and copy review, and U17–U20 during authorized surface work. Count each finding under one of the existing slop categories for the overall rating. For changes to web platform behavior, consult the matching guide before editing and verify its applicable fallback.
3. **Rate it.** Count the categories of the signs file (not the scanner's categories) that have at least one sign. File each sign under one category only, the first one that lists it. That count times 10 is the slop level. In UI, the last category counts for builder fingerprints always, and for template-look signs only when the other nine are empty. Then pick the mode:
   - **Heavy** (50% or more): full process, direction first.
   - **Light** (10-40%): polish mode, with `references/polish.md`. Fix only what the audit found. Keep the palette, type, layout, voice and brand. Bigger ideas go in the report as suggestions.
   - **None** (0%): say so plainly. Offer two or three refinements with exact values and apply them only if the user agrees. Never change good work just to make it different.

   Classify each finding into three gate tiers (adapted from Hallmark):
   - **Floor (never ship):** broken contrast/focus, missing `prefers-reduced-motion`, invented metrics/testimonials, broken mobile layout, `transition: all`, layout-property animation, `100vw` / root `overflow-x: hidden`.
   - **Reflex (fix or waive on the record):** common model defaults (eyebrows above every heading, tracked-caps labels, one italic word inside a roman heading, purple-blue gradients, card-in-card, middle-dot meta strings, emoji-as-icon). A build with a real brand reason may keep one explicitly documented in the report.
   - **Finish (craft detail):** optical alignment, concentric radii and copy rhythm. Report and improve without blocking a ship.
4. **Direction (heavy UI and visual design only).** Follow `references/direction.md`: product sentence, character, world, moments, signature, and for new looks three candidate directions before committing to one. Show the audit and the direction, then stop and wait for the user's answer, because changing direction later means redoing everything. Skip the wait only when the user already said "just do it"; then still put the three candidates (one line each) and why you chose one in the report.
5. **Fix in passes.** UI: the pass order in `references/ui-passes.md`. Visual design: the order in `references/visual-design.md`. Writing: the workflow in `references/writing.md`. Finish one pass across the whole piece before starting the next.
6. **Verify.** Render again (at most three renders per run) and look at the render at full size, region by region: colliding columns, clipped or overlapping text and misaligned edges only show there. Check against the audit list and the checklist of the reference you used. For anything that moves, step through the frames as `references/polish.md` describes. Run the scanner again. Anything still on the list gets fixed or explicitly justified. Then put the original and the result side by side at the same size and ask which one a visitor would rather use; if it is the original, go back to the direction. The target in fix mode is a slop level of 10% or less, with no builder fingerprints left; if you stop above that, say what blocks it (usually a decision or an asset only the user has).
   For a public site, an independent scorer gives a second opinion before and after: the free Slop Score at antiwebslop.com checks design, copy and builder fingerprints on the rendered page. Lighthouse measures speed and accessibility, not whether a page looks generic.
7. **Report.** Slop level before and after, the direction, a few lines per pass about what changed, false positives you dropped, anything you could not check (`Not checked:`), and claims you need the user to confirm.

For web fixes that affect the interface or behavior, use `references/web-interface-audit.md` and `references/browser-verification.md` to review the affected routes and verify them interactively.

## Rules that do not bend

- **Keep the product, change the craft.** Features, content, data, section order and the product name stay. Do not add sections.
- **Mock data only replaces placeholders.** When the original shows placeholder values (`$123,456`, `Lorem`, `John Doe`, a fake chart), you may replace them with plausible mock values. List every mock value in the report under `Mock data to replace`. Real data is never changed.
- **Never invent.** No new features, stats, testimonials, sources, logos or quotes. Claims like "Trusted by 10,000+ teams" or "10x faster" get confirmed by the user or removed. List them in the report.
- **Removed decoration is not replaced with new decoration.** Swapping purple gradients for glassmorphism, grain, neon, bento grids or 3D glass icons is the same slop in a new trend. A texture or material stays only when it solves a problem you can name (`references/direction.md`).
- **Better, not just quieter.** Before the first pass, write down what the original does well: its energy, a color people remember, a product you can see, a density that fits. Keep those. Unslopping replaces defaults with decisions and keeps the personality. If someone shown both versions would pick the original, the result has failed, however few signs it has left.
- **Quiet is not faint.** Stripping all color until nothing reads is a failure too. Color stays where it carries meaning: the primary action, a selection, a status, a data series, the one moment.
- **Color and labels tell the truth.** A label matches its number ("64% recovery" is not "Excellent" unless the scale says so). Red means a problem. Green means good.
- **Work through the design system.** If the project has theme tokens or CSS variables, change their values or how they are used; never bypass them with hard-coded values.
- **Keep the writer's voice and the real brand.** A real logo, color or typeface stays. A violet-to-blue gradient, sparkle tile or glow in a logo is not brand unless the user says it is. Writing keeps the writer's vocabulary, bluntness and humor.
- **The brief wins.** A palette, font, era or material the user pinned stays, even when it matches a sign in this skill. Point out the risk once; do not redirect a clear brief toward your taste.
- **Keep the bans, drop the recipes.** Values in this skill's references are starting points to derive from. A fixed font, radius or shadow applied to every project becomes the next fingerprint. Every value you ship has a reason tied to this product.
- **Copying a famous app is not unslopping.** Study 3-5 references for structure and numbers, never paste one product's look onto another.
- **No detector guesses.** In detect mode you name patterns with evidence. You never claim something "was written by AI".

| Excuse | Reality |
|---|---|
| "It looks clean now" | Clean is the template. Run the template test: swap in a competitor's name. If it still fits, push the direction. |
| "The user just wants it prettier" | Prettier and different are not the same. Ten pretty AI apps side by side are one app. |
| "Fewer signs means better" | A page with zero signs that people like less than the original is a failed fix. Compare both side by side. |
| "Removing color fixes it" | Removing color without a ramp, an accent and meaning gives a grey template. |
| "The scanner found nothing" | Zero hits means zero greppable signs. Hierarchy, rhythm and meaning still need your eyes. |
| "I'll skip the render, the code is right" | Slop lives in what people see. Clipped text, uneven gaps and weak hierarchy only show when rendered. |

## Template test (run last, every time)

Replace the product name, or the writer's name, with a competitor's. If the screen, image or text still fits without edits, it is not done. Push the direction harder in the copy, the visual moment and the signature detail.

For a scoped cleanup or audit, use this as a diagnostic. Keep any broader direction work within the user's requested scope.
