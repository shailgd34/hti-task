"use client";

import React from "react";
import Link from "next/link";
import { ContainerV2, HtiOneMarkV2 } from "./ui/PrimitivesV2";
import { useActionModalV2 } from "./ActionModalProviderV2";

export function FooterV2() {
  const { openModal } = useActionModalV2();

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#E9E9EC] bg-white py-14 md:py-16">
      <ContainerV2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <HtiOneMarkV2 theme="light" size={32} />
              <span className="font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#1A1A31]">
                HTI One
              </span>
            </Link>
            <p className="mt-4 max-w-[300px] text-[14px] leading-[22px] text-[#515164]">
              Unified AI business platform connecting recruitment, calling, customer chat, campaigns, and CRM for Indian small and mid-sized businesses.
            </p>
            <p className="mt-4 text-[13px] font-semibold text-[#1A1A31]">
              High Tech Infosystems Pvt. Ltd.
            </p>
          </div>

          {/* Product Columns */}
          <div className="lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A31]">
              Products
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#515164]">
              {[
                ["HRVeda", "hrveda"],
                ["HTICall", "hticall"],
                ["HTIChat", "htichat"],
                ["HTIOmni", "htiomni"],
                ["HTICRM", "hticrm"],
              ].map(([label, id]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(id)}
                    className="hover:text-[#C60F35] cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A31]">
              Solutions
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#515164]">
              {[
                "Staffing agencies",
                "HR teams",
                "Customer support",
                "Sales and operations",
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => jumpTo("solutions")}
                    className="hover:text-[#C60F35] cursor-pointer"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Resources */}
          <div className="lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A31]">
              Company & Resources
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#515164]">
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("about")}
                  className="hover:text-[#C60F35] cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal("book-demo")}
                  className="hover:text-[#C60F35] cursor-pointer"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("platform")}
                  className="hover:text-[#C60F35] cursor-pointer"
                >
                  Product information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpTo("faq")}
                  className="hover:text-[#C60F35] cursor-pointer"
                >
                  Help and support
                </button>
              </li>
            </ul>
          </div>

          {/* Legal (Transparent Pending Destinations — no invented legal URLs) */}
          <div className="lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A31]">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#61616D]">
              <li>
                <span title="Destination URL pending publication">
                  Privacy policy (Pending)
                </span>
              </li>
              <li>
                <span title="Destination URL pending publication">
                  Terms of service (Pending)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Version Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E9E9EC] pt-6 text-[13px] text-[#61616D] sm:flex-row sm:items-center">
          <p>
            © 2026 High Tech Infosystems Pvt. Ltd. · HTI One
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/v1"
              className="font-medium text-[#515164] hover:text-[#C60F35]"
            >
              Previous Forest/Lime UI (/v1)
            </Link>
            <span className="text-[#D3D3D8]">•</span>
            <Link
              href="/login"
              className="font-medium text-[#515164] hover:text-[#C60F35]"
            >
              Workspace Login
            </Link>
          </div>
        </div>
      </ContainerV2>
    </footer>
  );
}
