/**
 * HTI One Design System Tokens
 * Explicit TypeScript token definitions mirroring CSS custom properties in globals.css.
 * Designed for direct parity with Figma variables and Auto Layout specifications.
 */

export const colors = {
  brand: {
    forest: "#12372A",
    deepForest: "#0B241B",
    lime: "#D4F478",
    limeHover: "#C5E765",
  },
  surface: {
    main: "#F6F7F2",
    white: "#FFFFFF",
    secondary: "#EDF1E8",
  },
  text: {
    primary: "#18241D",
    secondary: "#59665E",
    onForest: "#F6F7F2",
    onForestMuted: "#B7C6BC",
    onLime: "#0B241B",
  },
  border: {
    default: "#DFE5DC",
    strong: "#C7D0C3",
    onForest: "#1F493A",
  },
  semantic: {
    success: "#247A4D",
    successSurface: "#E8F4ED",
    warning: "#B7791F",
    warningSurface: "#FAF3E4",
    error: "#B42318",
    errorSurface: "#FDECEC",
  },
} as const;

export const typography = {
  fonts: {
    heading: "var(--font-general-sans), sans-serif",
    body: "var(--font-general-sans), sans-serif",
    serif: "var(--font-newsreader), Georgia, serif",
  },
  scale: {
    display: {
      desktop: { size: "72px", lineHeight: "1.08", weight: "500", letterSpacing: "-0.045em" },
      mobile: { size: "42px", lineHeight: "1.1", weight: "500", letterSpacing: "-0.035em" },
    },
    h1: {
      desktop: { size: "64px", lineHeight: "1.1", weight: "500", letterSpacing: "-0.035em" },
      mobile: { size: "40px", lineHeight: "1.12", weight: "500", letterSpacing: "-0.03em" },
    },
    h2: {
      desktop: { size: "48px", lineHeight: "1.15", weight: "500", letterSpacing: "-0.03em" },
      mobile: { size: "32px", lineHeight: "1.18", weight: "500", letterSpacing: "-0.025em" },
    },
    h3: {
      desktop: { size: "28px", lineHeight: "1.3", weight: "500", letterSpacing: "-0.02em" },
      mobile: { size: "24px", lineHeight: "1.28", weight: "500", letterSpacing: "-0.015em" },
    },
    h4: {
      desktop: { size: "20px", lineHeight: "1.35", weight: "500", letterSpacing: "-0.01em" },
      mobile: { size: "18px", lineHeight: "1.35", weight: "500", letterSpacing: "-0.01em" },
    },
    bodyLg: { size: "18px", lineHeight: "1.65", weight: "400" },
    body: { size: "16px", lineHeight: "1.6", weight: "400" },
    small: { size: "14px", lineHeight: "1.5", weight: "400" },
    eyebrow: { size: "12px", lineHeight: "1.4", weight: "600", letterSpacing: "0.08em" },
  },
} as const;

export const layout = {
  desktopFrame: "1440px",
  mobileFrame: "390px",
  maxWidth: "1240px",
  grid: {
    desktopColumns: 12,
    mobileColumns: 4,
    gutter: "24px",
    mobilePaddingX: "20px",
  },
  sectionSpacing: {
    desktopMin: "112px",
    desktopMax: "128px",
    mobileMin: "64px",
    mobileMax: "80px",
  },
  radius: {
    button: "10px",
    input: "10px",
    badge: "6px",
    card: "16px",
    cardLg: "20px",
    container: "24px",
  },
  shadows: {
    xs: "0 1px 2px rgba(11, 36, 27, 0.04)",
    sm: "0 2px 8px rgba(11, 36, 27, 0.05), 0 1px 2px rgba(11, 36, 27, 0.04)",
    md: "0 12px 32px rgba(11, 36, 27, 0.06), 0 2px 6px rgba(11, 36, 27, 0.04)",
    lg: "0 24px 48px rgba(11, 36, 27, 0.08), 0 4px 12px rgba(11, 36, 27, 0.04)",
  },
} as const;

export type ProductKey = "hrveda" | "hticall" | "htichat" | "htiomni" | "hticrm";

export interface ProductMeta {
  id: ProductKey;
  name: string;
  tagline: string;
  category: string;
  description: string;
}

export const HTI_PRODUCTS: readonly ProductMeta[] = [
  {
    id: "hrveda",
    name: "HRVeda",
    tagline: "Recruitment & AI resume screening",
    category: "Talent & Hiring",
    description:
      "Automated candidate sourcing, structured resume parsing, and role-fit scoring built for high-velocity Indian SMB hiring.",
  },
  {
    id: "hticall",
    name: "HTICall",
    tagline: "Business calling, recording & AI voice agents",
    category: "Voice & Telephony",
    description:
      "Cloud telephony with call recording, instant transcripts, and multilingual AI voice agents connected to your CRM.",
  },
  {
    id: "htichat",
    name: "HTIChat",
    tagline: "WhatsApp & web chat with AI assistance",
    category: "Conversational Support",
    description:
      "Unified WhatsApp Business and web inbox with AI-assisted replies, smart routing, and complete customer context.",
  },
  {
    id: "htiomni",
    name: "HTIOmni",
    tagline: "Omnichannel campaigns & customer journeys",
    category: "Lifecycle & Automation",
    description:
      "Orchestrate automated WhatsApp, voice, SMS, and email journeys triggered directly by live pipeline and support events.",
  },
  {
    id: "hticrm",
    name: "HTICRM",
    tagline: "Contacts, leads & sales pipeline",
    category: "Revenue & Pipeline",
    description:
      "Central system of record for leads, deals, and accounts—automatically enriched by every call, chat, and campaign.",
  },
] as const;
