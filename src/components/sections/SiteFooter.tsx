"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { Container } from "@/components/ui/Container";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { HTI_PRODUCTS } from "@/lib/tokens";
import { useActionModal } from "./ActionModalProvider";
import { HtiOneLogoMark } from "./SiteHeader";

/**
 * Refined Light Editorial Footer.
 * Uses crisp #FFFFFF surface with #DFE5DC hairline dividers, custom product symbols,
 * and clean conversion & navigation hierarchy.
 */
export function SiteFooter() {
  const { openModal } = useActionModal();

  const jumpToSolution = (tabId: "staffing" | "hr" | "customer") => {
    window.dispatchEvent(new CustomEvent("hti:select-solution", { detail: tabId }));
    const el = document.getElementById("solutions");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      data-section="SiteFooter"
      className="mt-auto border-t border-border-default bg-bg-white px-5 pt-14 pb-10 text-text-primary md:px-8 md:pt-16 md:pb-12"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Left Brand & Action Anchor */}
          <div className="flex flex-col items-start lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-text-primary">
              <HtiOneLogoMark className="h-7 w-7" />
              <span className="font-heading text-[18px] font-medium tracking-[-0.02em]">
                HTI One
              </span>
            </Link>

            <p className="mt-4 font-heading text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-text-primary">
              Hire, call and chat{" "}
              <span className="font-serif italic font-normal text-forest">as one.</span>
            </p>

            <p className="mt-2.5 max-w-[300px] text-[13px] leading-[1.6] text-text-secondary">
              Unified AI platform built for Indian businesses with 5–500 employees.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openModal("start-free")}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[8px] bg-lime px-4 py-2 text-[13px] font-medium text-deep-forest transition-colors hover:bg-lime-hover cursor-pointer"
              >
                <span>Start free</span>
                <ArrowRight size={14} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => openModal("book-demo")}
                className="inline-flex min-h-[40px] items-center rounded-[8px] border border-border-default bg-bg-main px-4 py-2 text-[13px] font-medium text-text-primary transition-colors hover:border-border-strong hover:bg-bg-secondary cursor-pointer"
              >
                Book a demo
              </button>
            </div>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-secondary">
              Products
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {HTI_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href={`#product-${product.id}`}
                    className="group flex items-center gap-2.5 rounded-[8px] px-2 py-1.5 -ml-2 transition-colors hover:bg-bg-main"
                  >
                    <ProductIcon
                      product={product.id}
                      size="sm"
                      variant="surface"
                      className="h-8 w-8 shrink-0 rounded-[7px] transition-colors group-hover:bg-forest group-hover:text-lime"
                    />
                    <div className="flex flex-col">
                      <span className="font-heading text-[14px] font-medium leading-[1.25] text-text-primary group-hover:text-forest">
                        {product.name}
                      </span>
                      <span className="text-[12px] leading-[1.35] text-text-secondary">
                        {product.category}
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-secondary">
              Solutions
            </div>
            <ul className="mt-4 flex flex-col gap-3 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSolution("staffing")}
                  className="text-left text-text-secondary transition-colors hover:text-forest cursor-pointer"
                >
                  Staffing agencies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSolution("hr")}
                  className="text-left text-text-secondary transition-colors hover:text-forest cursor-pointer"
                >
                  HR teams
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSolution("customer")}
                  className="text-left text-text-secondary transition-colors hover:text-forest cursor-pointer"
                >
                  Customer teams
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Column */}
          <div className="lg:col-span-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-secondary">
              Platform
            </div>
            <ul className="mt-4 flex flex-col gap-3 text-[14px]">
              <li>
                <a
                  href="#workflow-automation"
                  className="text-text-secondary transition-colors hover:text-forest"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-text-secondary transition-colors hover:text-forest"
                >
                  Pricing
                </a>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-text-secondary transition-colors hover:text-forest"
                >
                  Log in
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal("book-demo")}
                  className="text-left text-text-secondary transition-colors hover:text-forest cursor-pointer"
                >
                  Book a demo
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Light Hairline Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-border-default pt-6 text-[13px] text-text-secondary sm:flex-row sm:items-center">
          <span className="font-medium text-text-primary">
            High Tech Infosystems Pvt. Ltd.
          </span>
          <span className="text-[12px] text-text-secondary">
            One login · One admin console · Five connected products
          </span>
        </div>
      </Container>
    </footer>
  );
}
