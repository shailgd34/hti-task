/**
 * HTI One — Design System Tokens (Sunset Orange & Black)
 * CSS variable mappings aligned to --brand-*, --background, --surface, --foreground, --text-*, --border, and --gradient-*.
 */

export const primitiveColorsV2 = {
  primary: {
    50: "#FFF5ED",
    100: "#FFE8D6",
    200: "#FFD1B3",
    300: "#FFB88E",
    400: "#FF9F68",
    500: "#FF854F",
    600: "#FF6B35",
    700: "#EA580C",
    800: "#C2410C",
    900: "#7C2D12",
  },
  neutral: {
    background: "#FAFAFA",
    backgroundSecondary: "#F4F4F5",
    card: "#FFFFFF",
    heading: "#111111",
    body: "#525252",
    muted: "#737373",
    border: "#E5E5E5",
    buttonPrimary: "#111111",
    buttonPrimaryHover: "#262626",
    darkSection: "#0D0D0D",
    darkSurface: "#171717",
    white: "#FFFFFF",
  },
  gradient: {
    hero: "radial-gradient(ellipse at 85% 5%, #FF9F68 0%, #FFD1B3 40%, #FAFAFA 85%)",
    product: "linear-gradient(145deg, #FFF5ED 0%, #FFD1B3 55%, #FF9F68 100%)",
    dark: "radial-gradient(ellipse at 50% 0%, #431407 0%, #171717 45%, #0D0D0D 85%)",
    cta: "linear-gradient(115deg, #FFFFFF 0%, #FFF5ED 35%, #FFD1B3 65%, #FF9F68 100%)",
  },
} as const;

export const semanticColorsV2 = {
  brand: {
    primary: "#FF6B35",
    hover: "#C2410C",
    light: "#FFF5ED",
    glow: "#FF9F68",
    peach: "#FFD1B3",
    subtle: "#FFF5ED",
    deep: "#7C2D12",
  },
  background: {
    page: "#FAFAFA",
    surface: "#FFFFFF",
    secondary: "#F4F4F5",
    dark: "#0D0D0D",
    darkSurface: "#171717",
  },
  text: {
    heading: "#111111",
    body: "#525252",
    muted: "#737373",
    inverse: "#FFFFFF",
    link: "#C2410C",
  },
  border: {
    default: "#E5E5E5",
    hover: "#FFD1B3",
    focus: "#FF6B35",
  },
  action: {
    primary: "#111111",
    primaryHover: "#262626",
    primaryText: "#FFFFFF",
  },
  status: {
    success: "#16A34A",
    successBackground: "#DCFCE7",
    warning: "#D97706",
    warningBackground: "#FEF3C7",
    error: "#DC2626",
    errorBackground: "#FEE2E2",
  },
} as const;

export type ProductIdV2 = "hrveda" | "hticall" | "htichat" | "htiomni" | "hticrm";

export interface ProductSpecV2 {
  id: ProductIdV2;
  name: string;
  category: string;
  shortLabel: string;
  summary: string;
  accent: string;
  background: string;
  foreground: string;
  highlights: readonly string[];
  megaLinks: readonly string[];
}

export const PRODUCTS_V2: readonly ProductSpecV2[] = [
  {
    id: "hrveda",
    name: "HRVeda",
    category: "Recruitment",
    shortLabel: "Recruitment & AI screening",
    summary:
      "Manage job openings, track applicants, screen resumes with AI assistance, and collaborate via client and vendor portals.",
    accent: "#FF6B35",
    background: "#FFF5ED",
    foreground: "#C2410C",
    highlights: [
      "Job posting & applicant tracking",
      "AI-assisted resume screening",
      "Client and vendor portals",
    ],
    megaLinks: ["Job Openings", "AI Resume Screening", "Client & Vendor Portals"],
  },
  {
    id: "hticall",
    name: "HTICall",
    category: "Business Communication",
    shortLabel: "Business calls & AI voice",
    summary:
      "Manage inbound and outbound business calls, store recordings, and run AI voice agents for first-round candidate screening.",
    accent: "#FF6B35",
    background: "#FFF5ED",
    foreground: "#C2410C",
    highlights: [
      "Business calling & recordings",
      "AI voice screening agents",
      "Call logs synced to candidate profiles",
    ],
    megaLinks: ["Business Calling", "Call Recording", "AI Voice Agents"],
  },
  {
    id: "htichat",
    name: "HTIChat",
    category: "Customer Conversations",
    shortLabel: "WhatsApp & web chat inbox",
    summary:
      "Unify WhatsApp Business messages and website chat inside one shared inbox with AI-assisted reply suggestions.",
    accent: "#FF9F68",
    background: "#FFF5ED",
    foreground: "#C2410C",
    highlights: [
      "WhatsApp & website chat in one inbox",
      "AI-assisted response drafts",
      "Shared team assignment & notes",
    ],
    megaLinks: ["Shared Inbox", "WhatsApp Integration", "AI Reply Assistant"],
  },
  {
    id: "htiomni",
    name: "HTIOmni",
    category: "Multichannel Campaigns",
    shortLabel: "Journeys across 4 channels",
    summary:
      "Design multichannel campaigns and automated customer journeys across WhatsApp, SMS, email, and app notifications.",
    accent: "#FF6B35",
    background: "#FFF5ED",
    foreground: "#9A3412",
    highlights: [
      "WhatsApp, SMS, email & push",
      "Visual customer journey builder",
      "Wait rules & channel fallbacks",
    ],
    megaLinks: ["Journey Builder", "WhatsApp Campaigns", "SMS & Email Flows"],
  },
  {
    id: "hticrm",
    name: "HTICRM",
    category: "Customer Management",
    shortLabel: "Contacts & sales pipelines",
    summary:
      "Organise customer records, qualify inbound leads, manage visual sales pipelines, and schedule timely follow-ups.",
    accent: "#FF9F68",
    background: "#FFF5ED",
    foreground: "#C2410C",
    highlights: [
      "Centralised contacts & accounts",
      "Visual lead & deal pipelines",
      "Scheduled follow-up reminders",
    ],
    megaLinks: ["Contacts Directory", "Sales Pipelines", "Follow-up Tasks"],
  },
] as const;

export const SOLUTIONS_AUDIENCES_V2 = [
  {
    id: "staffing",
    label: "Staffing agencies",
    shortDesc:
      "Manage client requirements, high-volume applicants, and candidate screening in one place.",
    products: ["HRVeda", "HTICall", "HTIChat"],
  },
  {
    id: "hr",
    label: "HR teams",
    shortDesc:
      "Streamline job openings, screening calls, and interview invites with a lean team.",
    products: ["HRVeda", "HTICall", "HTIOmni"],
  },
  {
    id: "support",
    label: "Customer support teams",
    shortDesc:
      "Unify business calling, WhatsApp chats, and AI-assisted responses inside one shared workspace.",
    products: ["HTICall", "HTIChat", "HTICRM"],
  },
  {
    id: "sales",
    label: "Sales and operations teams",
    shortDesc:
      "Track leads, run multichannel follow-up journeys, and manage customer records smoothly.",
    products: ["HTICRM", "HTIOmni", "HTICall"],
  },
] as const;
