# Architecture — Ibrahim Qoyum Portfolio

## Stack
- **Framework:** Next.js 14+ (App Router, TypeScript, Tailwind CSS)
- **Animation:** GSAP + ScrollTrigger (circle reveals, particle cursor, page transitions)
- **Smooth scroll:** Lenis
- **Booking:** Cal.com embed (Services page)
- **Blog:** Markdown files with frontmatter, rendered via `next-mdx-remote`
- **Deployment:** Vercel (auto-deploy from GitHub)
- **Version Control:** GitHub

## Page/Route Structure (App Router)
```
app/
├── page.tsx              → Home
├── works/
│   └── page.tsx          → Works
├── services/
│   └── page.tsx          → Services
└── blog/
    ├── page.tsx          → Blog + Contact
    └── [slug]/
        └── page.tsx      → Individual blog post
```

4 top-level routes only. Blog posts are sub-routes of /blog — keeps the "4 pages" rule intact.

## Component Breakdown
```
components/
├── layout/
│   ├── Nav.tsx              → Gamified vertical sidebar
│   ├── Footer.tsx           → Footer with social links
│   └── PageTransition.tsx   → Fast fade/blur transitions
├── home/
│   ├── Hero.tsx             → Animated hero with name reveal
│   └── SkillsReveal.tsx     → Web/Video/AI icons, scroll-triggered
├── works/
│   ├── WorkCard.tsx         → F1 glass card
│   ├── CircleReveal.tsx     → Circle GSAP reveal wrapper
│   └── FilterBar.tsx        → Category filter (Web/Video/AI/Branding)
├── services/
│   ├── ServicePackage.tsx   → €1,000 package breakdown
│   └── BookingEmbed.tsx     → Cal.com embed
├── blog/
│   ├── BlogCard.tsx         → Mood-board style post card
│   ├── BlogPost.tsx         → Individual post render
│   └── Reactions.tsx        → 🔥 💡 🤝 reaction row
├── contact/
│   └── ContactForm.tsx      → Simple contact form
└── shared/
    ├── ParticleCursor.tsx   → Global particle cursor
    ├── GlassCard.tsx        → Reusable glass effect wrapper
    └── Button.tsx           → Burgundy → Neon Amber button
```

## Content Sources
```
content/
├── blog/                    → One .mdx file per post
│   ├── first-post.mdx
│   ├── second-post.mdx
│   └── third-post.mdx
├── projects.json            → Project data (title, category, video, description)
└── services.json            → Package details, pricing
```

## Design System
- **Colors:** Burgundy (#800020), Cream (#FFFDD0), Racing Gold (#D4AF37), Neon Amber (#FF9F1C), Soft Rose (#E8B4B8), Off-White (#FAF9F6), Deep Wine (#4A0012)
- **Fonts:** Playfair Display (headers), Helvetica Neue (body), Caveat (scribble accent)
- **Rules:** No pure black, max 2 fonts per screen, glass cards use 10-15% opacity + blur

## Performance Constraints
- Particle cursor: canvas-based, 30-60 particles max, disabled on touch devices
- Glass blur: test on mid-range Android, have flat-fill fallback
- Respect `prefers-reduced-motion`: disable particle cursor + reduce GSAP distances
- Videos: muted, lazy-loaded, compressed — only autoplay the one in viewport
- Lenis: graceful fallback to native scroll if `prefers-reduced-motion`

## Environment Variables
```
NEXT_PUBLIC_CAL_URL=your-cal-url
NEXT_PUBLIC_SITE_URL=https://ibrahimqoyum.com
```

## Build Order
1. Layout shell + Nav (gamified nav first — shared everywhere)
2. Home page + particle cursor
3. Works page + circle reveal + F1 cards
4. Services page + Cal.com embed
5. Blog + Contact page (markdown system)
6. SEO + performance polish
7. Deploy to Vercel
