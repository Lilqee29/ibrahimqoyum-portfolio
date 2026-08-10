# PRD — Ibrahim Qoyum Portfolio

## 1. Overview
- **Name:** IBRAHIM QOYUM — Portfolio
- **Purpose:** Showcase web design, video editing, and AI/automation work; convert visitors (small business owners) into clients
- **Target audience:** Small business owners who need a website + automation, and anyone scouting for a designer/dev with personality
- **Positioning:** Not a template portfolio. Racing-inspired, gamified, warm-colored, multilingual — feels like an experience, not a resume
- **Page budget:** 4 pages, fully compact. No filler sections.

## 2. Theme Concept
**"Pit Lane" — a motorsport-inspired digital garage.**
- Burgundy + cream base (premium, warm, zero black)
- Racing cues used *functionally*, not decoratively: glass "F1 cards" for project previews, speed-blur transitions, a lap-counter-style progress indicator, checkered-flag micro-detail on hover states
- Every racing reference should reinforce speed/precision (how you work), not just look cool

## 3. Pages

### Page 1 — Home
- Animated hero: name reveal + tagline in Pidgin/English mix
- Skills reveal: web / video / AI icons, animated in on scroll
- Custom illustration: you at your desk / a "cockpit" of tools
- Particle cursor trail (see §4) active from the first scroll
- CTA → Works

### Page 2 — Works
- F1 glass cards: each project as a frosted-glass card with a looping video preview, "moving fast" motion on entry
- Circle GSAP reveal on scroll (project image/video unmasks from a circle)
- Smooth scroll (Lenis) linking cards together like laps
- Filter by category: Web / Video / AI / Branding

### Page 3 — Services
- €1,000 package breakdown (clear deliverables, not vague)
- Before/after examples
- Cal.com booking embed
- One short "why this matters" block — no long sales copy

### Page 4 — Blog + Contact
- Blog lives at the top of this page as your intro ("about me" doubles as blog header)
- Mood-board style post cards (see blog concept below)
- Categories: Tech, Video, Business, Random
- Reactions instead of comments: 🔥 "dey make sense" / 💡 "I learn something" / 🤝 "I go try am"
- Simple contact form at the bottom

## 4. Signature Interactions (the "not boring" list)
- **Particle cursor:** trailing particles follow the cursor, color-shifts between burgundy/gold depending on section — this is the one "wow" moment that should feel alive everywhere, not just on one page
- **Gamified nav:** vertical, hidden by default, slides in from the left edge on hover/scroll-intent. Curved icon shapes, not square. Selecting a page has a small "engage" animation (like a gear shift click)
- **Circle GSAP reveal:** used on Works page project cards
- **F1 glass cards:** frosted glass, subtle blur, video peeking through, tilts slightly on hover like it's cornering
- **Page transitions:** fast fade/blur, not full reloads — reinforces the "speed" theme without being gimmicky

## 5. Voice & Language
- Mix of English, French, and Pidgin — written the way you actually talk, not translated corporate copy
- Confident, casual, Nigerian swag — never try-hard, never corporate
- Sample lines:
  - Hero: "I dey build digital things wey actually work"
  - Works: "See wetin I don create"
  - Services: "You need this. I fit deliver."
  - Blog: "Wetin dey happen in my brain"
  - Footer: "Made with 🔥 in Rennes"

## 6. Tech Stack
- HTML5 / CSS3 / JavaScript (or your usual Next.js + Tailwind stack if you want it componentized)
- GSAP + ScrollTrigger — reveals, circle animation, particle cursor
- Lenis — smooth scroll
- Cal.com — booking embed
- Markdown or localStorage — blog posts (decide based on whether you want to edit posts from a CMS-lite or hand-write markdown files)

## 7. Open Decisions (fill in before build)
- [ ] How many projects on Works page (recommend 3–5)
- [ ] Hero name treatment: "IBRAHIM QOYUM" or a shorter/stylized version
- [ ] Illustration: custom SVG of you/workspace vs. icon set
- [ ] First 3 blog post topics
- [ ] Blog posts: markdown files vs. simple editor
