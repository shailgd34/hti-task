/**
 * HTI One — Design System Tokens (Electric Indigo & Lavender)
 * CSS variable mappings aligned to --brand-*, --background, --surface, --foreground, --text-*, --border, and --gradient-*.
 */

export const primitiveColorsV2 = {
  primary: {
    50: "#F5F3FF",
    100: "#E8E5FF",
    200: "#DDD6FE",
    300: "#C4B5FD",
    400: "#A78BFA",
    500: "#818CF8",
    600: "#635BFF",
    700: "#4F46E5",
    800: "#3730A3",
    900: "#312E81",
  },
  neutral: {
    background: "#F8FAFC",
    backgroundSecondary: "#F5F5F7",
    card: "#FFFFFF",
    heading: "#131225",
    body: "#52525B",
    muted: "#71717A",
    border: "#E4E4E7",
    buttonPrimary: "#111111",
    buttonPrimaryHover: "#27272A",
    darkSection: "#0D0D14",
    darkSurface: "#181825",
    white: "#FFFFFF",
  },
  gradient: {
    hero: "radial-gradient(ellipse at 85% 5%, #818CF8 0%, #C4B5FD 40%, #F8FAFC 85%)",
    product: "linear-gradient(145deg, #F5F3FF 0%, #C4B5FD 55%, #818CF8 100%)",
    dark: "radial-gradient(ellipse at 50% 0%, #312E81 0%, #181825 45%, #0D0D14 85%)",
    cta: "linear-gradient(115deg, #FFFFFF 0%, #E8E5FF 35%, #C4B5FD 65%, #818CF8 100%)",
  },
} as const;

export const semanticColorsV2 = {
  brand: {
    primary: "#635BFF",
    hover: "#4F46E5",
    light: "#E8E5FF",
    glow: "#818CF8",
    lavender: "#C4B5FD",
    subtle: "#F5F3FF",
    deep: "#312E81",
  },
  background: {
    page: "#F8FAFC",
    surface: "#FFFFFF",
    secondary: "#F5F5F7",
    dark: "#0D0D14",
    darkSurface: "#181825",
  },
  text: {
    heading: "#131225",
    body: "#52525B",
    muted: "#71717A",
    inverse: "#FFFFFF",
    link: "#4F46E5",
  },
  border: {
    default: "#E4E4E7",
    hover: "#C4B5FD",
    focus: "#635BFF",
  },
  action: {
    primary: "#111111",
    primaryHover: "#27272A",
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
    accent: "#635BFF",
    background: "#F5F3FF",
    foreground: "#4F46E5",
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
    accent: "#635BFF",
    background: "#E8E5FF",
    foreground: "#4F46E5",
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
    accent: "#818CF8",
    background: "#F5F3FF",
    foreground: "#4F46E5",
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
    accent: "#635BFF",
    background: "#E8E5FF",
    foreground: "#3730A3",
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
    accent: "#818CF8",
    background: "#F5F3FF",
    foreground: "#4F46E5",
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
