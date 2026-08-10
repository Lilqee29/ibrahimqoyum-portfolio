# AI Rules — Ibrahim Qoyum Portfolio

Rules for the coding agent building this site. Keep it strict — the theme dies fast if these get ignored.

## Hard Rules (never break)
1. **No pure black.** Not `#000`, not `bg-black`. Deep Wine (`#4A0012`) or Burgundy (`#800020`) replace it everywhere, including code blocks, shadows-as-black, and default browser focus rings.
2. **4 top-level pages only.** Home, Works, Services, Blog+Contact. Blog posts are sub-routes, not new top-level pages.
3. **Max 2 fonts per screen.** Playfair Display (headers) + Helvetica Neue (body/UI) by default. Scribble font (Caveat/Kalam) appears alone as a small accent — never paired with the other two on the same element.
4. **Particle cursor is global, not per-page.** Mount once at the root layout. Disable entirely on touch devices — do not build a "mobile version" of it, just turn it off.
5. **Respect `prefers-reduced-motion`.** Particle cursor off, GSAP motion distances reduced, Lenis falls back to native scroll.
6. **Nav stays hidden-by-default and vertical.** Do not turn it into a standard top navbar "for simplicity" — that defeats the gamified concept. If discoverability is a concern, add a subtle persistent hint (edge glow / small tab), not a full always-visible bar.

## Style Rules
- Icons: curved/rounded strokes only, 2px stroke weight, no sharp square icon shapes
- Buttons: Burgundy → Neon Amber (`#FF9F1C`) on hover, 8px radius, scale 1.05 on hover
- Glass cards: `rgba` cream/burgundy fill at 10–15% opacity + blur — never a flat solid card background
- Voice/copy: written in the mix of English/French/Pidgin already defined in the PRD — do not "clean up" or corporate-ify copy the agent generates for buttons/CTAs

## Content Rules
- Never invent project details, testimonials, or stats — leave clearly marked placeholders (`[PROJECT NAME]`, `[RESULT STAT]`) until real content is supplied
- Blog post copy should sound like Ibrahim talking, not a generic blog-post template — short, casual, sometimes Pidgin, never "In today's fast-paced digital world..."

## Performance Rules
- Lazy-load all project preview videos; only autoplay the one in viewport
- Cap particle cursor count (30–60 particles) — do not scale it up "for effect"
- Test `backdrop-filter` glass effect on a mid-range Android device before considering a page "done"

## When Unsure
If a design decision isn't covered by the PRD, architecture doc, or this file: default to the simplest version that still fits the racing/gamified concept, and flag it for review rather than guessing on brand-critical choices (colors, fonts, page count).
