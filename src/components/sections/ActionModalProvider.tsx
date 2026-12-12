"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X, CheckCircle, ArrowRight, Check } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";
import { ProductIcon } from "@/components/ui/ProductIcon";
import { HTI_PRODUCTS } from "@/lib/tokens";

export type PrototypeModalMode = "start-free" | "book-demo" | "login" | null;

interface ActionModalContextValue {
  openModal: (mode: Exclude<PrototypeModalMode, null>, preselectedProduct?: string) => void;
  closeModal: () => void;
}

const ActionModalContext = createContext<ActionModalContextValue | null>(null);

export function useActionModal(): ActionModalContextValue {
  const ctx = useContext(ActionModalContext);
  if (!ctx) {
    throw new Error("useActionModal must be used inside ActionModalProvider");
  }
  return ctx;
}

const MODAL_COPY: Record<
  Exclude<PrototypeModalMode, null>,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    submitLabel: string;
    successTitle: string;
    successBody: string;
  }
> = {
  "start-free": {
    eyebrow: "Prototype · Start Free",
    title: "Create your HTI One workspace",
    subtitle:
      "Start with one product or connect all five. This interactive prototype demonstrates the onboarding step without submitting data to a server.",
    submitLabel: "Preview workspace setup",
    successTitle: "Prototype workspace preview ready",
    successBody:
      "In a live deployment, this step provisions your HTI One workspace under one login. No data was stored or transmitted.",
  },
  "book-demo": {
    eyebrow: "Prototype · Book a Demo",
    title: "Schedule a guided walkthrough",
    subtitle:
      "See how HRVeda, HTICall, HTIChat, HTIOmni, and HTICRM operate together for your team. Prototype preview only.",
    submitLabel: "Simulate demo request",
    successTitle: "Prototype demo request simulated",
    successBody:
      "In a live deployment, our product team would confirm a tailored session for your selected tools. No backend submission occurred.",
  },
  login: {
    eyebrow: "Prototype · One Login",
    title: "Sign in to HTI One",
    subtitle:
      "One account connects your recruitment, calling, chat, campaigns, and CRM console. Prototype preview only.",
    submitLabel: "Simulate sign in",
    successTitle: "Prototype authentication preview",
    successBody:
      "This demonstrates the unified HTI One sign-in entry point. No credentials were verified or transmitted.",
  },
};

export function ActionModalProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<PrototypeModalMode>(null);
  const [selectedProduct, setSelectedProduct] = useState<string>("HRVeda");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const openModal = useCallback(
    (nextMode: Exclude<PrototypeModalMode, null>, preselected?: string) => {
      setMode(nextMode);
      setSubmitted(false);
      if (preselected) setSelectedProduct(preselected);
    },
    []
  );

  const closeModal = useCallback(() => {
    setMode(null);
    setSubmitted(false);
  }, []);

  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, closeModal]);

  const activeCopy = mode ? MODAL_COPY[mode] : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ActionModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      <AnimatePresence>
        {mode && activeCopy && (
          <motion.div
            key="modal-backdrop"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-deep-forest/65 p-4 backdrop-blur-[2px]"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hti-prototype-modal-title"
          >
            <motion.div
              key="modal-panel"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[480px] overflow-hidden rounded-[20px] border border-border-default bg-bg-white shadow-[var(--hti-shadow-lg)]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-border-default bg-bg-main px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <ProductIcon product="htione" size="sm" variant="forest" />
                  <span className="type-eyebrow text-forest">{activeCopy.eyebrow}</span>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close dialog"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border-default bg-bg-white text-text-secondary transition-colors hover:text-text-primary cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                      <h2
                        id="hti-prototype-modal-title"
                        className="font-heading text-[24px] font-semibold leading-[1.25] tracking-[-0.02em] text-text-primary"
                      >
                        {activeCopy.title}
                      </h2>
                      <p className="mt-2 text-[14px] leading-[1.55] text-text-secondary">
                        {activeCopy.subtitle}
                      </p>
                    </div>

                    {mode !== "login" && (
                      <InputField
                        label="Full name"
                        placeholder="Priya Nair"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    )}

                    <InputField
                      label="Work email"
                      type="email"
                      placeholder="priya@company.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />

                    {mode === "book-demo" && (
                      <InputField
                        label="Company name"
                        placeholder="Mehta Staffing Services"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    )}

                    {mode !== "login" && (
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[14px] font-medium text-text-primary">
                          Starting focus (optional)
                        </span>
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                          {HTI_PRODUCTS.map((prod) => {
                            const active = selectedProduct === prod.name;
                            return (
                              <button
                                key={prod.id}
                                type="button"
                                onClick={() => setSelectedProduct(prod.name)}
                                className={`min-h-[40px] rounded-[8px] border px-2 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                                  active
                                    ? "border-forest bg-forest text-text-on-forest"
                                    : "border-border-default bg-bg-main text-text-secondary hover:border-border-strong hover:text-text-primary"
                                }`}
                              >
                                {prod.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="rounded-[10px] border border-border-default bg-bg-secondary/70 px-3.5 py-2.5 text-[12px] leading-[1.5] text-text-secondary">
                      <span className="font-semibold text-forest">Prototype notice:</span> This is
                      a static interactive preview. No form data is sent to a backend.
                    </div>

                    <div className="mt-1 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
                      <Button variant="secondary" onClick={closeModal}>
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="primary"
                        rightIcon={<ArrowRight size={15} weight="bold" />}
                      >
                        {activeCopy.submitLabel}
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-col items-start gap-4 py-2">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-success-surface text-success">
                      <CheckCircle size={22} />
                    </div>
                    <div>
                      <h2
                        id="hti-prototype-modal-title"
                        className="font-heading text-[22px] font-semibold text-text-primary"
                      >
                        {activeCopy.successTitle}
                      </h2>
                      <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                        {activeCopy.successBody}
                      </p>
                    </div>
                    <div className="flex w-full items-center justify-between rounded-[12px] border border-border-default bg-bg-main p-3.5 text-[13px]">
                      <span className="text-text-secondary">Selected starting module</span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-forest">
                        <Check size={14} weight="bold" />
                        {selectedProduct}
                      </span>
                    </div>
                    <div className="flex w-full justify-end pt-2">
                      <Button variant="forest" onClick={closeModal}>
                        Done
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ActionModalContext.Provider>
  );
}
