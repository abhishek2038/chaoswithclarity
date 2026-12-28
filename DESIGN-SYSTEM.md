# Chaos With Clarity: Design System

A typographic poster on warm paper. Large DM Sans, ink hairlines, one accent. Poems get the only serif.
Sister in structure to NUAGE Living; the palette, serif verse and spiral are its own.

All tokens and shared classes live in `src/styles/site.css`. Page-specific layout lives in each page's `<style>`.

## Colour

One theme, used everywhere. Do not add accent colours or colour-code the themes.

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FAF8F4` | Base background |
| `--sand` | `#F1E8DC` | `.tint`: quiet bands and poem leaves |
| `--burgundy` | `#6B1A2A` | `.solid`: footer, one strong band per page, a few poem leaves. Also logo, buttons, links, and the light half of headlines |
| `--ink` | `#1C1613` | Text and hairlines |
| `--hairline` | `#E2DDD5` | Header rule |

Never put two burgundy bands next to each other.

## Type

- **DM Sans**: everything Abby says. Headlines pair a bold phrase with a light one: `Forty poems. <span class="light">Take them with you.</span>`
- **Fraunces, light** (`.verse`): poem text and the logo, nothing else.
- **Space Mono** (`.mono`): dates, counts, formats, form labels.
- Sizes: `.h1`, `.h2`, `.h3`, `.lead`, body 16px light. Headlines top out at 96px.

## Parts

- `.ledger`: rows between ink hairlines. The default for any list. Not cards.
- `.strip` + `.leaf`: poems on a horizontal strip that runs off the edge. Vary tone and width between neighbours.
- `.split`: heading left, content right.
- `.btn` (solid), `.btn-line`, `.link` (burgundy, underlined), `.link-quiet`.
- `Mark.astro`: the spiral, drawn in `currentColor`.
- `LettersForm.astro`: newsletter signup (Kit). Logic is in `Layout.astro`.
- Poem reader: any `<button data-read="poem-id">` opens it. Each open poem has a link, e.g. `/writings#read-bare`.

## Poems

Add poems in `src/data/poems.ts`; pages update themselves. `taster: true` without `previewOnly` makes a poem open to read. Everything else is listed by title and points to the collection. `src/lib/library.ts` holds that rule, and only open poems are sent to the browser.

## Hero video

H.264, standard colour (not HDR), no audio track, fast start, about 2.6 Mbps. iPhone clips are HDR and need converting, or the sky blows out. Visitors who prefer reduced motion see the still frame and never download the clip.

## Rules

1. No small labels above headings, no decorative numbers, no card grids, no rounded corners or shadows.
2. No icons. Words and arrows are enough.
3. Copy stays honest and unhurried. No exclamation marks, no motivational tone.
4. Motion is one quiet reveal, and it respects reduced-motion.
5. Resize photos to about 1600px before adding them to `public/images`.

## Stack

Astro 5, static, deployed to Cloudflare Workers by GitHub Actions on every push to `main`. FormSubmit for enquiries, Kit for letters, Gumroad for downloads.
