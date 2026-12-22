import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bell } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button, Reveal } from "@/components/ui";
import { getProduct, products } from "@/lib/products";
import { updateTypeLabels, updates } from "@/lib/updates";

export const metadata: Metadata = {
  title: "Updates",
  description:
    "Product launches, improvements, fixes and company announcements from VELINKIT — the changelog for the VELINKIT software ecosystem.",
  alternates: { canonical: "/updates" },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default function UpdatesPage() {
  return (
    <>
      <PageHeader
        index="04"
        label="Updates"
        title={
          <>
            What&rsquo;s new at <span className="editorial text-copper">VELINKIT.</span>
          </>
        }
        description="New product launches, improvements, feature releases, fixes and company announcements — recorded here as they happen."
      />

      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        {updates.length > 0 ? (
          <ol className="border-t border-rule">
            {updates.map((u, i) => {
              const product = u.productId ? getProduct(u.productId) : undefined;
              return (
                <Reveal as="li" key={u.id} delay={i * 0.05}>
                  <article className="group grid grid-cols-1 gap-x-8 gap-y-3 border-b border-rule py-8 transition-colors duration-300 hover:border-copper/50 sm:grid-cols-12">
                    <div className="sm:col-span-3">
                      <p className="numeral text-[12px] text-faint">{formatDate(u.date)}</p>
                      <p className="eyebrow mt-2 text-copper">{updateTypeLabels[u.type]}</p>
                    </div>
                    <div className="sm:col-span-9">
                      <h2 className="text-[20px] font-medium tracking-[-0.02em] text-ink">
                        {u.title}
                      </h2>
                      <p className="mt-2.5 max-w-[62ch] text-[15.5px] leading-[1.65] text-muted">
                        {u.summary}
                      </p>
                      {product && (
                        <Link
                          href={`/products/${product.id}`}
                          className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-medium text-ink transition-colors hover:text-copper"
                        >
                          {product.shortName}
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.7}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ol>
        ) : (
          /* ── Empty state ── */
          <div className="rounded-[4px] border border-dashed border-rule-strong bg-surface px-6 py-16 text-center sm:py-20">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-[3px] border border-rule bg-paper text-copper">
              <Bell size={19} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className="mx-auto mt-6 max-w-[30ch] text-[22px] font-medium tracking-[-0.02em] text-ink sm:text-[26px]">
              No updates published yet.
            </h2>
            <p className="mx-auto mt-3.5 max-w-[52ch] text-[15.5px] leading-[1.65] text-muted">
              We haven&rsquo;t posted anything to the changelog so far. When we launch a product,
              ship a feature, or have company news to share, it will appear here first.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/products" variant="dark" arrow>
                Browse products
              </Button>
              <Button href="/contact" variant="outline">
                Ask us anything
              </Button>
            </div>
            <p className="eyebrow mx-auto mt-10 max-w-[46ch] leading-[1.7] text-faint">
              {products.length} products currently in the ecosystem · changelog maintained
              manually
            </p>
          </div>
        )}
      </div>
    </>
  );
}
