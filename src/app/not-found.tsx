import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist on the VELINKIT website.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative overflow-hidden border-b border-rule">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow flex items-baseline gap-3 text-muted">
              <span className="numeral text-copper">404</span>
              <span>Page not found</span>
            </p>

            <h1 className="display-tight mt-7 text-[clamp(2.4rem,6vw,4.4rem)] font-medium text-ink">
              This page has moved on{" "}
              <span className="editorial text-copper">without us.</span>
            </h1>

            <p className="mt-6 max-w-[52ch] text-[16.5px] leading-[1.68] text-muted">
              The address you followed doesn&rsquo;t exist on the VELINKIT website. It may have
              been renamed, or the link that brought you here may be out of date.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/" variant="dark" size="lg" arrow>
                Back to homepage
              </Button>
              <Button href="/products" variant="outline" size="lg">
                Browse products
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[4px] border border-rule bg-surface p-6">
              <p className="eyebrow flex items-center gap-2 text-faint">
                <Search size={13} strokeWidth={1.7} aria-hidden="true" />
                Go straight to a product
              </p>
              <ul className="mt-5 divide-y divide-rule border-t border-rule">
                {products.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.id}`}
                      className="group flex items-center justify-between gap-4 py-3.5 text-[15px] text-ink transition-colors hover:text-copper"
                    >
                      {p.name}
                      <ArrowLeft
                        size={14}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="rotate-180 text-rule-strong transition-all duration-200 group-hover:translate-x-1 group-hover:text-copper"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
