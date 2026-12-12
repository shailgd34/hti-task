# HTI One — Assets & Licensing Manifest

All external media assets are stored locally inside `public/assets/` so the site renders reliably offline/in Figma captures without hotlinking unstable third-party URLs.

---

## 1. Editorial Photography (`public/assets/images/`)

| Local File | Subject & Intended Usage | Original Source URL | Photographer | License |
| :--- | :--- | :--- | :--- | :--- |
| `herobanner.png` | Ultra-wide `2400 × 800` straight-on HTI One unified SaaS dashboard mockup placed directly underneath the centered hero headline. | Project-generated bespoke UI dashboard asset | HTI One Design System (Project Original) | Project Original |
| `hero-workplace.jpg` | Indian professional working thoughtfully on a laptop at a clean modern desk (acquired for editorial workplace context). | https://www.pexels.com/photo/photo-of-woman-working-at-the-office-8837770/ | Yan Krukau | Pexels License (Free for personal & commercial use; no attribution required) |
| `trust-company.jpg` | Two Indian business operations leads collaborating over notes and a laptop in soft morning daylight (used in v2 Trust & Company Information). | Project-generated bespoke editorial business photograph (`generate_image`) | HTI One Design System (Project Original) | Project Original |
| `solutions-team.jpg` | `4:3` editorial photograph of three Indian professionals collaborating around a laptop in natural daylight (used in v2 Solutions Mega Menu). | Project-generated bespoke editorial business photograph (`generate_image`) | HTI One Design System (Project Original) | Project Original |
| `audience-staffing.jpg` | Recruitment professionals reviewing printed candidate files together; used in the *Staffing & recruitment agencies* audience tab. | https://www.pexels.com/photo/woman-in-a-blazer-holding-white-printer-paper-7580635/ | RDNE Stock project | Pexels License (Free for personal & commercial use; no attribution required) |
| `audience-hr.jpg` | Two Indian HR colleagues collaborating across a wooden desk with a laptop; used in the *HR teams in growing businesses* audience tab. | https://www.pexels.com/photo/happy-indian-partners-talking-while-working-on-project-using-laptop-4308104/ | Ketut Subiyanto | Pexels License (Free for personal & commercial use; no attribution required) |
| `audience-support.jpg` | Customer support and voice executives wearing boom-mic headsets at an office workstation; used in the *Customer support, BPO & sales teams* audience tab. | https://www.pexels.com/photo/man-and-woman-wearing-headphones-while-working-in-the-office-8867628/ | Yan Krukau | Pexels License (Free for personal & commercial use; no attribution required) |
| `avatar-neha.jpg`, `avatar-rohan.jpg`, `avatar-tanya.jpg` | `160 × 160` portrait crops derived from the local Pexels workplace photographs above for realistic Indian candidate avatars in Section 2 & Section 3. | Derived from Pexels 8837770 & 4308104 | Yan Krukau / Ketut Subiyanto | Pexels License |

---

## 2. Custom Geometric Icons & Brand Graphics (`public/assets/icons/` & `public/assets/graphics/`)

| Local File | Description & Intended Usage | Author & License |
| :--- | :--- | :--- |
| `icons/htione-mark.svg` | Custom geometric 5-module hub emblem for HTI One navigation & footer. | Custom HTI One SVG (Project Original) |
| `icons/hrveda.svg` | Bespoke vector mark representing structured candidate profiles & AI screening alignment. | Custom HTI One SVG (Project Original) |
| `icons/hticall.svg` | Bespoke vector mark representing acoustic telephony ring & voice waveform. | Custom HTI One SVG (Project Original) |
| `icons/htichat.svg` | Bespoke vector mark representing unified WhatsApp & web chat threads. | Custom HTI One SVG (Project Original) |
| `icons/htiomni.svg` | Bespoke vector mark representing omnichannel campaign routing hub. | Custom HTI One SVG (Project Original) |
| `icons/hticrm.svg` | Bespoke vector mark representing stepped CRM pipeline stages. | Custom HTI One SVG (Project Original) |
| `graphics/convergence-emblem.svg` | Abstract architectural diagram depicting five modules converging into one unified HTI One workspace in the final CTA section. | Custom HTI One SVG (Project Original) |

---

## 3. UI Icon Library & Motion Assets (`public/assets/animations/`)

| Asset / Package | Usage | Source & License |
| :--- | :--- | :--- |
| `@phosphor-icons/react` | Crisp UI micro-icons across navigation, product UIs, and workflow controls. | Phosphor Icons (MIT License) |
| `src/app/fonts/GeneralSans-*.woff2` | Self-hosted General Sans font family (`400`, `500`, `600`, `700`) for headings and UI body typography. | Indian Type Foundry / Fontshare (Free for Personal & Commercial Use) |
| `animations/voice-waveform.json` | Subtle animated 5-bar acoustic waveform in `#D4F478` lime for HTICall AI voice screening playback. | Custom Lottie JSON authored to HTI One color tokens (Project Original) |


---

## 4. Client Logos & Reference Webfonts (`public/assets/clients/` & `public/assets/fonts/`)

| Local File | Description & Intended Usage | Original Source URL | License / Attribution |
| :--- | :--- | :--- | :--- |
| `clients/vectramind.svg`, `clients/broadnet.svg`, `clients/zen.svg`, `clients/aurigene.svg`, `clients/cell.svg`, `clients/aadishesh.png` | Official client logos publicly featured by High Tech Infosystems Pvt. Ltd. (`htinfosystems.com`), used in the landing page marquee (`BrandMarqueeAx`). | https://htinfosystems.com/ (`https://htinfosystems.com/assets/Scaling/*`) | High Tech Infosystems Pvt. Ltd. published client showcase |
| `fonts/inter-display-{400,500,700}.woff2`, `fonts/inter-{400,500,600,700,900}.woff2` | Local `Inter Display` and `Inter` webfonts matching the visual typography scale, bundled with `next/font/local`. | Inter Typeface (Rsms / SIL Open Font License 1.1) | SIL Open Font License 1.1 |
