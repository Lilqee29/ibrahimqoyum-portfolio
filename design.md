# Design — Ibrahim Qoyum Portfolio

## Colors

**Primary**
| Name | Hex | Use |
|---|---|---|
| Burgundy | `#800020` | Primary brand color, buttons, nav accents |
| Cream | `#FFFDD0` | Background, card fill |

**Accent (use sparingly — for important stuff only)**
| Name | Hex | Use |
|---|---|---|
| Racing Gold | `#D4AF37` | Highlights, CTAs, particle cursor secondary color |
| Neon Amber | `#FF9F1C` | Hover glow, active nav state — the "not black, AI feeling" pop color |
| Soft Rose | `#E8B4B8` | Hover states, subtle backgrounds |

**Neutral**
| Name | Hex | Use |
|---|---|---|
| Off-White | `#FAF9F6` | Section backgrounds |
| Deep Wine | `#4A0012` | Body text on light backgrounds |

No pure black anywhere. Neon amber is a pop color only — never a full background.

## Typography
- **Headers:** Playfair Display, weight 700, 48–72px hero / 32–40px section
- **Body:** Helvetica Neue, weight 400 (body) / 500 (labels, buttons), 16–18px
- **Scribble accent:** Caveat or Kalam, weight 400 — Pidgin asides, blog reactions, handwritten-style notes near F1 cards. Used alone, never paired with the other two fonts on one element.
- Max 2 fonts per screen. Body text stays Helvetica even in French/Pidgin copy — voice changes, font doesn't.

## Components

**Glass Card (F1 Card)**
- Background `rgba(255, 253, 208, 0.1)`, border `1px solid rgba(128, 0, 32, 0.2)`, blur 10px, shadow `0 8px 32px rgba(0,0,0,0.1)`
- Enters on scroll with fast slide + blur-to-focus; tilts 2–3° on hover like cornering
- Contains: looping muted video preview, title (Playfair), category tag, hover overlay

**Particle Cursor**
- Trails cursor site-wide; color shifts burgundy → racing gold near CTAs
- 30–60 particles, canvas-based; off on touch devices (static hover-glow instead, if anything)

**Circle GSAP Reveal**
- Works page project media starts masked in a small circle, expands to fill frame on scroll — pair with ScrollTrigger `scrub` for a connected feel

**Navigation Icon**
- 24×24, curved/rounded strokes, 2px weight, burgundy → neon amber on active/hover
- Vertical hidden strip, slides in on hover-intent/scroll-pause; selecting a page triggers a small "engage" pulse before transition

**Button**
- Burgundy → neon amber on hover, cream text, 8px radius, scale 1.05 + soft glow on hover

**Blog Post Card**
- Cover image/still, Playfair title, Pidgin-voiced excerpt, color-coded category tag
- Reaction row: 🔥 💡 🤝 (tap, no login/comments needed)
- Lifts + deepens shadow on hover

## Layout
- Grid: max-width 1200px, 24px gutter, 12 columns
- Spacing: 80px section / 32px component / 16px element
- Breakpoints: mobile < 768px, tablet 768–1024px, desktop > 1024px
- Nav on mobile: hidden-vertical concept doesn't work with no cursor — swap for a small curved icon in a corner that expands the nav on tap, keeping the same curved icon language

## Page Flow
1. **Home** — hero → skills reveal → CTA to Works
2. **Works** — filter bar → F1 glass card grid (2 col desktop / 1 col mobile) → circle reveal per card
3. **Services** — package breakdown → before/after → Cal.com booking
4. **Blog + Contact** — blog intro/about at top → mood-board post grid → contact form footer
