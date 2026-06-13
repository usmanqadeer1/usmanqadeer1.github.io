# Portfolio Website — Muhammad Usman Qadeer

A minimal, technical, premium **black-and-white** single-page portfolio (Anthropic / Linear / Vercel energy), built on the existing TanStack Start stack. Long-form scrolling home page with a sticky top nav that anchor-scrolls between sections. Real content from your resume; contact links wired to the ones you provided; your headshot integrated in the About section.

## Design language
- **Palette:** strict monochrome — near-black, pure white, layered grays. No color accents.
- **Typography:** distinctive pairing — a technical/grotesk display face (Space Grotesk) for headlines + clean sans (Inter / DM Sans) for body. Mono font (JetBrains Mono) for tech tags, labels, and counters to reinforce the engineering feel.
- **Motion:** framer-motion for scroll reveals, an animated neural-network node/pathway canvas in the hero, and animated number counters (count-up on scroll into view).
- **Feel:** generous negative space, hairline borders, small uppercase mono section labels, large confident headlines, grid-based cards with subtle hover states.

## Headshot treatment
- Your uploaded photo (`me.png`) hosted as a Lovable asset.
- Displayed in the **About** section with a **grayscale/duotone filter** to stay on-palette (subtle color-on-hover optional), framed with a hairline border and soft shadow.

## Sections (in order)
1. **Sticky nav** — monogram/name left, anchor links (Work, Expertise, Research, About, Contact), "Let's Connect" button.
2. **Hero** — animated neural-network background canvas; headline "Building Intelligent Systems That Think, Reason, and Act."; subhead + supporting text; primary CTA "View My Work", secondary "Let's Connect".
3. **About** — "Engineering Intelligence Into Real Products." + bio; **grayscale headshot** alongside the text; full AI lifecycle (Research, Architecture, Development, Deployment, Optimization) as mono chips.
4. **Expertise** — "Areas of Expertise" — 5 cards: Agentic AI, Voice AI, LLM Engineering, RAG Systems, AI Infrastructure, each with description + topic tags.
5. **Selected Projects** — 4 featured project cards with description + tech tags (Real-Time Voice AI Calling Agent, Multi-Agent Customer Support, Enterprise RAG Platform, AI Workflow Automation), aligned with resume projects.
6. **Technical Stack** — grouped tag clusters: Languages, AI Frameworks, AI Models, Backend, Infrastructure.
7. **Approach / Philosophy** — "My Approach" with reasoning/memory/planning/execution/scalability/reliability pillars.
8. **Statistics** — animated counters (values below).
9. **Research & Publications** — headline + intro, featured publication card (Spatio-temporal Crop Classification, ICIP 2021) with authors/year/summary/key contributions/research areas + "View Paper" & "Google Scholar Profile" buttons; second publication (Wireless Mesh Network, RAEE 2019) listed; Research Interests list; Publications metrics counters; Academic Journey note.
10. **Testimonials** — elegant empty-state cards ("Coming soon") ready to fill later.
11. **Blog** — "Thoughts on AI Engineering" — placeholder cards with the listed topics, marked coming soon.
12. **Contact** — "Let's Build Something Intelligent." + buttons: LinkedIn, GitHub, Email, Resume.
13. **Footer** — name, "AI Engineer", tagline, social links.

## Real data being used
**Contact links:**
- Email: usmanqadeer@yahoo.com
- LinkedIn: https://linkedin.com/in/eemuq
- GitHub: https://github.com/usmanqadeer1
- Google Scholar: https://scholar.google.com/citations?user=6noGwcoAAAAJ&hl=en
- Resume: your uploaded PDF, hosted as a Lovable asset and linked from the "Resume" button.

**Stat counters** (sensible defaults from your resume — easy to tweak after):
- Years Building Software: 7+
- AI Systems Developed: 25+
- Voice AI Projects: 6+
- LLM Applications Built: 15+
- Production Deployments: 20+
- Open Source Contributions: 30+

**Publications metrics** (placeholders — tell me exact citation count and I'll set it):
- Google Scholar Citations: 40+ (placeholder)
- Published Research Papers: 2
- Research Projects: 6+
- Conference Contributions: 2
- Research Collaborations: 4+

## Technical details
- **Stack:** existing TanStack Start + Tailwind v4. No backend needed — fully static, no Lovable Cloud.
- **Routing:** single home route (`src/routes/index.tsx`) composed of section components in `src/components/portfolio/*`; in-page hash anchors for nav. Update root `head()` + index `head()` with real SEO title/description, OG tags, single H1.
- **Fonts:** loaded via `<link>` in `__root.tsx` head; registered as `--font-*` tokens in `src/styles.css` `@theme`.
- **Design tokens:** redefine the monochrome palette in `src/styles.css` (`:root` + `.dark`) using oklch; remove the placeholder. No hardcoded color classes in components.
- **Animations:** `framer-motion` (add via bun); a lightweight custom canvas component for the neural-network hero; an intersection-observer-driven count-up hook for counters.
- **Assets:** create `lovable-assets` pointers from the uploaded headshot (`me.png`) and resume PDF.
- **Accessibility/SEO:** semantic landmarks, alt text on the headshot, responsive across breakpoints.

## Decisions I made (flag if you want changes)
- Headshot rendered in grayscale to stay true to black-and-white; say the word if you'd prefer full color.
- Blog & Testimonials ship as polished "coming soon" placeholders, not omitted.
- Stat/citation numbers are editable defaults; give me exact figures anytime and I'll update.