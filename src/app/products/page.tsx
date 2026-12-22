import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProductBrowser } from "@/components/ProductBrowser";
import { featuredProducts, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the VELINKIT ecosystem — independent software products for careers, business and everyday productivity, built and operated by VELINKIT.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        index="01"
        label="Products"
        title={
          <>
            The VELINKIT <span className="editorial text-copper">ecosystem.</span>
          </>
        }
        description="A growing collection of software designed to make everyday tasks easier. Every product here is developed, owned and operated by VELINKIT — each one independent, and each one built to solve a specific problem."
      >
        <dl className="grid max-w-2xl grid-cols-2 gap-6 border-t border-rule pt-6 sm:grid-cols-3">
          <div>
            <dt className="eyebrow text-faint">Products</dt>
            <dd className="numeral mt-2 text-[20px] font-medium text-ink">
              {String(products.length).padStart(2, "0")}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-faint">Live now</dt>
            <dd className="numeral mt-2 text-[20px] font-medium text-copper">
              {String(products.filter((p) => p.status === "live").length).padStart(2, "0")}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-faint">Categories</dt>
            <dd className="numeral mt-2 text-[20px] font-medium text-ink">
              {String(new Set(products.map((p) => p.category)).size).padStart(2, "0")}
            </dd>
          </div>
        </dl>
      </PageHeader>

      <div className="mx-auto w-full max-w-[1240px] px-5 pb-24 sm:px-8 lg:px-12">
        <ProductBrowser featured={featuredProducts} />
      </div>
    </>
  );
}
