"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { ContainerV2, HtiOneMarkV2, ButtonV2 } from "../v2/ui/PrimitivesV2";
import { PRODUCTS_V2 } from "@/lib/tokens-v2";
import { useActionModalV2 } from "../v2/ActionModalProviderV2";
import { AxReveal } from "./MotionAx";

export function FooterAx() {
  const { openModal } = useActionModalV2();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="overflow-x-clip bg-[#F8FAFC] pt-14 pb-10 text-[#131225]">
      <ContainerV2>
        {/* Top Multi-Column Open Layout matching Axnix Footer Entrance */}
        <AxReveal direction="up" distance={36}>
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:gap-8">
          {/* Left: Brand Identity */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5"
              aria-label="HTI One Home"
            >
              <HtiOneMarkV2 theme="light" size={30} />
              <span className="text-[18px] font-medium tracking-[-0.02em] text-[#131225]">
                HTI One
              </span>
            </Link>

            <p className="mt-3 max-w-[290px] text-[14px] leading-[21px] text-[#52525B]">
              Five connected products for hiring, business calling, customer conversations, campaigns and customer management.
            </p>
          </div>

          {/* Middle Left: Products */}
          <div className="md:col-span-2">
            <div className="text-[14px] font-medium text-[#131225]">
              Products
            </div>
            <ul className="mt-4 space-y-2.5">
              {PRODUCTS_V2.map((product) => (
                <li key={product.id}>
                  <a
                    href={`#${product.id}`}
                    className="inline-flex min-h-[32px] items-center text-[14px] text-[#52525B] transition-colors hover:text-[#131225]"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Middle Right: Platform Links */}
          <div className="md:col-span-2">
            <div className="text-[14px] font-medium text-[#131225]">
              Platform &amp; Solutions
            </div>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#about"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-[#52525B] transition-colors hover:text-[#131225]"
                >
                  Why HTI One
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-[#52525B] transition-colors hover:text-[#131225]"
                >
                  Who it&apos;s for
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-[#52525B] transition-colors hover:text-[#131225]"
                >
                  Getting started
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-[#52525B] transition-colors hover:text-[#131225]"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-flex min-h-[32px] items-center text-[14px] text-[#52525B] transition-colors hover:text-[#131225]"
                >
                  FAQs
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal("book-demo")}
                  className="inline-flex min-h-[32px] items-center text-[14px] text-[#52525B] transition-colors hover:text-[#131225] cursor-pointer"
                >
                  Book a demo
                </button>
              </li>
            </ul>
          </div>

          {/* Right: Email Walkthrough / Updates Capture */}
          <div className="md:col-span-4">
            <div className="text-[15px] font-medium tracking-[-0.01em] text-[#131225]">
              Stay connected with HTI One
            </div>
            <p className="mt-2 text-[14px] leading-[21px] text-[#52525B]">
              Enter your work email for product updates or a tailored walkthrough.
            </p>

            {submitted ? (
              <div className="mt-4 flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-3 text-[13px] font-medium text-[#166534]">
                <CheckCircle2 size={16} className="shrink-0 text-[#16A34A]" />
                <span>
                  Request recorded for preview. Book a demo anytime above.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center"
              >
                <label htmlFor="footer-work-email" className="sr-only">
                  Enter your work email
                </label>
                <input
                  id="footer-work-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-12 flex-1 rounded-full border border-[#E4E4E7] bg-white px-5 text-[14px] text-[#131225] placeholder:text-[#71717A] focus:border-[#635BFF] focus:outline-none"
                />
                <ButtonV2
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="shrink-0"
                >
                  Request info
                </ButtonV2>
              </form>
            )}
          </div>
        </div>
        </AxReveal>

        {/* Bottom Copyright Divider Row matching axnix-slice-8 */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E4E4E7] pt-7 text-[13px] text-[#52525B] sm:flex-row">
          <div>
            &copy; 2026 High Tech Infosystems Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <Link
              href="/v1"
              className="transition-colors hover:text-[#131225]"
            >
              Previous Design (/v1)
            </Link>
            <Link
              href="/login"
              className="transition-colors hover:text-[#131225]"
            >
              Workspace Sign in
            </Link>
          </div>
        </div>
      </ContainerV2>
    </footer>
  );
}
