import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { isPlaceholder, site } from "@/lib/site";
import { ProductPreview } from "@/components/ProductPreview";
import { ProductIcon } from "@/components/ProductIcon";
import { StatusBadge, Button, Reveal } from "@/components/ui";
import { ProductCard } from "@/components/ProductCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.shortName,
    description: product.description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title: `${product.name} — VELINKIT`,
      description: product.description,
      url: `${site.url}/products/${product.id}`,
      siteName: site.name,
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const configured = !isPlaceholder(product.url);
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  const facts: { label: string; value: string; accent?: boolean }[] = [
    { label: "Category", value: product.categoryLabel },
    { label: "Status", value: product.status === "live" ? "Live" : "Coming soon", accent: true },
    { label: "Pricing", value: product.pricing.label },
    { label: "Publisher", value: site.name },
    { label: "Type", value: "Independent web application" },
    { label: "Access", value: "Runs on its own deployment" },
  ];

  return (
    <>
      {/* Header */}
      <header className="border-b border-rule">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="pt-8">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft
                size={14}
                strokeWidth={1.7}
                className="transition-transform duration-200 group-hover:-translate-x-1"
              />
              Back to Products
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 pb-14 pt-10 sm:pb-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div
                aria-hidden="true"
                className="mb-7 flex h-14 w-14 items-center justify-center rounded-[4px] border border-rule bg-surface text-copper shadow-[0_10px_30px_-24px_rgba(20,20,20,0.6)]"
              >
                <ProductIcon name={product.icon} size={24} strokeWidth={1.4} />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow text-faint">{product.categoryLabel}</span>
                <span className="h-3 w-px bg-rule-strong" aria-hidden="true" />
                <StatusBadge status={product.status} />
              </div>

              <Reveal>
                <h1 className="display-tight mt-6 text-[clamp(2.1rem,5vw,3.6rem)] font-medium text-ink">
                  {product.name}
                </h1>
              </Reveal>

              <Reveal delay={0.06}>
                <p className="mt-6 max-w-[54ch] text-[16.5px] leading-[1.68] text-muted sm:text-[18px]">
                  {product.description}
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {configured ? (
                    <Button
                      href={product.url}
                      external
                      variant="primary"
                      size="lg"
                      arrow
                    >
                      Open Application
                    </Button>
                  ) : (
                    <Button variant="primary" size="lg" disabled>
                      Open Application
                    </Button>
                  )}
                  <Button href="/products" variant="outline" size="lg">
                    Browse all products
                  </Button>
                </div>
              </Reveal>

              {!configured && (
                <Reveal delay={0.16}>
                  <p className="mt-5 max-w-[54ch] rounded-[3px] border border-copper/30 bg-copper-wash px-4 py-3.5 text-[13.5px] leading-[1.6] text-copper-deep">
                    <strong className="font-semibold">Configuration needed.</strong> The deployment
                    URL for this product has not been set. Replace{" "}
                    <code className="font-mono text-[12.5px]">{product.url}</code> in{" "}
                    <code className="font-mono text-[12.5px]">src/lib/products.ts</code> to
                    activate this button.
                  </p>
                </Reveal>
              )}
            </div>

            <div className="lg:col-span-5">
              <dl className="divide-y divide-rule border-y border-rule">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-6 py-3.5">
                    <dt className="eyebrow text-faint">{f.label}</dt>
                    <dd
                      className={`text-right text-[14.5px] font-medium ${
                        f.accent ? "text-copper" : "text-ink"
                      }`}
                    >
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* Preview */}
      <section aria-labelledby="preview-heading" className="border-b border-rule">
        <div className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <h2 id="preview-heading" className="eyebrow text-faint">
            Interface study
          </h2>
          <Reveal>
            <div className="mt-5 overflow-hidden rounded-[4px] border border-rule">
              <ProductPreview product={product} className="aspect-[16/9] w-full" />
            </div>
          </Reveal>
          <p className="mt-4 max-w-[62ch] text-[13px] leading-[1.6] text-faint">
            An abstract illustration of the product&rsquo;s category — not a screenshot. Official
            product imagery is published alongside the application itself.
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="capabilities-heading" className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-x-10 gap-y-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-3">
            <h2 id="capabilities-heading" className="eyebrow flex items-baseline gap-3 text-faint">
              <span className="numeral text-copper">01</span>
              <span className="text-muted">What it does</span>
            </h2>
          </div>
          <div className="lg:col-span-9">
            <p className="max-w-[60ch] text-[17px] leading-[1.7] text-ink sm:text-[19px]">
              {product.longDescription}
            </p>

            <ul className="mt-9 border-t border-rule">
              {product.capabilities.map((c, i) => (
                <li
                  key={c}
                  className="group flex items-start gap-5 border-b border-rule py-5 transition-colors duration-300 hover:border-copper/50"
                >
                  <span className="numeral pt-1 text-[11px] text-copper">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[15.5px] leading-[1.6] text-ink">{c}</span>
                  <Check
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-rule-strong transition-colors group-hover:text-copper"
                  />
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-[62ch] text-[13px] leading-[1.6] text-faint">
              Capability lists are kept strictly to what VELINKIT has published for this product.
              Detailed documentation ships with the application.
            </p>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading">
          <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
            <div className="flex items-baseline justify-between gap-6 border-b border-rule pb-5">
              <h2 id="related-heading" className="eyebrow text-faint">
                More from VELINKIT
              </h2>
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 text-[13px] font-medium text-ink transition-colors hover:text-copper"
              >
                All products
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.7}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.06} className="h-full">
                  <ProductCard product={p} index={i + 1} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
