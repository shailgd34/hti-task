# HTI One — UI Design & Content Guidelines (Electric Indigo Visual System)

## 1. Scope and Reference Standard

These guidelines document the active HTI One visual system updated to the **Electric Indigo and Lavender** brand identity while preserving the Axnix & Aveno-inspired layout geometry, typography, and motion choreography across `1440px`, `768px`, and `390px`.

## 2. Colour System & Semantic Tokens

| Role | CSS Variable | Value | Usage |
|---|---|---|---|
| Background | `--background` | `#F8FAFC` | Main light page canvas |
| Secondary Background | `--background-secondary` | `#F5F5F7` | Subtle tab tracks & secondary neutral surfaces |
| Surface | `--surface` | `#FFFFFF` | Cards, mega menus, secondary pill CTA |
| Dark Section | `--dark-background` | `#0D0D14` | Dark ecosystem contrast section |
| Dark Surface | `--dark-surface` | `#181825` | Featured pricing card, dark tiles |
| Brand Primary | `--brand-primary` | `#635BFF` | Primary brand accent, active controls, workflow nodes, indicators |
| Brand Hover / AA FG | `--brand-hover` | `#4F46E5` | Accessible Indigo foreground on light surfaces (`>= 4.5:1` WCAG AA) |
| Brand Light | `--brand-light` | `#E8E5FF` | Active menu highlights, sidebar/tab pills, badges |
| Brand Glow | `--brand-glow` | `#818CF8` | Ambient hero lighting, beams, SVG chart gradients |
| Brand Lavender | `--brand-lavender` | `#C4B5FD` | Soft lavender highlights & gradient stops |
| Primary Button | `--button-primary` | `#111111` | Header CTA, Hero primary CTA |
| Primary Hover | `--button-primary-hover` | `#27272A` | Primary button hover state |
| Heading | `--foreground` | `#131225` | Headlines, product titles, primary nav text |
| Body Text | `--text-secondary` | `#52525B` | Hero & UI descriptions |
| Muted Text | `--text-muted` | `#71717A` | Secondary labels & metadata |
| Border | `--border` | `#E4E4E7` | Hairline dividers & control borders |
| Hero Gradient | `--gradient-hero` | `radial-gradient(ellipse at 85% 5%, #818CF8 0%, #C4B5FD 40%, #F8FAFC 85%)` | Hero luminous ambient field |
| Product Gradient | `--gradient-product` | `linear-gradient(145deg, #F5F3FF 0%, #C4B5FD 55%, #818CF8 100%)` | Five product visual backdrops |
| Dark Ecosystem Gradient | `--gradient-dark` | `radial-gradient(ellipse at 50% 0%, #312E81 0%, #181825 45%, #0D0D14 85%)` | Dark integrations showcase |
| Final CTA Gradient | `--gradient-cta` | `linear-gradient(115deg, #FFFFFF 0%, #E8E5FF 35%, #C4B5FD 65%, #818CF8 100%)` | Bottom conversion banner |

## 3. Typography (Extracted from Axnix)

- **Font Family**: `Inter` (closest Google Fonts equivalent to rendered `"Inter Display"` / `"Inter"`).
- **Hero H1**: `64px` desktop (`48px` tablet, `38px` mobile), weight `500`, `line-height: 1.0`, `letter-spacing: -0.03em`.
- **Section H2**: `48px`, weight `500`, `line-height: 1.2` (`57.6px`), `letter-spacing: -0.02em`.
- **Nav Links & Pill Buttons**: `16px`, weight `500`, `line-height: 1.4` (`22.4px`), `letter-spacing: -0.02em`.
- **Eyebrow Badge**: `14px`, weight `500`, `letter-spacing: -0.02em`, `bg-white` pill with `#635BFF` indicator dot.

## 4. Layout & Button Specifications

- **Desktop Content Width**: `1140px` (`max-w-[1140px] mx-auto px-5 md:px-8`).
- **Header Height**: `80px` desktop / `76px`–`84px` mobile & tablet.
- **Button Radius**: `30px` full pill on desktop (`Start free`, `Book a demo`), minimum `44px` interactive height on touch screens (`46px` hero CTAs, `40px` desktop header CTA).
- **Mobile Menu Toggle**: `44×44px` black rounded-square (`rounded-[10px]`, `#000000`) button matching Axnix mobile navigation.

## 5. Approved Product Copy

| Product | Approved Description |
|---|---|
| HRVeda | Recruitment and candidate management. |
| HTICall | Business calling and AI voice agents. |
| HTIChat | WhatsApp and website conversations. |
| HTIOmni | Multichannel messaging and campaigns. |
| HTICRM | Contacts, leads and sales pipeline. |

## 6. Solutions Audiences

- Staffing and recruitment agencies
- HR teams
- Customer support teams
- Sales and operations teams

## 7. Content & Asset Integrity Rules

- No fake revenue charts, invented KPI percentages, partner Logoipsum placeholders, or fabricated testimonials.
- Real production screenshots for the five HTI One apps are currently unavailable in the repository; the hero presents an editable React conceptual workspace preview clearly representing capabilities supported by the brief.
- Respect `prefers-reduced-motion`, clean up GSAP ScrollTrigger timelines via `useGSAP`, and never block hero readability or button interaction during entrance animations.
