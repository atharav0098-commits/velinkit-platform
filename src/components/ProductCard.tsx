import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";
import { isPlaceholder } from "@/lib/site";
import { ProductPreview } from "./ProductPreview";
import { ProductIcon } from "./ProductIcon";
import { StatusBadge } from "./ui";

/**
 * Product card. CTA behaviour:
 *  - real URL configured  → opens the deployed application
 *  - placeholder detected → routes to the product detail page (never a dead link)
 */
export function ProductCard({ product, index }: { product: Product; index?: number }) {
  const configured = !isPlaceholder(product.url);
  const ctaLabel = product.status === "live" ? "Open Application" : "View Product";

  const inner = (
    <>
      <div className="relative">
        <ProductPreview product={product} className="aspect-[16/10] w-full" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <StatusBadge status={product.status} />
        </div>
        {typeof index === "number" && (
          <span className="numeral absolute right-4 top-4 text-[11px] text-faint">
            {String(index).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow text-faint">{product.categoryLabel}</p>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border border-rule bg-paper text-muted transition-colors duration-300 group-hover:border-copper/40 group-hover:text-copper"
          >
            <ProductIcon name={product.icon} size={14} />
          </span>
        </div>

        <h3 className="mt-3 text-[19px] font-medium leading-[1.25] tracking-[-0.02em] text-ink sm:text-[21px]">
          {product.name}
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">{product.description}</p>

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-3 border-t border-rule pt-4">
            <span className="eyebrow text-faint">{product.pricing.label}</span>
            <span
              className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors duration-200 ${
                configured ? "text-ink group-hover:text-copper" : "text-muted"
              }`}
            >
              {ctaLabel}
              <ArrowUpRight
                size={14}
                strokeWidth={1.75}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </div>
    </>
  );

  const cls =
    "group flex h-full flex-col overflow-hidden rounded-[4px] border border-rule bg-surface transition-all duration-300 ease-out hover:-translate-y-1 hover:border-copper/45 hover:shadow-[0_18px_40px_-24px_rgba(20,20,20,0.35)]";

  if (configured) {
    return (
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${ctaLabel} — ${product.name} (opens in a new tab)`}
        className={cls}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={`/products/${product.id}`}
      aria-label={`${product.name} — product details`}
      className={cls}
    >
      {inner}
    </Link>
  );
}
