"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Eye,
  EyeSlash,
  UsersThree,
  PhoneCall,
  ChatCircleText,
  GitBranch,
  Kanban,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";
import { HtiOneLogoMark } from "@/components/sections/SiteHeader";

const GLASS_PRODUCTS = [
  { name: "HRVeda", icon: UsersThree },
  { name: "HTICall", icon: PhoneCall },
  { name: "HTIChat", icon: ChatCircleText },
  { name: "HTIOmni", icon: GitBranch },
  { name: "HTICRM", icon: Kanban },
] as const;

/**
 * Dedicated 50/50 Split Authentication Page (/login).
 * Left 50%: Deep forest (#0B241B) with max-250px editorial photo & overlapping
 * frosted-glass 5-product bar.
 * Right 50%: Clean neutral login form.
 */
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* LEFT 50%: Deep Forest Brand & Visual Canvas */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-deep-forest px-6 py-8 text-text-on-forest md:px-12 md:py-12">
        {/* Subtle Dot-Grid Background */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 45%, rgba(212, 244, 120, 0.08), transparent 55%), radial-gradient(rgba(162, 185, 171, 0.14) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 24px 24px",
          }}
          aria-hidden="true"
        />

        {/* Top Brand Lockup */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5 text-text-on-forest">
            <HtiOneLogoMark className="h-8 w-8" />
            <span className="font-heading text-[18px] font-medium tracking-[-0.02em]">
              HTI One
            </span>
          </Link>
        </div>

        {/* Center Editorial Copy + Max-250px Photo + Frosted Glass Product Overlay */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 my-8 flex flex-col gap-6"
        >
          <div className="max-w-[460px]">
            <h1 className="font-heading text-[34px] font-medium leading-[1.12] tracking-[-0.03em] text-text-on-forest md:text-[42px]">
              One login for{" "}
              <span className="font-serif italic font-normal text-lime">
                every team.
              </span>
            </h1>
            <p className="mt-3.5 text-[15px] leading-[1.6] text-text-on-forest-muted">
              Sign in once to open your hiring pipeline, business calls, WhatsApp inbox,
              campaigns, and CRM from one workspace.
            </p>
          </div>

          {/* Max-250px Workplace Photograph with Overlapping Frosted-Glass Product Dock */}
          <div className="relative pb-2">
            <div className="overflow-hidden rounded-[12px] border border-[#224A3A] bg-[#12372A] shadow-[0_14px_38px_rgba(0,0,0,0.28)]">
              <img
                src="/assets/images/hero-workplace.jpg"
                alt="Operations lead working on a laptop inside a modern Indian workplace"
                className="hti-photo-grade h-[220px] max-h-[250px] w-full object-cover object-top sm:h-[250px]"
              />
            </div>

            {/* Frosted-Glass 5-Product Overlay Strip */}
            <div className="relative z-10 mx-3 -mt-9 rounded-[12px] border border-white/15 bg-[#0B241B]/80 px-3 py-3 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_rgba(0,0,0,0.32)] sm:mx-5">
              <div className="grid grid-cols-5 gap-1.5">
                {GLASS_PRODUCTS.map((product) => {
                  const Icon = product.icon;
                  return (
                    <div
                      key={product.name}
                      className="flex flex-col items-center gap-1.5 text-center"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-white/15 bg-white/[0.08] text-lime shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="font-heading text-[11px] font-medium text-[#F6F7F2]">
                        {product.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Company Footer */}
        <div className="relative z-10 border-t border-forest-border pt-5 text-[12px] text-text-on-forest-muted">
          <span>High Tech Infosystems Pvt. Ltd.</span>
        </div>
      </aside>

      {/* RIGHT 50%: Clean Editorial Login Form */}
      <main className="flex flex-col justify-between bg-bg-main px-6 py-8 md:px-12 md:py-12">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:text-forest"
          >
            <ArrowLeft size={14} />
            <span>Back to HTI One</span>
          </Link>

          <Link
            href="/#pricing"
            className="text-[13px] font-medium text-forest hover:text-deep-forest"
          >
            New here? Start free →
          </Link>
        </div>

        {/* Centered Form Container */}
        <div className="mx-auto my-10 w-full max-w-[400px]">
          {!submitted ? (
            <>
              <div>
                <h2 className="font-heading text-[28px] font-medium leading-[1.2] tracking-[-0.025em] text-text-primary">
                  Sign in to your workspace
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                  Use your company credentials to access all enabled HTI One modules.
                </p>
              </div>

              {/* SSO Button (Prototype) */}
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[8px] border border-border-default bg-bg-white px-4 text-[14px] font-medium text-text-primary shadow-[var(--hti-shadow-xs)] transition-colors hover:bg-bg-secondary/60 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-border-default" />
                <span className="text-[12px] text-text-secondary">
                  or sign in with email
                </span>
                <span className="h-px flex-1 bg-border-default" />
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <InputField
                  label="Work email"
                  type="email"
                  required
                  placeholder="priya@acmeservices.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="text-[14px] font-medium leading-[1.4] text-text-primary"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotNotice((prev) => !prev)}
                      className="text-[12px] font-medium text-forest hover:text-deep-forest cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative flex items-center">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="min-h-[48px] w-full rounded-[10px] border border-border-default bg-bg-white px-3.5 py-2.5 pr-11 text-[15px] text-text-primary placeholder:text-text-secondary/70 transition-colors hover:border-border-strong focus:border-forest focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-[6px] text-text-secondary hover:text-text-primary cursor-pointer"
                    >
                      {showPassword ? <EyeSlash size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {forgotNotice && (
                  <div className="rounded-[8px] border border-border-default bg-bg-white px-3.5 py-2.5 text-[12px] text-text-secondary">
                    Prototype preview: Password reset emails are disabled in this static
                    demonstration.
                  </div>
                )}

                <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-text-secondary select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded-[4px] border-border-strong accent-forest"
                  />
                  <span>Keep me signed in on this browser</span>
                </label>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  rightIcon={<ArrowRight size={16} weight="bold" />}
                  className="mt-1 rounded-[8px]"
                >
                  Sign in to workspace
                </Button>
              </form>
            </>
          ) : (
            <div className="rounded-[12px] border border-border-default bg-bg-white p-6 shadow-[var(--hti-shadow-sm)]">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-success-surface text-success">
                <CheckCircle size={22} />
              </div>
              <h2 className="mt-4 font-heading text-[22px] font-medium text-text-primary">
                Prototype sign-in verified
              </h2>
              <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                In a live deployment,{" "}
                <strong className="font-medium text-text-primary">
                  {email || "your workspace account"}
                </strong>{" "}
                would now open the unified HTI One console with HRVeda, HTICall,
                HTIChat, HTIOmni, and HTICRM.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="forest" href="/" className="rounded-[8px]">
                  Return to landing page
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setSubmitted(false)}
                  className="rounded-[8px]"
                >
                  Reset form
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Vertical Balance Spacer */}
        <div aria-hidden="true" />
      </main>
    </div>
  );
}
