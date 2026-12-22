"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
  productCategories,
  productStatuses,
  products,
  type Product,
  type ProductCategory,
  type ProductStatus,
} from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./ui";

type Filter = ProductCategory | "all";
type StatusFilter = ProductStatus | "all";

function matches(p: Product, query: string) {
  if (!query.trim()) return true;
  const q = query.trim().toLowerCase();
  return [p.name, p.shortName, p.description, p.category, p.categoryLabel, p.status]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

export function ProductBrowser({ featured }: { featured: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const results = useMemo(
    () =>
      products.filter(
        (p) =>
          matches(p, query) &&
          (category === "all" || p.category === category) &&
          (status === "all" || p.status === status),
      ),
    [query, category, status],
  );

  const filtering =
    query.trim().length > 0 || category !== "all" || status !== "all";

  const reset = () => {
    setQuery("");
    setCategory("all");
    setStatus("all");
  };

  const chip = (active: boolean) =>
    `eyebrow rounded-[3px] border px-3.5 py-2.5 transition-all duration-200 ${
      active
        ? "border-ink bg-ink text-paper"
        : "border-rule bg-surface text-muted hover:border-rule-strong hover:text-ink"
    }`;

  return (
    <>
      {/* Featured */}
      {featured.length > 0 && !filtering && (
        <section aria-labelledby="featured-heading" className="border-b border-rule pb-16">
          <div className="flex items-baseline justify-between gap-6">
            <h2 id="featured-heading" className="eyebrow text-faint">
              Featured
            </h2>
            <span className="numeral text-[11px] text-faint">
              {String(featured.length).padStart(2, "0")}
            </span>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06} className="h-full">
                <ProductCard product={p} index={i + 1} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Controls */}
      <section aria-labelledby="all-products-heading" className="pt-14">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="all-products-heading" className="eyebrow text-faint">
              All products
            </h2>
            <p className="numeral text-[11px] text-faint" aria-live="polite">
              {String(results.length).padStart(2, "0")} / {String(products.length).padStart(2, "0")}{" "}
              shown
            </p>
          </div>

          {/* Search */}
          <div className="relative">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <Search
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint"
            />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, category or description…"
              className="h-12 w-full rounded-[3px] border border-rule bg-surface pl-11 pr-11 text-[15px] text-ink placeholder:text-faint focus:border-copper focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[3px] text-muted transition-colors hover:bg-paper-deep hover:text-ink"
              >
                <X size={15} strokeWidth={1.7} />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="flex flex-col gap-4 border-y border-rule py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow mr-1 text-faint">Category</span>
              <button
                type="button"
                onClick={() => setCategory("all")}
                aria-pressed={category === "all"}
                className={chip(category === "all")}
              >
                All
              </button>
              {productCategories.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setCategory(c.value)}
                  aria-pressed={category === c.value}
                  className={chip(category === c.value)}
                >
                  {c.label} <span className="opacity-50">{c.count}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <span className="eyebrow mr-1 text-faint">Status</span>
              <button
                type="button"
                onClick={() => setStatus("all")}
                aria-pressed={status === "all"}
                className={chip(status === "all")}
              >
                All
              </button>
              {productStatuses.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setStatus(s.value)}
                  aria-pressed={status === s.value}
                  className={chip(status === s.value)}
                >
                  {s.label} <span className="opacity-50">{s.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i, 5) * 0.05} className="h-full">
                <ProductCard product={p} index={i + 1} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-[4px] border border-dashed border-rule-strong bg-surface px-6 py-16 text-center">
            <p className="mx-auto max-w-[36ch] text-[17px] font-medium tracking-[-0.02em] text-ink">
              No products match your search.
            </p>
            <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-[1.6] text-muted">
              Try a different term, or clear the filters to see the full VELINKIT collection.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-7 inline-flex h-11 items-center gap-2 rounded-[3px] border border-ink px-5 text-[13px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}
