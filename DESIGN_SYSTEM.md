# HTI One Design System

Specification for the HTI One B2B SaaS marketing site and design-to-Figma system.  
Target audience: Indian small and medium-sized businesses (5–500 employees).  
Product suite: **HRVeda**, **HTICall**, **HTIChat**, **HTIOmni**, and **HTICRM**.

---

## 1. Colour System

Visual allocation across pages targets **~70% light neutral backgrounds**, **~20% forest green**, and **~10% controlled accent & semantic colours**. Purple, indigo, and decorative gradients are strictly prohibited.

| Token | CSS Variable | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary Forest | `--hti-forest` | `#12372A` | Primary brand surface, dark section bands, active navigation, secondary product frames |
| Deep Forest | `--hti-deep-forest` | `#0B241B` | High-contrast ink on lime CTAs, dark console frames, bottom conversion band |
| Forest Border | `--hti-forest-border` | `#1F493A` | 1px dividers and card borders on forest backgrounds |
| Forest Elevated | `--hti-forest-surface-elevated` | `#174334` | Card and secondary button surfaces inside forest sections |
| Accent Lime | `--hti-lime` | `#D4F478` | Primary CTA (`Start free`), active AI workflow highlights, key status dots |
| Accent Hover | `--hti-lime-hover` | `#C5E765` | Hover state for lime CTA controls |
| Main Background | `--hti-bg-main` | `#F6F7F2` | Primary page canvas (warm neutral off-white) |
| White Surface | `--hti-bg-white` | `#FFFFFF` | Elevated cards, dashboard shells, input fields |
| Secondary Surface | `--hti-bg-secondary` | `#EDF1E8` | Subtle alternating sections, icon tiles, muted containers |
| Primary Text | `--hti-text-primary` | `#18241D` | Headings and high-emphasis body copy on light backgrounds |
| Secondary Text | `--hti-text-secondary` | `#59665E` | Supporting descriptions, captions, metadata |
| Border | `--hti-border` | `#DFE5DC` | Default 1px card, input, and divider hairlines |
| Border Strong | `--hti-border-strong` | `#C7D0C3` | Hover borders and structural placeholder outlines |
| Success | `--hti-success` | `#247A4D` | Synced states, positive validation, uptime status |
| Warning | `--hti-warning` | `#B7791F` | Queue warnings and threshold alerts |
| Error | `--hti-error` | `#B42318` | Form validation errors and failed states |

---

## 2. Typography System

- **Headings & UI**: `General Sans` (`--font-general-sans`, self-hosted via `next/font/local`, weights `400`, `500`, `600`, `700`; refined editorial heading weight `500`)
- **Editorial Serif Accent**: `Newsreader` (`--font-newsreader`, italic `400` used for the Hero focal phrase)

| Scale Role | CSS Class | Desktop (`>= 768px`) | Mobile (`390px` frame) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Display | `.type-display` | `72px` | `42px` | `500` | `1.08` (desktop) / `1.1` (mobile) | `-0.045em` / `-0.035em` |
| H1 | `.type-h1` | `64px` | `40px` | `500` | `1.1` / `1.12` | `-0.035em` / `-0.03em` |
| H2 | `.type-h2` | `48px` | `32px` | `500` | `1.15` / `1.18` | `-0.03em` / `-0.025em` |
| H3 | `.type-h3` | `28px` | `24px` | `500` | `1.3` / `1.28` | `-0.02em` / `-0.015em` |
| H4 | `.type-h4` | `20px` | `18px` | `500` | `1.35` | `-0.01em` |
| Large Body | `.type-body-lg` | `18px` | `17px` | `400` | `1.65` | `0` |
| Regular Body | `.type-body` | `16px` | `16px` | `400` | `1.6` | `0` |
| Small Text | `.type-small` | `14px` | `14px` | `400` | `1.5` | `0` |
| Eyebrow | `.type-eyebrow` | `12px` | `12px` | `600` | `1.4` | `0.08em` (uppercase) |

---

## 3. Responsive Layout & Spacing System

Built on an **8-point spacing grid** with **4px** increments for compact UI details.

### Reference Frames & Grids
- **Desktop Reference Frame**: `1440px`
  - Max content width: `1240px` (`Container`)
  - Grid: `12 columns`, `24px` gutter
  - Section vertical rhythm: `112px–128px` (`120px` default via `py-28 lg:py-[120px]`)
- **Mobile Reference Frame**: `390px`
  - Horizontal padding: `20px` (`px-5`)
  - Grid: `4 columns`, `16px` gutter
  - Section vertical rhythm: `64px–80px` (`py-16` / `py-20`)

### Radius & Elevation
- **Buttons & Inputs**: `10px` radius (`8–12px` spec), `min-height: 48px`
- **Status Badges & Eyebrow Frames**: `6px` radius (avoiding pill-shaped clutter)
- **Product Cards**: `16px` radius, `1px` border (`#DFE5DC`)
- **Dashboard & Feature Containers**: `20px–24px` radius, controlled ambient shadows (`--hti-shadow-sm` / `--hti-shadow-md`)

---

## 4. Reusable Component Library (`src/components/ui/`)

| Component | File | Purpose & Key Props |
| :--- | :--- | :--- |
| `Button` | `Button.tsx` | Primary (`#D4F478`), Secondary, Secondary-Dark, Forest, and Ghost buttons; supports `href`, `size`, `leftIcon`, `rightIcon`, `48px+` height |
| `TextLink` | `TextLink.tsx` | Editorial inline/standalone links with optional animated arrow (`withArrow`, `tone`, `underline`) |
| `Eyebrow` | `Typography.tsx` | 12px uppercase tracked label with optional square dot or border frame |
| `SectionHeading` | `Typography.tsx` | Composes `Eyebrow`, `Display`/`H1`/`H2`/`H3`, description, and optional CTA slot |
| `ProductIcon` | `ProductIcon.tsx` | Pure SVG vector marks for `htione`, `hrveda`, `hticall`, `htichat`, `htiomni`, `hticrm` |
| `ProductCard` | `ProductCard.tsx` | 16px-radius card with icon, status indicator, copy, optional HTML UI preview, and link |
| `StatusIndicator` | `StatusIndicator.tsx` | 6px-radius state badge (`success`, `ai`, `warning`, `error`, `neutral`, `dark`) |
| `DashboardContainer` | `DashboardContainer.tsx` | Structured HTML console window with top chrome, optional sidebar, and workspace body |
| `WorkflowConnector` | `WorkflowConnector.tsx` | Horizontal/vertical SVG+Flex connector with optional lime AI trigger badge and pulse |
| `NavItem` | `NavItem.tsx` | Header & drawer link/dropdown trigger with light/dark surface variants |
| `Container` / `Grid` / `Section` | `Container.tsx` | 1240px wrapper, 12/4-col grid, and surface-aware section cadence |
| `InputField` | `InputField.tsx` | 48px input with label, icon slot, hint, success, and error states |
| `FadeIn` / `StaggerGroup` | `MotionPrimitives.tsx` | Reduced-motion-safe Framer Motion reveal primitives |

---

## 5. Landing Page Section Architecture (`src/components/sections/`)

Each landing page band is isolated in its own component for incremental buildout:
1. `SiteHeader.tsx` — Sticky 72px header with mobile drawer
2. `HeroSection.tsx` — Primary value proposition + console hero
3. `PlatformOverviewSection.tsx` — Unified login & shared context
4. `ProductSuiteSection.tsx` — Five-product suite breakdown
5. `WorkflowAutomationSection.tsx` — Cross-product AI automation flows
6. `AdminConsoleSection.tsx` — Centralized governance for 5–500 employee SMBs
7. `ConversionSection.tsx` — Final `Start free` / `Book a demo` band
8. `SiteFooter.tsx` — Footer links and suite index

---

## 6. Figma Compatibility Guidelines

- **Auto Layout Parity**: All sections, cards, and console panels use predictable Flexbox and CSS Grid containers without negative-margin overlaps or unanchored absolute layers.
- **Editable Text & Vector Assets**: Product marks and UI icons use crisp inline SVG / Lucide vectors; product mockups are built with live HTML elements instead of flattened images or `<canvas>`.
- **Token Traceability**: Every colour, radius, and shadow maps to explicit CSS variables in `src/app/globals.css` and TypeScript constants in `src/lib/tokens.ts`.
- **Preview Route**: Inspect all tokens and base components live at `/design-system`.
