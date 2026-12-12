"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, CheckCircle2, ArrowRight } from "lucide-react";
import { ButtonV2, ProductIconV2 } from "./ui/PrimitivesV2";
import { PRODUCTS_V2, type ProductIdV2 } from "@/lib/tokens-v2";

export type PrototypeModalModeV2 = "start-free" | "book-demo" | "login" | null;

interface ActionModalContextV2 {
  openModal: (mode: Exclude<PrototypeModalModeV2, null>, preselectedProduct?: ProductIdV2) => void;
  closeModal: () => void;
}

const ModalCtx = createContext<ActionModalContextV2 | null>(null);

export function useActionModalV2(): ActionModalContextV2 {
  const ctx = useContext(ModalCtx);
  if (!ctx) {
    throw new Error("useActionModalV2 must be used inside ActionModalProviderV2");
  }
  return ctx;
}

const MODAL_META: Record<
  Exclude<PrototypeModalModeV2, null>,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    successTitle: string;
    successDesc: string;
  }
> = {
  "start-free": {
    eyebrow: "Interactive Prototype",
    title: "Create your HTI One workspace",
    subtitle:
      "Select a starting product to preview onboarding. Prototype preview only — no data is sent to a server.",
    ctaLabel: "Continue",
    successTitle: "Prototype workspace preview ready",
    successDesc:
      "In production, this provisions your unified HTI One workspace with single sign-in across selected modules.",
  },
  "book-demo": {
    eyebrow: "Interactive Prototype",
    title: "Schedule a product walkthrough",
    subtitle:
      "Choose the tools relevant to your team for a guided demo. Prototype interaction only.",
    ctaLabel: "Request walkthrough",
    successTitle: "Prototype demo request recorded",
    successDesc:
      "In production, High Tech Infosystems will confirm a product walkthrough tailored to your team's workflow.",
  },
  login: {
    eyebrow: "Interactive Prototype",
    title: "Sign in to HTI One",
    subtitle:
      "Access your connected workspace across recruitment, calling, chat, campaigns, and CRM.",
    ctaLabel: "Sign in",
    successTitle: "Prototype sign-in preview",
    successDesc:
      "Demonstrates single sign-in entry. No credentials were transmitted.",
  },
};

export function ActionModalProviderV2({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PrototypeModalModeV2>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductIdV2>("hrveda");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const openModal = useCallback(
    (next: Exclude<PrototypeModalModeV2, null>, product?: ProductIdV2) => {
      setMode(next);
      setSubmitted(false);
      if (product) setSelectedProduct(product);
    },
    []
  );

  const closeModal = useCallback(() => {
    setMode(null);
    setSubmitted(false);
  }, []);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, closeModal]);

  const meta = mode ? MODAL_META[mode] : null;

  return (
    <ModalCtx.Provider value={{ openModal, closeModal }}>
      {children}
      <AnimatePresence>
        {mode && meta && (
          <motion.div
            key="axnix-modal-backdrop"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="axnix-modal-title"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[520px] rounded-[20px] border border-[#E4E4E7] bg-white p-6 md:p-8 shadow-[0_24px_60px_-12px_rgba(19,18,37,0.18)]"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E4E4E7] text-[#52525B] hover:bg-[#F5F3FF] hover:text-[#131225] cursor-pointer"
              >
                <X size={18} />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F5F3FF] px-3 py-1 text-[12px] font-medium text-[#131225]">
                <span className="h-2 w-2 rounded-full bg-[#635BFF]" />
                {meta.eyebrow}
              </span>
              <h3
                id="axnix-modal-title"
                className="mt-3 text-[24px] leading-[1.2] font-medium tracking-[-0.02em] text-[#131225]"
              >
                {meta.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[20px] text-[#52525B]">
                {meta.subtitle}
              </p>

              {!submitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="mt-6 space-y-4"
                >
                  {mode !== "login" && (
                    <div>
                      <label className="mb-1.5 block text-[13px] font-medium text-[#131225]">
                        Starting product
                      </label>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {PRODUCTS_V2.map((p) => {
                          const active = selectedProduct === p.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setSelectedProduct(p.id)}
                              className={`flex items-center gap-2 rounded-[10px] border px-3 py-2 text-left text-[13px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? "border-[#635BFF] bg-[#E8E5FF] text-[#131225]"
                                  : "border-[#E4E4E7] bg-[#F8FAFC] text-[#52525B] hover:border-[#C4B5FD]"
                              }`}
                            >
                              <ProductIconV2 productId={p.id} size="sm" />
                              <span>{p.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {mode !== "login" && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ax-name"
                          className="mb-1.5 block text-[13px] font-medium text-[#131225]"
                        >
                          Full name
                        </label>
                        <input
                          id="ax-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Priya Nair"
                          className="h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3.5 text-[14px] text-[#131225] placeholder:text-[#71717A] focus:border-[#635BFF] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ax-company"
                          className="mb-1.5 block text-[13px] font-medium text-[#131225]"
                        >
                          Company name
                        </label>
                        <input
                          id="ax-company"
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Meridian Staffing"
                          className="h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3.5 text-[14px] text-[#131225] placeholder:text-[#71717A] focus:border-[#635BFF] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="ax-email"
                      className="mb-1.5 block text-[13px] font-medium text-[#131225]"
                    >
                      Work email
                    </label>
                    <input
                      id="ax-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@company.in"
                      className="h-11 w-full rounded-[10px] border border-[#E4E4E7] bg-white px-3.5 text-[14px] text-[#131225] placeholder:text-[#71717A] focus:border-[#635BFF] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
                    <ButtonV2 variant="outline" onClick={closeModal} rollHover={false}>
                      Cancel
                    </ButtonV2>
                    <ButtonV2 type="submit" variant="primary" withArrow rollHover={false}>
                      {meta.ctaLabel}
                    </ButtonV2>
                  </div>
                </form>
              ) : (
                <div className="mt-6 rounded-[14px] border border-[#BBF7D0] bg-[#DCFCE7] p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-[#16A34A]" size={20} />
                    <div>
                      <p className="font-semibold text-[#131225]">{meta.successTitle}</p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#52525B]">
                        {meta.successDesc}
                      </p>
                      <button
                        type="button"
                        onClick={closeModal}
                        className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#4F46E5] hover:underline cursor-pointer"
                      >
                        Return to HTI One <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ModalCtx.Provider>
  );
}
