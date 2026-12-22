"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./ui";
import { primaryNav, secondaryNav, site } from "@/lib/site";
import { products } from "@/lib/products";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[3px] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-rule bg-paper/80 backdrop-blur-xl backdrop-saturate-150"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="shrink-0 transition-opacity hover:opacity-70"
          >
            <Logo size={22} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative block px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-copper transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 ${
                  isActive(pathname, item.href) ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/products"
              className="group ml-1 inline-flex h-10 items-center gap-2 rounded-[3px] bg-ink px-4 text-[13px] font-medium text-paper transition-colors duration-200 hover:bg-copper"
            >
              Explore Products
              <ArrowRight
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-rule text-ink transition-colors hover:border-ink lg:hidden"
          >
            {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 bg-paper lg:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-full flex-col overflow-y-auto px-5 pb-10 pt-[68px] sm:px-8">
              <nav aria-label="Mobile" className="mt-4">
                <ul className="divide-y divide-rule border-y border-rule">
                  {[...primaryNav, ...secondaryNav].map((item, i) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-4 text-[22px] font-medium tracking-[-0.02em] transition-colors ${
                          active ? "text-copper" : "text-ink"
                        }`}
                      >
                          {item.label}
                          <span className="eyebrow text-faint">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8">
                <p className="eyebrow text-faint">Products</p>
                <ul className="mt-3 space-y-2">
                  {products.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.id}`}
                        onClick={closeMenu}
                        className="flex items-center justify-between rounded-[3px] border border-rule bg-surface px-4 py-3 text-[14px] text-ink transition-colors hover:border-copper"
                      >
                        {p.shortName}
                        <span className="eyebrow text-copper">
                          {p.status === "live" ? "Live" : "Soon"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-10">
                <Button
                  href="/products"
                  variant="primary"
                  size="lg"
                  arrow
                  className="w-full"
                  onClick={closeMenu}
                >
                  Explore Products
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
