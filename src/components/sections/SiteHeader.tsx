"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CaretDown, List, X, ArrowRight } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { HTI_PRODUCTS } from "@/lib/tokens";
import { useActionModal } from "./ActionModalProvider";

const SOLUTIONS_MENU = [
  {
    id: "staffing" as const,
    title: "Staffing & recruitment agencies",
    description: "Client requirements, resume screening, and high-volume calls.",
  },
  {
    id: "hr" as const,
    title: "HR teams in growing businesses",
    description: "Structured job pipelines and coordinated interview scheduling.",
  },
  {
    id: "customer" as const,
    title: "Customer support, BPO & sales",
    description: "Cloud calling, WhatsApp inbox, campaigns, and CRM.",
  },
];

/**
 * Custom geometric HTI One emblem representing five connected modules
 * converging into one unified system.
 */
export function HtiOneLogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#12372A" />
      <path
        d="M16 7L24.5 13.2L21.3 23.2H10.7L7.5 13.2L16 7Z"
        stroke="#D4F478"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M16 7V15.5M24.5 13.2L16 15.5M21.3 23.2L16 15.5M10.7 23.2L16 15.5M7.5 13.2L16 15.5"
        stroke="#2D6652"
        strokeWidth="1.2"
      />
      <circle cx="16" cy="7" r="1.8" fill="#D4F478" />
      <circle cx="24.5" cy="13.2" r="1.6" fill="#F6F7F2" />
      <circle cx="21.3" cy="23.2" r="1.6" fill="#F6F7F2" />
      <circle cx="10.7" cy="23.2" r="1.6" fill="#F6F7F2" />
      <circle cx="7.5" cy="13.2" r="1.6" fill="#F6F7F2" />
      <circle cx="16" cy="15.5" r="2.2" fill="#D4F478" />
    </svg>
  );
}

/**
 * Lightweight, quiet editorial header inspired by Attio, Ramp, and Linear.
 * Borderless at rest, subtle 1px hairline and crisp surface on scroll.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"products" | "solutions" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { openModal } = useActionModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const jumpToSolution = (tabId: "staffing" | "hr" | "customer") => {
    setOpenMenu(null);
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("hti:select-solution", { detail: tabId }));
    const el = document.getElementById("solutions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      ref={navRef}
      data-component="SiteHeader"
      className={`sticky top-0 z-40 w-full px-5 transition-colors duration-200 md:px-8 ${
        scrolled || openMenu !== null || mobileOpen
          ? "border-b border-border-default bg-bg-white"
          : "border-b border-transparent bg-bg-main"
      }`}
    >
      <Container className="flex h-[70px] items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Custom Logo */}
        <div className="flex items-center lg:justify-self-start">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-text-primary focus-visible:outline-none"
          >
            <HtiOneLogoMark className="h-7 w-7" />
            <span className="font-heading text-[17px] font-medium tracking-[-0.025em]">
              HTI One
            </span>
          </Link>
        </div>

        {/* Center: Navigation Links (Darker High-Contrast Ink) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 lg:flex lg:justify-self-center"
        >
          {/* Products Mega Menu Trigger */}
          <button
            type="button"
            aria-expanded={openMenu === "products"}
            onClick={() =>
              setOpenMenu((prev) => (prev === "products" ? null : "products"))
            }
            className={`inline-flex min-h-[40px] items-center gap-1 rounded-[6px] px-3 py-1.5 text-[14px] font-medium transition-colors cursor-pointer ${
              openMenu === "products"
                ? "text-forest"
                : "text-text-primary hover:text-forest"
            }`}
          >
            <span>Products</span>
            <CaretDown
              size={13}
              weight="bold"
              className={`transition-transform duration-150 ${
                openMenu === "products" ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Solutions Dropdown Trigger */}
          <button
            type="button"
            aria-expanded={openMenu === "solutions"}
            onClick={() =>
              setOpenMenu((prev) => (prev === "solutions" ? null : "solutions"))
            }
            className={`inline-flex min-h-[40px] items-center gap-1 rounded-[6px] px-3 py-1.5 text-[14px] font-medium transition-colors cursor-pointer ${
              openMenu === "solutions"
                ? "text-forest"
                : "text-text-primary hover:text-forest"
            }`}
          >
            <span>Solutions</span>
            <CaretDown
              size={13}
              weight="bold"
              className={`transition-transform duration-150 ${
                openMenu === "solutions" ? "rotate-180" : ""
              }`}
            />
          </button>

          <a
            href="#workflow-automation"
            className="inline-flex min-h-[40px] items-center rounded-[6px] px-3 py-1.5 text-[14px] font-medium text-text-primary transition-colors hover:text-forest"
          >
            How it works
          </a>

          <a
            href="#pricing"
            className="inline-flex min-h-[40px] items-center rounded-[6px] px-3 py-1.5 text-[14px] font-medium text-text-primary transition-colors hover:text-forest"
          >
            Pricing
          </a>
        </nav>

        {/* Right: Log in + Start free */}
        <div className="hidden items-center gap-4 lg:flex lg:justify-self-end">
          <Link
            href="/login"
            className="inline-flex min-h-[40px] items-center px-2.5 text-[14px] font-medium text-text-primary transition-colors hover:text-forest"
          >
            Log in
          </Link>
          <button
            type="button"
            onClick={() => openModal("start-free")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] bg-lime px-4 py-2 text-[14px] font-medium text-deep-forest transition-colors hover:bg-lime-hover cursor-pointer"
          >
            <span>Start free</span>
            <ArrowRight size={14} weight="bold" />
          </button>
        </div>

        {/* Mobile Menu Trigger (>= 44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-border-default bg-bg-white text-text-primary lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X size={18} /> : <List size={18} />}
        </button>
      </Container>

      {/* Desktop Mega Menu Panels */}
      <AnimatePresence>
        {openMenu === "products" && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-full hidden border-b border-border-default bg-bg-white px-8 py-6 shadow-[var(--hti-shadow-md)] lg:block"
          >
            <Container>
              <div className="grid grid-cols-12 gap-8">
                {/* 5 Products Column */}
                <div className="col-span-8">
                  <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-secondary">
                    Five Connected Modules
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {HTI_PRODUCTS.map((product) => (
                      <a
                        key={product.id}
                        href={`#product-${product.id}`}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-start gap-3 rounded-[8px] p-2.5 transition-colors hover:bg-bg-main"
                      >
                        <ProductIcon
                          product={product.id}
                          size="sm"
                          variant="surface"
                          className="mt-0.5 transition-colors group-hover:bg-forest group-hover:text-lime"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 font-heading text-[14px] font-semibold text-text-primary">
                            <span>{product.name}</span>
                            <ArrowRight
                              size={12}
                              className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                            />
                          </div>
                          <p className="mt-0.5 text-[12px] leading-[1.45] text-text-secondary">
                            {product.tagline}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Compact Platform Overview Side Panel */}
                <div className="col-span-4 flex flex-col justify-between rounded-[8px] border border-border-default bg-bg-main p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <HtiOneLogoMark className="h-5 w-5" />
                      <span className="font-heading text-[13px] font-semibold text-text-primary">
                        HTI One Platform
                      </span>
                    </div>
                    <p className="mt-2.5 text-[13px] leading-[1.55] text-text-secondary">
                      One login, one admin console, and connected workflows built for
                      growing Indian businesses of 5–500 employees.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border-default pt-3">
                    <a
                      href="#workflow-automation"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-forest hover:text-deep-forest"
                    >
                      <span>See how everything connects</span>
                      <ArrowRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </Container>
          </motion.div>
        )}

        {openMenu === "solutions" && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-full hidden border-b border-border-default bg-bg-white px-8 py-6 shadow-[var(--hti-shadow-md)] lg:block"
          >
            <Container>
              <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-secondary">
                Solutions by Team
              </div>
              <div className="grid grid-cols-3 gap-5">
                {SOLUTIONS_MENU.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToSolution(item.id)}
                    className="group flex flex-col items-start justify-between rounded-[8px] border border-border-default bg-bg-main/60 p-4 text-left transition-colors hover:border-forest hover:bg-bg-main cursor-pointer"
                  >
                    <div>
                      <div className="font-heading text-[15px] font-semibold text-text-primary">
                        {item.title}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-[1.5] text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-[12px] font-medium text-forest">
                      View workflow
                      <ArrowRight
                        size={12}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </button>
                ))}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border-default bg-bg-white lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              <button
                type="button"
                aria-expanded={mobileProductsOpen}
                onClick={() => setMobileProductsOpen((prev) => !prev)}
                className="flex min-h-[44px] w-full items-center justify-between px-2 py-2 text-[15px] font-medium text-text-primary cursor-pointer"
              >
                <span>Products</span>
                <CaretDown
                  size={15}
                  className={`text-text-secondary transition-transform ${
                    mobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileProductsOpen && (
                <div className="mb-2 flex flex-col gap-1 border-l border-border-default pl-3">
                  {HTI_PRODUCTS.map((product) => (
                    <a
                      key={product.id}
                      href={`#product-${product.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[44px] items-center gap-3 py-1.5"
                    >
                      <ProductIcon product={product.id} size="sm" variant="bare" />
                      <div>
                        <div className="font-heading text-[14px] font-semibold text-text-primary">
                          {product.name}
                        </div>
                        <div className="text-[12px] text-text-secondary">
                          {product.tagline}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}

              <button
                type="button"
                aria-expanded={mobileSolutionsOpen}
                onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                className="flex min-h-[44px] w-full items-center justify-between px-2 py-2 text-[15px] font-medium text-text-primary cursor-pointer"
              >
                <span>Solutions</span>
                <CaretDown
                  size={15}
                  className={`text-text-secondary transition-transform ${
                    mobileSolutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSolutionsOpen && (
                <div className="mb-2 flex flex-col gap-1 border-l border-border-default pl-3">
                  {SOLUTIONS_MENU.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToSolution(item.id)}
                      className="flex min-h-[44px] w-full items-center justify-between py-1.5 text-left text-[14px] text-text-secondary hover:text-text-primary cursor-pointer"
                    >
                      <span>{item.title}</span>
                      <ArrowRight size={13} />
                    </button>
                  ))}
                </div>
              )}

              <a
                href="#workflow-automation"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center px-2 py-2 text-[15px] font-medium text-text-primary"
              >
                How it works
              </a>

              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center px-2 py-2 text-[15px] font-medium text-text-primary"
              >
                Pricing
              </a>

              <div className="mt-3 flex flex-col gap-2.5 border-t border-border-default pt-4">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-[8px] border border-border-default bg-bg-main text-[14px] font-medium text-text-primary"
                >
                  Log in
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal("start-free");
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-[8px] bg-lime text-[15px] font-medium text-deep-forest cursor-pointer"
                >
                  <span>Start free</span>
                  <ArrowRight size={15} weight="bold" />
                </button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
