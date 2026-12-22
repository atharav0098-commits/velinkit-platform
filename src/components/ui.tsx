"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import Link from "next/link";

/* ── Reveal ───────────────────────────────────────────────────── */

export function Reveal({
  children,
  delay = 0,
  y = 16,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/* ── Button ───────────────────────────────────────────────────── */

type ButtonVariant = "primary" | "dark" | "outline" | "quiet";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-copper text-white hover:bg-copper-deep border border-copper hover:border-copper-deep",
  dark: "bg-ink text-paper hover:bg-ink-soft border border-ink",
  outline:
    "bg-transparent text-ink border border-rule-strong hover:border-ink hover:bg-surface",
  quiet:
    "bg-transparent text-muted border border-transparent hover:text-ink hover:border-rule",
};

const sizes = {
  md: "h-11 px-5 text-[13px]",
  lg: "h-13 px-7 text-[14px]",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  arrow = false,
  external = false,
  className = "",
  disabled = false,
  title,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
  arrow?: boolean;
  external?: boolean;
  className?: string;
  disabled?: boolean;
  title?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-[3px] font-medium tracking-[0.01em] transition-all duration-200 ease-out ${variants[variant]} ${sizes[size]} ${disabled ? "pointer-events-none opacity-45" : ""} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <svg
          width="13"
          height="13"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-200 ease-out group-hover:translate-x-1"
        >
          <path
            d="M2 7h10M8 3l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      )}
    </>
  );

  if (href && !disabled) {
    const isExternal = external || href.startsWith("http") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={href}
          className={cls}
          title={title}
          onClick={onClick}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} title={title} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick} title={title} disabled={disabled}>
      {inner}
    </button>
  );
}

/* ── Section scaffolding ──────────────────────────────────────── */

export function Section({
  id,
  index,
  label,
  children,
  className = "",
  tone = "paper",
  divider = true,
}: {
  id?: string;
  index: string;
  label: string;
  children: ReactNode;
  className?: string;
  tone?: "paper" | "dark";
  divider?: boolean;
}) {
  const isDark = tone === "dark";
  return (
    <section
      id={id}
      className={`${divider ? `border-t ${isDark ? "border-ink/30" : "border-rule"}` : ""} ${className}`}
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-10 lg:grid-cols-12">
          <div className="lg:col-span-3 xl:col-span-2">
            <div className="pt-10 lg:sticky lg:top-28 lg:pt-16">
              <div
                className={`eyebrow flex items-baseline gap-3 ${
                  isDark ? "text-paper/65" : "text-faint"
                }`}
              >
                <span className="numeral text-copper">{index}</span>
                <span className={isDark ? "text-paper/70" : "text-muted"}>{label}</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-9 xl:col-span-10 lg:pt-16 pb-16 pt-8 sm:pb-24 lg:pb-28">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  description,
  tone = "paper",
  size = "lg",
}: {
  title: ReactNode;
  description?: ReactNode;
  tone?: "paper" | "dark";
  size?: "lg" | "md";
}) {
  const isDark = tone === "dark";
  return (
    <Reveal className="max-w-[62ch]">
      <h2
        className={`display-tight font-medium ${
          size === "lg"
            ? "text-[clamp(2rem,4.4vw,3.4rem)]"
            : "text-[clamp(1.6rem,3vw,2.4rem)]"
        } ${isDark ? "text-paper" : "text-ink"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-[54ch] text-[16px] leading-[1.65] sm:text-[17px] ${
            isDark ? "text-paper/65" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

/* ── Badges ───────────────────────────────────────────────────── */

export function StatusBadge({ status }: { status: "live" | "coming-soon" }) {
  const live = status === "live";
  return (
    <span
      className={`eyebrow inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-1.5 ${
        live
          ? "border-copper/30 bg-copper-wash text-copper"
          : "border-rule bg-paper-deep text-muted"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${live ? "bg-copper" : "bg-faint"}`}
        aria-hidden="true"
      />
      {live ? "Live" : "Coming soon"}
    </span>
  );
}
