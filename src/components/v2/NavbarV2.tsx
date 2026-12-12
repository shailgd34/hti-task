"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X, ArrowRight, Sparkles } from "lucide-react";
import {
  ContainerV2,
  HtiOneMarkV2,
  ProductIconV2,
  ButtonV2,
  RollLabel,
} from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";
import type { ProductIdV2 } from "@/lib/tokens-v2";

interface ProductNavEntry {
  id: ProductIdV2;
  name: string;
  description: string;
  href: string;
}

const COMPACT_PRODUCTS: readonly ProductNavEntry[] = [
  {
    id: "hrveda",
    name: "HRVeda",
    description: "Recruitment and candidate management.",
    href: "#hrveda",
  },
  {
    id: "hticall",
    name: "HTICall",
    description: "Business calling and AI voice agents.",
    href: "#hticall",
  },
  {
    id: "htichat",
    name: "HTIChat",
    description: "WhatsApp and website conversations.",
    href: "#htichat",
  },
  {
    id: "htiomni",
    name: "HTIOmni",
    description: "Multichannel messaging and campaigns.",
    href: "#htiomni",
  },
  {
    id: "hticrm",
    name: "HTICRM",
    description: "Contacts, leads and sales pipeline.",
    href: "#hticrm",
  },
];

const COMPACT_SOLUTIONS = [
  {
    id: "staffing",
    title: "Staffing and recruitment agencies",
    href: "#solutions",
  },
  {
    id: "hr",
    title: "HR teams",
    href: "#solutions",
  },
  {
    id: "support",
    title: "Customer support teams",
    href: "#solutions",
  },
  {
    id: "sales",
    title: "Sales and operations teams",
    href: "#solutions",
  },
] as const;

type OpenMenuKey = "products" | "solutions" | "resources" | null;

export function NavbarV2() {
  const { openModal } = useActionModalV2();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<
    "products" | "solutions" | "resources" | null
  >("products");

  const headerWrapperRef = useRef<HTMLDivElement>(null);
  const productsTriggerRef = useRef<HTMLButtonElement>(null);
  const solutionsTriggerRef = useRef<HTMLButtonElement>(null);
  const resourcesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prefersReducedMotion = useReducedMotion();

  const cancelHoverClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMenuOnHover = useCallback(
    (target: Exclude<OpenMenuKey, null>) => {
      cancelHoverClose();
      setOpenMenu(target);
    },
    [cancelHoverClose]
  );

  const scheduleHoverClose = useCallback(() => {
    cancelHoverClose();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, 150);
  }, [cancelHoverClose]);

  useEffect(() => {
    return () => cancelHoverClose();
  }, [cancelHoverClose]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAllWithFocusReturn = useCallback((returnToTrigger: boolean) => {
    setOpenMenu((prev) => {
      if (returnToTrigger && prev) {
        requestAnimationFrame(() => {
          if (prev === "products") productsTriggerRef.current?.focus();
          else if (prev === "solutions") solutionsTriggerRef.current?.focus();
          else if (prev === "resources") resourcesTriggerRef.current?.focus();
        });
      }
      return null;
    });
    setMobileOpen((wasOpen) => {
      if (returnToTrigger && wasOpen) {
        requestAnimationFrame(() => mobileToggleRef.current?.focus());
      }
      return false;
    });
  }, []);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (
        headerWrapperRef.current &&
        !headerWrapperRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAllWithFocusReturn(true);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeAllWithFocusReturn]);

  const handleNavAction = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const toggleMenu = (target: Exclude<OpenMenuKey, null>) => {
    setOpenMenu((prev) => (prev === target ? null : target));
  };

  const duration = prefersReducedMotion ? 0 : 0.16;

  return (
    <motion.header
      ref={headerWrapperRef}
      initial={prefersReducedMotion ? false : { opacity: 0.001, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 400, damping: 80, mass: 1 }
      }
      className={`fixed top-0 inset-x-0 z-40 w-full transition-colors duration-200 ${
        scrolled || openMenu || mobileOpen
          ? "border-b border-[#E5E5E5] bg-white/90 backdrop-blur-md shadow-[0_2px_10px_rgba(17,17,17,0.04)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <ContainerV2>
        {/* Resting 78px Desktop / 76px Tablet & Mobile matching Axnix proportions */}
        <div className="flex h-[76px] items-center justify-between gap-4 lg:h-[78px]">
          {/* Left: Official HTI One Logo */}
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2.5 rounded-[10px] pr-2"
          >
            <HtiOneMarkV2 theme="light" size={34} />
            <span className="text-[20px] font-semibold tracking-[-0.03em] text-[#111111]">
              HTI One
            </span>
          </Link>

          {/* Centre Navigation: 16px, weight 500, letter-spacing -0.02em */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            <button
              ref={productsTriggerRef}
              type="button"
              aria-expanded={openMenu === "products"}
              aria-controls="ax-mega-products"
              onMouseEnter={() => openMenuOnHover("products")}
              onMouseLeave={scheduleHoverClose}
              onClick={() => {
                cancelHoverClose();
                toggleMenu("products");
              }}
              className={`group inline-flex h-11 items-center gap-1 text-[16px] leading-[22.4px] font-medium tracking-[-0.02em] transition-colors cursor-pointer ${
                openMenu === "products" ? "text-[#C2410C]" : "text-[#111111]"
              }`}
            >
              <RollLabel label="Products" />
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  openMenu === "products" ? "rotate-180" : ""
                }`}
              />
            </button>

            <button
              ref={solutionsTriggerRef}
              type="button"
              aria-expanded={openMenu === "solutions"}
              aria-controls="ax-mega-solutions"
              onMouseEnter={() => openMenuOnHover("solutions")}
              onMouseLeave={scheduleHoverClose}
              onClick={() => {
                cancelHoverClose();
                toggleMenu("solutions");
              }}
              className={`group inline-flex h-11 items-center gap-1 text-[16px] leading-[22.4px] font-medium tracking-[-0.02em] transition-colors cursor-pointer ${
                openMenu === "solutions" ? "text-[#C2410C]" : "text-[#111111]"
              }`}
            >
              <RollLabel label="Solutions" />
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-150 ${
                  openMenu === "solutions" ? "rotate-180" : ""
                }`}
              />
            </button>

            <a
              href="#pricing"
              onMouseEnter={() => {
                cancelHoverClose();
                setOpenMenu(null);
              }}
              onClick={handleNavAction}
              className="group inline-flex h-11 items-center text-[16px] leading-[22.4px] font-medium tracking-[-0.02em] text-[#111111]"
            >
              <RollLabel label="Pricing" />
            </a>

            <div
              className="relative"
              onMouseEnter={() => openMenuOnHover("resources")}
              onMouseLeave={scheduleHoverClose}
            >
              <button
                ref={resourcesTriggerRef}
                type="button"
                aria-expanded={openMenu === "resources"}
                aria-controls="ax-menu-resources"
                onClick={() => {
                  cancelHoverClose();
                  toggleMenu("resources");
                }}
                className={`group inline-flex h-11 items-center gap-1 text-[16px] leading-[22.4px] font-medium tracking-[-0.02em] transition-colors cursor-pointer ${
                  openMenu === "resources" ? "text-[#C2410C]" : "text-[#111111]"
                }`}
              >
                <RollLabel label="Resources" />
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={`transition-transform duration-150 ${
                    openMenu === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === "resources" && (
                  <motion.div
                    id="ax-menu-resources"
                    role="region"
                    aria-label="Resources"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: -6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration }}
                    className="absolute left-0 top-full z-50 w-[264px] pt-2.5"
                  >
                    <div className="overflow-hidden rounded-[18px] border border-[#E5E5E5] bg-white shadow-[0_20px_48px_-10px_rgba(17,17,17,0.12)]">
                    <div
                      aria-hidden="true"
                      className="h-[3px] w-full"
                      style={{
                        background:
                          "linear-gradient(270deg, #FF6B35 20%, #FFD1B3 98%)",
                      }}
                    />
                    <div className="p-2">
                      <a
                        href="#how-it-works"
                        onClick={handleNavAction}
                        className="flex min-h-[44px] items-center justify-between rounded-[11px] px-3 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#FFF5ED]"
                      >
                        <span>How it works</span>
                        <ArrowRight size={13} className="text-[#C2410C]" />
                      </a>
                      <a
                        href="#platform"
                        onClick={handleNavAction}
                        className="flex min-h-[44px] items-center justify-between rounded-[11px] px-3 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#FFF5ED]"
                      >
                        <span>Platform overview</span>
                        <ArrowRight size={13} className="text-[#C2410C]" />
                      </a>
                      <a
                        href="#faq"
                        onClick={handleNavAction}
                        className="flex min-h-[44px] items-center justify-between rounded-[11px] px-3 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#FFF5ED]"
                      >
                        <span>Frequently asked questions</span>
                        <ArrowRight size={13} className="text-[#C2410C]" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          openModal("book-demo");
                        }}
                        className="flex min-h-[44px] w-full items-center justify-between rounded-[11px] px-3 text-left text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#FFF5ED] cursor-pointer"
                      >
                        <span>Contact team</span>
                        <ArrowRight size={13} className="text-[#C2410C]" />
                      </button>
                    </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Desktop Actions: clean Log in link + translucent Book a demo + solid black Start free pill */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="group inline-flex h-[38px] items-center px-2.5 text-[15px] leading-[22px] font-medium tracking-[-0.02em] text-[#111111]"
            >
              <RollLabel label="Log in" />
            </Link>
            <ButtonV2
              variant="outline"
              size="sm"
              onClick={() => openModal("book-demo")}
              className="!h-[38px] !px-4 !text-[15px] !font-medium !tracking-[-0.02em] bg-white/85 backdrop-blur-sm border-[#E5E5E5] hover:bg-white"
            >
              Book a demo
            </ButtonV2>
            <ButtonV2
              variant="primary"
              size="sm"
              onClick={() => openModal("start-free")}
              className="!h-[38px] !px-5 !text-[15px] !font-medium !tracking-[-0.02em]"
            >
              Start free
            </ButtonV2>
          </div>

          {/* Mobile & Tablet Bar: Start free pill + Axnix black rounded-square 2-line menu button (>= 44px) */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <ButtonV2
              variant="primary"
              size="md"
              rollHover={false}
              className="min-h-[44px] px-4 text-[14px]"
              onClick={() => {
                setMobileOpen(false);
                openModal("start-free");
              }}
            >
              Start free
            </ButtonV2>
            <button
              ref={mobileToggleRef}
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="ax-mobile-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#111111] text-white transition-colors hover:bg-[#262626] cursor-pointer"
            >
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <span className="flex flex-col gap-[5px]" aria-hidden="true">
                  <span className="h-[2px] w-4 rounded-full bg-white" />
                  <span className="h-[2px] w-4 rounded-full bg-white" />
                </span>
              )}
            </button>
          </div>
        </div>
      </ContainerV2>

      {/* Desktop Products Mega Menu with Luminous Hero Gradient Showcase Panel */}
      <AnimatePresence>
        {openMenu === "products" && (
          <motion.div
            id="ax-mega-products"
            role="region"
            aria-label="Products menu"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration }}
            className="hidden lg:block"
          >
            <div className="pointer-events-none absolute left-0 right-0 top-full z-50">
              <ContainerV2 className="pt-2">
                <div
                  onMouseEnter={cancelHoverClose}
                  onMouseLeave={scheduleHoverClose}
                  className="pointer-events-auto overflow-hidden rounded-[22px] border border-[#E5E5E5] bg-white shadow-[0_24px_60px_-12px_rgba(17,17,17,0.14)]"
                >
                  <div className="grid grid-cols-12">
                    {/* Left Featured Hero-Gradient Panel */}
                    <div
                      className="relative col-span-4 flex flex-col justify-between overflow-hidden border-r border-[#E5E5E5] p-6"
                      style={{
                        background:
                          "linear-gradient(145deg, #FFFFFF 0%, #FFF5ED 48%, #FFD1B3 100%)",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -bottom-12 h-[180px] w-[180px] rounded-full opacity-55 blur-[42px]"
                        style={{
                          background:
                            "linear-gradient(270deg, #FF6B35 20%, #FFD1B3 98%)",
                        }}
                      />
                      <div className="relative z-10">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD1B3] bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                          <Sparkles size={11} className="text-[#FF6B35]" />
                          HTI One Platform
                        </span>
                        <h3 className="mt-4 text-[20px] leading-[26px] font-medium tracking-[-0.02em] text-[#111111]">
                          Five products. One workspace.
                        </h3>
                        <p className="mt-2 text-[13px] leading-[19px] text-[#525252]">
                          Manage hiring, business calls, customer conversations, campaigns and customer relationships under one login.
                        </p>
                      </div>

                      <div className="relative z-10 mt-6">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            openModal("start-free");
                          }}
                          className="inline-flex h-9 items-center gap-2 rounded-full bg-[#111111] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#262626] cursor-pointer"
                        >
                          <span>Start free</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Right 5 Products Grid */}
                    <div className="col-span-8 p-6">
                      <div className="mb-3 flex items-center justify-between px-3">
                        <span className="text-[11px] font-semibold tracking-[0.08em] text-[#525252] uppercase">
                          Core Products
                        </span>
                        <a
                          href="#platform"
                          onClick={handleNavAction}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-[#C2410C] hover:underline"
                        >
                          <span>View all modules</span>
                          <ArrowRight size={12} />
                        </a>
                      </div>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                        {COMPACT_PRODUCTS.map((item) => (
                          <a
                            key={item.id}
                            href={item.href}
                            onClick={handleNavAction}
                            className="group flex items-start gap-3.5 rounded-[14px] border border-transparent p-3 transition-all duration-150 hover:border-[#FFD1B3] hover:bg-[#FFF5ED]"
                          >
                            <span className="shrink-0 transition-transform duration-150 group-hover:scale-105">
                              <ProductIconV2 productId={item.id} size="md" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="block text-[15px] leading-[22px] font-semibold tracking-[-0.01em] text-[#111111]">
                                  {item.name}
                                </span>
                                <ArrowRight
                                  size={13}
                                  className="shrink-0 -translate-x-1 text-[#FF6B35] opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                                />
                              </div>
                              <span className="mt-0.5 block text-[13px] leading-[18px] text-[#525252]">
                                {item.description}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Subtle Frosted Bottom Strip */}
                  <div className="flex items-center justify-between border-t border-[#E5E5E5] bg-[#FAFAFA] px-6 py-3 text-[12px] text-[#525252]">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#FF6B35]" />
                      Start with one product. Grow with the entire platform.
                    </span>
                    <a
                      href="#workflow"
                      onClick={handleNavAction}
                      className="inline-flex items-center gap-1 font-medium text-[#111111] hover:underline"
                    >
                      <span>See connected workflows</span>
                      <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </ContainerV2>
            </div>
          </motion.div>
        )}

        {/* Desktop Solutions Mega Menu with Matching Hero Gradient Accent Card */}
        {openMenu === "solutions" && (
          <motion.div
            id="ax-mega-solutions"
            role="region"
            aria-label="Solutions menu"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration }}
            className="hidden lg:block"
          >
            <div className="pointer-events-none absolute left-0 right-0 top-full z-50">
              <ContainerV2 className="pt-2">
                <div
                  onMouseEnter={cancelHoverClose}
                  onMouseLeave={scheduleHoverClose}
                  className="pointer-events-auto overflow-hidden rounded-[22px] border border-[#E5E5E5] bg-white shadow-[0_24px_60px_-12px_rgba(17,17,17,0.14)]"
                >
                  <div className="grid grid-cols-12">
                    <div
                      className="relative col-span-4 flex flex-col justify-between overflow-hidden border-r border-[#E5E5E5] p-6"
                      style={{
                        background:
                          "linear-gradient(145deg, #FFFFFF 0%, #FFF5ED 48%, #FFD1B3 100%)",
                      }}
                    >
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD1B3] bg-white/85 px-2.5 py-1 text-[11px] font-medium text-[#C2410C]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
                          Small and growing businesses
                        </span>
                        <h3 className="mt-4 text-[20px] leading-[26px] font-medium tracking-[-0.02em] text-[#111111]">
                          Built for teams like yours.
                        </h3>
                        <p className="mt-2 text-[13px] leading-[19px] text-[#525252]">
                          Connected tools for staffing agencies, HR teams, customer support and sales teams.
                        </p>
                      </div>
                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            openModal("book-demo");
                          }}
                          className="inline-flex h-9 items-center gap-2 rounded-full bg-[#111111] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#262626] cursor-pointer"
                        >
                          <span>Book a demo</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="col-span-8 p-6">
                      <div className="mb-3 px-3 text-[11px] font-semibold tracking-[0.08em] text-[#525252] uppercase">
                        Solutions By Team
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {COMPACT_SOLUTIONS.map((item) => (
                          <a
                            key={item.id}
                            href={item.href}
                            onClick={handleNavAction}
                            className="group flex min-h-[60px] items-center justify-between gap-3 rounded-[14px] border border-[#E5E5E5] bg-[#FAFAFA]/80 px-4 py-3 text-[15px] font-medium tracking-[-0.01em] text-[#111111] transition-all duration-150 hover:border-[#FFD1B3] hover:bg-[#FFF5ED]"
                          >
                            <span>{item.title}</span>
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#C2410C] shadow-[0_1px_2px_rgba(17,17,17,0.06)] transition-transform group-hover:translate-x-0.5">
                              <ArrowRight size={12} />
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ContainerV2>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="ax-mobile-drawer"
            role="region"
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, height: 0 }
            }
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration }}
            className="border-t border-[#E5E5E5] bg-white lg:hidden"
          >
            <ContainerV2 className="max-h-[calc(100vh-76px)] overflow-y-auto py-4">
              <div className="divide-y divide-[#E5E5E5]">
                {/* Products Accordion */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileSection === "products"}
                    aria-controls="ax-mob-products"
                    onClick={() =>
                      setMobileSection((prev) =>
                        prev === "products" ? null : "products"
                      )
                    }
                    className="flex min-h-[48px] w-full items-center justify-between py-2 text-left text-[16px] font-medium text-[#111111] cursor-pointer"
                  >
                    <span>Products</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${
                        mobileSection === "products" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileSection === "products" && (
                    <div id="ax-mob-products" className="space-y-1 pb-3">
                      {COMPACT_PRODUCTS.map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          onClick={handleNavAction}
                          className="flex min-h-[52px] items-start gap-3 rounded-[12px] p-2.5 transition-colors hover:bg-[#FFF5ED]"
                        >
                          <ProductIconV2 productId={item.id} size="md" />
                          <div>
                            <span className="block text-[15px] font-semibold text-[#111111]">
                              {item.name}
                            </span>
                            <span className="block text-[13px] text-[#525252]">
                              {item.description}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Solutions Accordion */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileSection === "solutions"}
                    aria-controls="ax-mob-solutions"
                    onClick={() =>
                      setMobileSection((prev) =>
                        prev === "solutions" ? null : "solutions"
                      )
                    }
                    className="flex min-h-[48px] w-full items-center justify-between py-2 text-left text-[16px] font-medium text-[#111111] cursor-pointer"
                  >
                    <span>Solutions</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${
                        mobileSection === "solutions" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileSection === "solutions" && (
                    <div id="ax-mob-solutions" className="space-y-1 pb-3">
                      {COMPACT_SOLUTIONS.map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          onClick={handleNavAction}
                          className="flex min-h-[44px] items-center rounded-[10px] px-3 text-[15px] font-medium text-[#111111] hover:bg-[#FFF5ED]"
                        >
                          {item.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href="#pricing"
                  onClick={handleNavAction}
                  className="flex min-h-[48px] items-center text-[16px] font-medium text-[#111111]"
                >
                  Pricing
                </a>

                <div>
                  <button
                    type="button"
                    aria-expanded={mobileSection === "resources"}
                    aria-controls="ax-mob-resources"
                    onClick={() =>
                      setMobileSection((prev) =>
                        prev === "resources" ? null : "resources"
                      )
                    }
                    className="flex min-h-[48px] w-full items-center justify-between py-2 text-left text-[16px] font-medium text-[#111111] cursor-pointer"
                  >
                    <span>Resources</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`transition-transform duration-150 ${
                        mobileSection === "resources" ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileSection === "resources" && (
                    <div id="ax-mob-resources" className="space-y-1 pb-3">
                      <a
                        href="#platform"
                        onClick={handleNavAction}
                        className="flex min-h-[44px] items-center rounded-[10px] px-3 text-[14px] font-medium text-[#111111] hover:bg-[#FFF5ED]"
                      >
                        Platform overview
                      </a>
                      <a
                        href="#faq"
                        onClick={handleNavAction}
                        className="flex min-h-[44px] items-center rounded-[10px] px-3 text-[14px] font-medium text-[#111111] hover:bg-[#FFF5ED]"
                      >
                        Frequently asked questions
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false);
                          openModal("book-demo");
                        }}
                        className="flex min-h-[44px] w-full items-center rounded-[10px] px-3 text-left text-[14px] font-medium text-[#111111] hover:bg-[#FFF5ED] cursor-pointer"
                      >
                        Contact team
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-[#E5E5E5] pt-4">
                <Link
                  href="/login"
                  onClick={handleNavAction}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[30px] border border-[#E5E5E5] text-[15px] font-medium text-[#111111] hover:bg-[#FFF5ED]"
                >
                  Log in
                </Link>
                <ButtonV2
                  variant="outline"
                  size="lg"
                  rollHover={false}
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal("book-demo");
                  }}
                >
                  Book a demo
                </ButtonV2>
                <ButtonV2
                  variant="primary"
                  size="lg"
                  rollHover={false}
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal("start-free");
                  }}
                >
                  Start free
                </ButtonV2>
              </div>
            </ContainerV2>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
