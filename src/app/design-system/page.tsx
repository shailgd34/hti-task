import React from "react";
import { ArrowUpRight, Mail, Search, CheckCircle2, PhoneCall, MessageSquare } from "lucide-react";
import { ActionModalProvider, SiteHeader, SiteFooter } from "@/components/sections";
import {
  Button,
  Container,
  DashboardContainer,
  Eyebrow,
  FadeIn,
  Grid,
  InputField,
  NavItem,
  ProductCard,
  ProductIcon,
  Section,
  SectionHeading,
  StaggerGroup,
  StaggerItem,
  StatusIndicator,
  TextLink,
  WorkflowConnector,
} from "@/components/ui";
import { HTI_PRODUCTS } from "@/lib/tokens";

const COLOR_GROUPS = [
  {
    group: "Forest & Controlled Accent (20% + 10%)",
    swatches: [
      { name: "Primary Forest", hex: "#12372A", token: "--hti-forest", dark: true },
      { name: "Deep Forest", hex: "#0B241B", token: "--hti-deep-forest", dark: true },
      { name: "Accent Lime", hex: "#D4F478", token: "--hti-lime", dark: false },
      { name: "Accent Hover", hex: "#C5E765", token: "--hti-lime-hover", dark: false },
    ],
  },
  {
    group: "Neutral Surfaces & Ink (70%)",
    swatches: [
      { name: "Main Background", hex: "#F6F7F2", token: "--hti-bg-main", dark: false },
      { name: "White Surface", hex: "#FFFFFF", token: "--hti-bg-white", dark: false },
      { name: "Secondary Surface", hex: "#EDF1E8", token: "--hti-bg-secondary", dark: false },
      { name: "Border Hairline", hex: "#DFE5DC", token: "--hti-border", dark: false },
      { name: "Primary Text", hex: "#18241D", token: "--hti-text-primary", dark: true },
      { name: "Secondary Text", hex: "#59665E", token: "--hti-text-secondary", dark: true },
    ],
  },
  {
    group: "Semantic Feedback",
    swatches: [
      { name: "Success", hex: "#247A4D", token: "--hti-success", dark: true },
      { name: "Warning", hex: "#B7791F", token: "--hti-warning", dark: true },
      { name: "Error", hex: "#B42318", token: "--hti-error", dark: true },
    ],
  },
] as const;

const SPACING_TOKENS = [
  { token: "4px", role: "Micro detail / icon gap", rem: "0.25rem" },
  { token: "8px", role: "Base unit / tight stack", rem: "0.5rem" },
  { token: "12px", role: "Control inner padding", rem: "0.75rem" },
  { token: "16px", role: "Mobile gutter / card gap", rem: "1rem" },
  { token: "24px", role: "Desktop 12-col gutter", rem: "1.5rem" },
  { token: "32px", role: "Card internal padding", rem: "2rem" },
  { token: "48px", role: "Min button & input height", rem: "3rem" },
  { token: "64px", role: "Mobile section padding", rem: "4rem" },
  { token: "80px", role: "Mobile section upper bound", rem: "5rem" },
  { token: "112px", role: "Desktop section lower bound", rem: "7rem" },
  { token: "128px", role: "Desktop section upper bound", rem: "8rem" },
] as const;

export default function DesignSystemPage() {
  return (
    <ActionModalProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />

      <main className="flex-1">
        {/* Design System Intro */}
        <Section surface="main" spacing="hero" className="border-b border-border-default">
          <Container>
            <FadeIn>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <SectionHeading
                  as="h1"
                  eyebrow="HTI One · Design System v1.0"
                  title="Editorial Precision for Connected SMB Software."
                  description="Tokenized color system, Swiss-inspired General Sans + Newsreader typography, 8-point layout rhythm, and Figma-compatible reusable components."
                  maxWidthClass="max-w-[780px]"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="secondary" href="/">
                    View Landing Page
                  </Button>
                  <Button variant="primary" href="#components">
                    Inspect Components
                  </Button>
                </div>
              </div>
            </FadeIn>

            {/* Quick System Specs Bar */}
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
              {[
                { label: "Desktop Frame", value: "1440px · 1240px max" },
                { label: "Grid System", value: "12-col / 4-col · 24px" },
                { label: "Color Balance", value: "70% Neutral · 20% Forest · 10% Accent" },
                { label: "Type Pairing", value: "General Sans + Newsreader" },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-[16px] border border-border-default bg-bg-white p-4"
                >
                  <div className="type-eyebrow text-text-secondary">{spec.label}</div>
                  <div className="mt-1.5 font-heading text-[15px] font-semibold text-text-primary">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* 1. Color System */}
        <Section id="colors" surface="white" spacing="default" className="border-b border-border-default">
          <Container>
            <SectionHeading
              eyebrow="01 · Colour System"
              title="Restrained neutral canvas with forest depth and lime focus"
              description="Zero purple, zero indigo, and zero decorative gradients. Lime (#D4F478) is reserved strictly for primary CTAs, active indicators, and AI workflow highlights."
            />

            <div className="mt-12 flex flex-col gap-10">
              {COLOR_GROUPS.map((group) => (
                <div key={group.group} className="flex flex-col gap-4">
                  <h3 className="font-heading text-[16px] font-semibold text-text-primary">
                    {group.group}
                  </h3>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                    {group.swatches.map((swatch) => (
                      <div
                        key={swatch.token}
                        className="overflow-hidden rounded-[16px] border border-border-default bg-bg-white shadow-[var(--hti-shadow-xs)]"
                      >
                        <div
                          className="flex h-24 items-end justify-between p-3 border-b border-border-default/60"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          <span
                            className={`rounded-[6px] px-2 py-0.5 font-mono text-[11px] font-medium ${
                              swatch.dark
                                ? "bg-deep-forest/35 text-text-on-forest"
                                : "bg-bg-white/85 text-text-primary"
                            }`}
                          >
                            {swatch.hex}
                          </span>
                        </div>
                        <div className="p-3">
                          <div className="text-[14px] font-medium text-text-primary">
                            {swatch.name}
                          </div>
                          <div className="mt-0.5 font-mono text-[12px] text-text-secondary">
                            {swatch.token}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* 2. Typography Scale */}
        <Section id="typography" surface="main" spacing="default" className="border-b border-border-default">
          <Container>
            <SectionHeading
              eyebrow="02 · Typography System"
              title="General Sans UI clarity paired with Newsreader editorial accents"
              description="Editorial weight discipline (500 medium for headings, 400–500 for body) with responsive scaling from 390px mobile to 1440px desktop."
            />

            <div className="mt-12 overflow-hidden rounded-[20px] border border-border-default bg-bg-white">
              {[
                {
                  name: "Display",
                  spec: "72px desktop / 42px mobile · LH 1.08 · 600 · -0.045em",
                  cls: "type-display",
                  sample: "Unified AI operations.",
                },
                {
                  name: "H1",
                  spec: "64px desktop / 40px mobile · LH 1.1 · 600",
                  cls: "type-h1",
                  sample: "Built for Indian SMBs.",
                },
                {
                  name: "H2",
                  spec: "48px desktop / 32px mobile · LH 1.15 · 600",
                  cls: "type-h2",
                  sample: "Five products. One admin console.",
                },
                {
                  name: "H3",
                  spec: "28px desktop / 24px mobile · LH 1.3 · 600",
                  cls: "type-h3",
                  sample: "Automated call-to-CRM handoffs",
                },
                {
                  name: "H4",
                  spec: "20px desktop / 18px mobile · LH 1.35 · 600",
                  cls: "type-h4",
                  sample: "Shared customer timeline across every team",
                },
                {
                  name: "Large Body",
                  spec: "18px · LH 1.65 · Inter 400",
                  cls: "type-body-lg text-text-secondary",
                  sample:
                    "Connect hiring, calling, WhatsApp support, omnichannel journeys, and revenue pipelines under one login for teams of 5 to 500.",
                },
                {
                  name: "Regular Body",
                  spec: "16px · LH 1.6 · Inter 400",
                  cls: "type-body text-text-secondary",
                  sample:
                    "Every call recording, WhatsApp thread, and candidate evaluation syncs automatically into a single structured workspace.",
                },
                {
                  name: "Small Text",
                  spec: "14px · LH 1.5 · Inter 400",
                  cls: "type-small text-text-secondary",
                  sample: "Last synced 14 seconds ago via HTI One Workflow Engine.",
                },
                {
                  name: "Eyebrow",
                  spec: "12px · Weight 600 · Tracked 0.08em",
                  cls: "type-eyebrow text-forest",
                  sample: "CONNECTED AI WORKFLOWS",
                },
              ].map((item, idx) => (
                <div
                  key={item.name}
                  className={`grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:items-baseline ${
                    idx !== 0 ? "border-t border-border-default" : ""
                  }`}
                >
                  <div className="md:col-span-4">
                    <div className="font-heading text-[14px] font-semibold text-text-primary">
                      {item.name}
                    </div>
                    <div className="mt-1 font-mono text-[12px] text-text-secondary">
                      {item.spec}
                    </div>
                  </div>
                  <div className="md:col-span-8">
                    <div className={item.cls}>{item.sample}</div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* 3. Buttons, Links, Eyebrows, Status & Inputs */}
        <Section id="components" surface="white" spacing="default" className="border-b border-border-default">
          <Container>
            <SectionHeading
              eyebrow="03 · Core Interactive & Form Controls"
              title="Buttons, links, status indicators, and inputs"
              description="48px minimum hit targets, 8–12px control radius, subtle 1px borders, and zero pill-shape clutter."
            />

            <Grid cols="2" className="mt-12">
              {/* Buttons & Text Links (Light Surface) */}
              <div className="flex flex-col gap-6 rounded-[20px] border border-border-default bg-bg-main p-6 md:p-8">
                <Eyebrow dot>Light Surface Controls</Eyebrow>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
                    Start free
                  </Button>
                  <Button variant="secondary">Book a demo</Button>
                  <Button variant="forest">Admin Console</Button>
                  <Button variant="ghost">Learn more</Button>
                </div>

                <div className="flex flex-wrap items-center gap-6 border-t border-border-default pt-5">
                  <TextLink href="#components" tone="forest" withArrow>
                    Explore HRVeda
                  </TextLink>
                  <TextLink href="#components" tone="default" underline>
                    Read security spec
                  </TextLink>
                  <TextLink href="#components" tone="muted" withArrow>
                    View API docs
                  </TextLink>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-border-default pt-5">
                  <StatusIndicator tone="success" label="Active Sync" pulse />
                  <StatusIndicator tone="ai" label="AI Agent Routed" />
                  <StatusIndicator tone="warning" label="Queue Threshold" />
                  <StatusIndicator tone="error" label="Webhook Retry" />
                  <StatusIndicator tone="neutral" label="Draft Journey" />
                </div>

                <div className="flex flex-wrap items-center gap-1 border-t border-border-default pt-5">
                  <NavItem label="Platform" active />
                  <NavItem label="Products" hasDropdown />
                  <NavItem label="Workflows" />
                  <NavItem label="Pricing" />
                </div>
              </div>

              {/* Forest Surface Controls + Input Fields */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-5 rounded-[20px] border border-forest-border bg-forest p-6 text-text-on-forest md:p-8">
                  <Eyebrow tone="on-forest" dot>
                    Forest Surface Controls
                  </Eyebrow>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="lg">
                      Start free
                    </Button>
                    <Button variant="secondary-dark" size="lg">
                      Book a demo
                    </Button>
                  </div>
                  <div className="flex flex-wrap items-center gap-5 border-t border-forest-border pt-4">
                    <TextLink href="#components" tone="on-forest" withArrow>
                      Launch workflow builder
                    </TextLink>
                    <StatusIndicator tone="dark" label="99.95% Uptime" />
                  </div>
                </div>

                <div className="flex flex-col gap-4 rounded-[20px] border border-border-default bg-bg-white p-6">
                  <Eyebrow>Input Fields (48px min height)</Eyebrow>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InputField
                      label="Work email"
                      placeholder="aarav@company.in"
                      leftIcon={<Mail className="h-4 w-4" />}
                      hint="Use your company domain for SSO."
                    />
                    <InputField
                      label="Workspace search"
                      placeholder="Search leads, calls, candidates"
                      leftIcon={<Search className="h-4 w-4" />}
                      success="Indexed 5 connected modules"
                    />
                  </div>
                  <InputField
                    label="Team size validation example"
                    defaultValue="5000+"
                    error="Self-serve workspaces support 5–500 employees. Book a demo for enterprise."
                  />
                </div>
              </div>
            </Grid>
          </Container>
        </Section>

        {/* 4. Product Icons & Cards */}
        <Section id="products" surface="secondary" spacing="default" className="border-b border-border-default">
          <Container>
            <SectionHeading
              eyebrow="04 · Product Icons & Product Cards"
              title="Five connected products, one coherent visual language"
              description="Structured vector SVG marks and 16px-radius product cards built with HTML Auto-Layout primitives."
            />

            {/* Icon Row */}
            <div className="mt-10 flex flex-wrap items-center gap-4 rounded-[16px] border border-border-default bg-bg-white p-5">
              <div className="flex items-center gap-3 pr-4 border-r border-border-default">
                <ProductIcon product="htione" size="lg" variant="forest" />
                <div>
                  <div className="font-heading text-[14px] font-semibold">HTI One</div>
                  <div className="text-[12px] text-text-secondary">Platform Core</div>
                </div>
              </div>
              {HTI_PRODUCTS.map((p) => (
                <div key={p.id} className="flex items-center gap-2.5 pr-3">
                  <ProductIcon product={p.id} size="md" variant="surface" />
                  <span className="font-heading text-[14px] font-semibold text-text-primary">
                    {p.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Product Cards Grid */}
            <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {HTI_PRODUCTS.map((product, index) => (
                <StaggerItem key={product.id}>
                  <ProductCard
                    product={product.id}
                    name={product.name}
                    tagline={product.tagline}
                    description={product.description}
                    statusLabel={index === 1 || index === 2 ? "AI Enabled" : "Connected"}
                    statusTone={index === 1 || index === 2 ? "ai" : "success"}
                    tone={index === 4 ? "dark" : "light"}
                    href="#console"
                    preview={
                      <div className="flex items-center justify-between text-[12px]">
                        <span
                          className={
                            index === 4 ? "text-text-on-forest-muted" : "text-text-secondary"
                          }
                        >
                          {product.category}
                        </span>
                        <span
                          className={`font-medium ${
                            index === 4 ? "text-lime" : "text-forest"
                          }`}
                        >
                          Synced to Admin
                        </span>
                      </div>
                    }
                  />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Container>
        </Section>

        {/* 5. Dashboard Container & Workflow Connectors */}
        <Section id="console" surface="forest" spacing="default" className="border-b border-forest-border">
          <Container>
            <SectionHeading
              tone="dark"
              eyebrow="05 · Dashboard Containers & Workflow Connectors"
              title="Structured HTML product interfaces ready for Figma"
              description="Every console frame, sidebar, and workflow node is authored in clean Flexbox and Grid without canvas rendering or flattened screenshots."
            />

            {/* Workflow Connector Chain */}
            <div className="mt-10 rounded-[20px] border border-forest-border bg-deep-forest p-6">
              <div className="mb-4 flex items-center justify-between">
                <Eyebrow tone="on-forest" dot>
                  Cross-Product AI Workflow Example
                </Eyebrow>
                <StatusIndicator tone="ai" label="Automated Handoff" />
              </div>

              <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
                <div className="flex items-center gap-3 rounded-[12px] border border-forest-border bg-forest-elevated p-3.5 lg:min-w-[200px]">
                  <ProductIcon product="htichat" size="sm" variant="lime" />
                  <div>
                    <div className="text-[13px] font-semibold text-text-on-forest">HTIChat</div>
                    <div className="text-[12px] text-text-on-forest-muted">WhatsApp inquiry</div>
                  </div>
                </div>

                <WorkflowConnector
                  direction="horizontal"
                  label="AI Intent"
                  aiHighlighted
                  tone="dark"
                  className="hidden lg:flex lg:flex-1"
                />
                <WorkflowConnector
                  direction="vertical"
                  label="AI Intent"
                  aiHighlighted
                  tone="dark"
                  className="flex lg:hidden"
                />

                <div className="flex items-center gap-3 rounded-[12px] border border-forest-border bg-forest-elevated p-3.5 lg:min-w-[200px]">
                  <ProductIcon product="hticrm" size="sm" variant="surface" />
                  <div>
                    <div className="text-[13px] font-semibold text-text-on-forest">HTICRM</div>
                    <div className="text-[12px] text-text-on-forest-muted">Lead qualified</div>
                  </div>
                </div>

                <WorkflowConnector
                  direction="horizontal"
                  label="Assign"
                  tone="dark"
                  className="hidden lg:flex lg:flex-1"
                />
                <WorkflowConnector
                  direction="vertical"
                  label="Assign"
                  tone="dark"
                  className="flex lg:hidden"
                />

                <div className="flex items-center gap-3 rounded-[12px] border border-forest-border bg-forest-elevated p-3.5 lg:min-w-[200px]">
                  <ProductIcon product="hticall" size="sm" variant="surface" />
                  <div>
                    <div className="text-[13px] font-semibold text-text-on-forest">HTICall</div>
                    <div className="text-[12px] text-text-on-forest-muted">Callback & record</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dashboard Container Preview */}
            <div className="mt-8">
              <DashboardContainer
                title="HTI One Admin Console"
                subtitle="Workspace: Bengaluru Operations"
                statusLabel="5 Modules Connected"
                statusTone="success"
                theme="light"
                sidebar={
                  <div className="flex flex-col gap-1.5">
                    <div className="type-eyebrow px-2 pb-2 text-text-secondary">
                      Modules
                    </div>
                    {[
                      { name: "Overview", active: true },
                      { name: "HRVeda Hiring", active: false },
                      { name: "HTICall Voice", active: false },
                      { name: "HTIChat Inbox", active: false },
                      { name: "HTIOmni Journeys", active: false },
                      { name: "HTICRM Pipeline", active: false },
                    ].map((item) => (
                      <div
                        key={item.name}
                        className={`rounded-[8px] px-3 py-2 text-[13px] font-medium ${
                          item.active
                            ? "bg-forest text-text-on-forest"
                            : "text-text-secondary"
                        }`}
                      >
                        {item.name}
                      </div>
                    ))}
                  </div>
                }
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-[12px] border border-border-default bg-bg-main p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-text-secondary">
                        Active Candidates
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                    </div>
                    <div className="mt-2 font-heading text-[24px] font-semibold text-text-primary">
                      HRVeda Queue
                    </div>
                    <div className="mt-1 text-[13px] text-text-secondary">
                      AI resume scoring synced with hiring managers
                    </div>
                  </div>

                  <div className="rounded-[12px] border border-border-default bg-bg-main p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-text-secondary">
                        Voice & Recording
                      </span>
                      <PhoneCall className="h-4 w-4 text-forest" aria-hidden="true" />
                    </div>
                    <div className="mt-2 font-heading text-[24px] font-semibold text-text-primary">
                      HTICall Agent
                    </div>
                    <div className="mt-1 text-[13px] text-text-secondary">
                      Call summaries logged directly to contact timeline
                    </div>
                  </div>

                  <div className="rounded-[12px] border border-border-default bg-bg-main p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-text-secondary">
                        WhatsApp & Web
                      </span>
                      <MessageSquare className="h-4 w-4 text-forest" aria-hidden="true" />
                    </div>
                    <div className="mt-2 font-heading text-[24px] font-semibold text-text-primary">
                      HTIChat Routing
                    </div>
                    <div className="mt-1 text-[13px] text-text-secondary">
                      AI draft replies reviewed in unified team inbox
                    </div>
                  </div>
                </div>
              </DashboardContainer>
            </div>
          </Container>
        </Section>

        {/* 6. Spacing & Grid Specification */}
        <Section id="spacing" surface="main" spacing="default">
          <Container>
            <SectionHeading
              eyebrow="06 · Layout & 8-Point Spacing Scale"
              title="Predictable grid cadence across 1440px and 390px frames"
              description="8-point spatial system with 4px micro increments, 12-column desktop / 4-column mobile grids, and 112–128px section rhythm."
            />

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="flex flex-col gap-3 rounded-[20px] border border-border-default bg-bg-white p-6 lg:col-span-7">
                <Eyebrow>8-Point Spacing Scale (4px micro steps)</Eyebrow>
                <div className="mt-2 flex flex-col divide-y divide-border-default">
                  {SPACING_TOKENS.map((item) => (
                    <div
                      key={item.token}
                      className="flex items-center justify-between gap-4 py-2.5 text-[13px]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-12 font-mono font-semibold text-forest">
                          {item.token}
                        </span>
                        <div
                          className="h-2.5 rounded-[3px] bg-forest"
                          style={{ width: item.token === "128px" ? "128px" : item.token }}
                        />
                      </div>
                      <span className="text-right text-text-secondary">{item.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 rounded-[20px] border border-border-default bg-bg-white p-6 lg:col-span-5">
                <Eyebrow>12-Column Grid Preview</Eyebrow>
                <p className="type-small text-text-secondary">
                  Desktop: 1240px max container, 12 columns, 24px gutter. Mobile: 390px reference,
                  20px horizontal padding, 4 columns.
                </p>
                <div className="grid grid-cols-4 gap-2 pt-2 lg:grid-cols-12">
                  {Array.from({ length: 12 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex h-24 items-end justify-center rounded-[6px] border border-border-default bg-bg-secondary pb-2 font-mono text-[11px] text-forest"
                    >
                      {idx + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <SiteFooter />
      </div>
    </ActionModalProvider>
  );
}
