---
name: forgehelix-brand
description: ForgeHelix design tokens (color, type, spacing) and voice rules. Apply when writing any new page, component, or copy on the ForgeHelix site.
---

# ForgeHelix brand

Use this as the single reference when generating UI or copy. If something here conflicts with a one-off request, ask before drifting.

## Palette

Light theme (default):

| Token       | Hex       | Role                                                 |
|-------------|-----------|------------------------------------------------------|
| `--bg`      | `#F8F6F1` | Page background — warm off-white                     |
| `--fg`      | `#171614` | Primary text                                         |
| `--fg-muted`| `#5F5A52` | Secondary text, eyebrows, captions                   |
| `--accent`  | `#1C2E4A` | Single accent — links, italic emphasis, primary btn  |
| `--border`  | `#E6E2D9` | Hairlines, dividers                                  |
| `--surface` | `#EFEBE2` | Section backgrounds (About, highlighted pricing)     |

Dark theme is the **default on first visit**. Theme is controlled manually via the sun/moon toggle in the nav, persisted in `localStorage` under the key `theme`. The `<html>` element carries `data-theme="dark"` or `data-theme="light"`; CSS overrides hang off that attribute. An inline script in `<head>` sets the attribute before paint to avoid a flash.

| Token       | Hex       | Notes                                                |
|-------------|-----------|------------------------------------------------------|
| `--bg`      | `#1A1816` | Warm near-black (not pure black — preserves warmth)  |
| `--fg`      | `#F0ECE4` | Slightly muted cream                                 |
| `--fg-muted`| `#A39D92` | Warm mid-gray                                        |
| `--accent`  | `#8AA6CC` | Lifted from the navy — passes AAA contrast on `--bg` |
| `--border`  | `#2E2A25` | Subtle warm hairline                                 |
| `--surface` | `#221F1C` | Just above page bg — used same way as light surface  |

Spotlight CTA (intentionally non-inverting, keeps section identity in both modes):

| Token         | Light     | Dark      | Role                                  |
|---------------|-----------|-----------|---------------------------------------|
| `--cta-bg`    | `#171614` | `#0A0907` | FinalCTA section background           |
| `--cta-fg`    | `#F8F6F1` | `#F0ECE4` | Text on FinalCTA                      |

One accent only. No gradients. No additional colors without explicit approval. **When introducing new dark sections, prefer the `cta-*` tokens over hardcoded blacks — they keep contrast in dark mode.**

## Type

| Family         | Use                                            | Google name      |
|----------------|------------------------------------------------|------------------|
| `--font-display` | Headings, hero, tier prices, FAQ summaries   | Fraunces 400/500 |
| `--font-body`    | Body copy, navigation links                  | Inter 400/500    |
| `--font-mono`    | Eyebrows, captions, meta labels, footer note | JetBrains Mono 500 |

Display headings: tight tracking (`-0.02em` to `-0.04em`), line-height ≤ 1.1. Body: line-height 1.65, 17px base. Eyebrows: uppercase, mono, `0.12em` tracking.

Use `<em>` for italic accent emphasis inside display headings — Fraunces's italics carry meaning here.

## Spacing rhythm

Vertical section padding: **160px** desktop (`py-40`). Inter-element gaps inside a section: **96px** (`mb-24`) between head and body, **48px** within bodies, **32px** for tight clusters. Horizontal padding: **32px** (`px-8`) outside, content max-widths **1100px** or **1280px**.

Borders are 1px hairlines in `--border`. Buttons have **2px** border-radius — almost square. No drop shadows.

## Voice

Copy should sound like a competent human, not a chatbot. Reference points from the existing homepage:

- **Confident, dry, slightly contrarian**. "Three things, done well — not twenty things, done passably."
- **Specific over abstract**. "$1,500" not "affordable pricing." "2–3 weeks" not "fast turnaround."
- **Honest about what we are**. "Concepts · not live sites." "Built by us, for us — naturally."
- **"We," not "I."** Even if it's a small team.
- **No agency clichés**: synergy, ecosystem, solutions, leverage, unlock, supercharge.
- **No emoji** in copy unless explicitly requested.
- **Anti-jargon**: trades and small business owners read this. "Click-to-call" is fine; "omnichannel CX" is not.
- **Honest about being new**: when we don't have a real case study, say "concept" — don't fake it.

## Layout patterns

- **Eyebrow + heading row**: numbered eyebrow (`02 / Services`) above a section heading, often in a two-column grid where the eyebrow takes the narrow column.
- **Numbered lists**: services, pricing, process all use mono section numbers (`01`, `02`...).
- **Reveal animation**: any major element fades up on scroll — add `className="reveal"` and it works (the `RevealObserver` in layout picks it up).
- **Sticky mobile CTA**: bottom-fixed "Book a discovery call" button visible only below 768px width.

## Anti-patterns

Do not introduce, without checking first:

- A second accent color, or any chromatic tint outside the palette above
- Rounded buttons or large border-radius
- Drop shadows, glassmorphism, neumorphism
- Stock-photo hero imagery
- Marketing-speak verbs (unlock, supercharge, transform)
- Carousel/slider components
- Modals or popups
