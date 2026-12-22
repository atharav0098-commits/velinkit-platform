import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lightbulb, Layers, Gauge, RefreshCw } from "lucide-react";
import { Button, Reveal, Section, SectionHeading, StatusBadge } from "@/components/ui";
import { ProductCard } from "@/components/ProductCard";
import { EcosystemDiagram } from "@/components/EcosystemDiagram";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "VELINKIT — Technology That Moves You Forward",
  description:
    "VELINKIT is an independent software company building thoughtful digital products that simplify work, improve productivity, and make technology more useful for everyone.",
  alternates: { canonical: "/" },
};

const principles = [
  {
    n: "01",
    title: "Simplicity",
    body: "Making complex tasks easier through intuitive software.",
  },
  {
    n: "02",
    title: "Innovation",
    body: "Using modern technology to build better digital experiences.",
  },
  {
    n: "03",
    title: "Accessibility",
    body: "Creating useful tools that more people can access and benefit from.",
  },
];

const approach = [
  {
    icon: Layers,
    title: "Purposeful Products",
    body: "Every product should solve a meaningful problem.",
  },
  {
    icon: Gauge,
    title: "Thoughtful Experiences",
    body: "Simple interfaces with carefully considered details.",
  },
  {
    icon: Lightbulb,
    title: "Modern Technology",
    body: "Built using modern technologies and continuously improved.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Innovation",
    body: "Always exploring better ways to make software useful.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── 01 · HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="grid-lines pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:pb-24 lg:pt-24">
            <div className="lg:col-span-7 xl:col-span-6">
              <Reveal>
                <p className="eyebrow inline-flex items-center gap-3 text-muted">
                  <span className="h-px w-8 bg-copper" aria-hidden="true" />
                  Independent Software Company
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 className="display-tight mt-7 text-[clamp(2.6rem,6.6vw,5rem)] font-medium text-ink">
                  Software for a world that{" "}
                  <span className="editorial text-copper">never stops moving.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.16}>
                <p className="mt-7 max-w-[52ch] text-[16.5px] leading-[1.68] text-muted sm:text-[18px]">
                  VELINKIT builds thoughtful digital products that simplify work, improve
                  productivity, and make technology more useful for everyone.
                </p>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button href="/products" variant="primary" size="lg" arrow>
                    Explore Our Products
                  </Button>
                  <Button href="/about" variant="outline" size="lg">
                    Discover VELINKIT
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.32}>
                <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-rule pt-6">
                  <div>
                    <dt className="eyebrow text-faint">Products</dt>
                    <dd className="numeral mt-2 text-[22px] font-medium text-ink">
                      {String(products.length).padStart(2, "0")}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-faint">Ecosystem</dt>
                    <dd className="mt-2 text-[15px] font-medium text-ink">Independent</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-faint">Status</dt>
                    <dd className="mt-2 text-[15px] font-medium text-copper">Live</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-5 xl:col-span-6">
              <div className="mx-auto w-full max-w-[560px] lg:max-w-none">
                <EcosystemDiagram />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Material band ─────────────────────────────────────── */}
      <div className="relative overflow-hidden border-y border-rule">
        <Image
          src="/images/hero.jpg"
          alt="Macro study of a copper trace on warm paper, reflecting VELINKIT's focus on connection and craft"
          width={1536}
          height={1024}
          sizes="100vw"
          className="h-[240px] w-full object-cover object-center sm:h-[300px] lg:h-[360px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-transparent"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
            <p className="max-w-[16ch] text-[clamp(1.5rem,3.4vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-[34ch] text-[14.5px] text-muted">{site.supporting}</p>
          </div>
        </div>
      </div>

      {/* ── 02 · COMPANY INTRODUCTION ────────────────────────── */}
      <Section index="01" label="Company" divider={false}>
        <SectionHeading
          title={
            <>
              Useful technology. <span className="editorial">Thoughtfully</span> built.
            </>
          }
          description="We believe great software should feel simple. Our focus is creating practical digital products that solve everyday problems through thoughtful design and reliable technology."
        />

        <ul className="mt-14 border-t border-rule">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 0.07}>
              <div className="group grid grid-cols-1 items-baseline gap-x-8 gap-y-2 border-b border-rule py-7 transition-colors duration-300 hover:border-copper/50 sm:grid-cols-12 sm:py-8">
                <span className="numeral text-[12px] text-copper sm:col-span-1">{p.n}</span>
                <h3 className="text-[20px] font-medium tracking-[-0.02em] text-ink sm:col-span-4 sm:text-[24px]">
                  {p.title}
                </h3>
                <p className="max-w-[52ch] text-[15px] leading-[1.6] text-muted sm:col-span-7 sm:text-[16px]">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ── 03 · PRODUCT ECOSYSTEM ───────────────────────────── */}
      <Section index="02" label="Products">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            title="Explore our products."
            description="A growing collection of software designed to make everyday tasks easier."
          />
          <Reveal delay={0.1} className="shrink-0">
            <Button href="/products" variant="outline" arrow className="w-full sm:w-auto">
              View all products
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.07} className="h-full">
              <ProductCard product={p} index={i + 1} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 flex flex-wrap items-center gap-3 text-[13.5px] text-muted">
            <StatusBadge status="live" />
            Every application above is owned, developed and operated by VELINKIT, and runs as an
            independent product.
          </p>
        </Reveal>
      </Section>

      {/* ── 04 · WHY VELINKIT ────────────────────────────────── */}
      <Section index="03" label="Approach">
        <SectionHeading
          title="Built around the way people work."
          description="Four principles shape every product that carries the VELINKIT name."
        />

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-rule bg-rule sm:grid-cols-2">
          {approach.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="group h-full bg-surface p-7 transition-colors duration-300 hover:bg-paper sm:p-9">
                <span className="numeral text-[11px] text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <f.icon
                  size={20}
                  strokeWidth={1.4}
                  className="mt-6 text-copper transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em] text-ink">
                  {f.title}
                </h3>
                <p className="mt-2.5 max-w-[42ch] text-[15px] leading-[1.6] text-muted">
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── 05 · OUR VISION ──────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-ink/30 bg-ink">
        <Image
          src="/images/vision.jpg"
          alt=""
          aria-hidden="true"
          width={1536}
          height={1024}
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/55"
        />

        <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-x-10 gap-y-14 py-16 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow flex items-baseline gap-3 text-paper/65">
                <span className="numeral text-copper">04</span>
                <span>Our Vision</span>
              </p>

              <Reveal>
                <h2 className="display-tight mt-7 text-[clamp(2rem,4.4vw,3.4rem)] font-medium text-paper">
                  More possibilities.{" "}
                  <span className="editorial text-copper">One growing ecosystem.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.7] text-paper/65 sm:text-[17px]">
                  We&rsquo;re building an expanding ecosystem of independent software products,
                  each designed to solve a specific problem and create a better digital
                  experience.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-9">
                  <Button href="/products" variant="primary" size="lg" arrow>
                    Explore the ecosystem
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Central brand → product cards */}
            <div className="lg:col-span-6 lg:pl-6">
              <Reveal delay={0.12}>
                <div className="rounded-[4px] border border-paper/20 bg-ink/85 p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-8">
                  <div className="flex flex-col items-center">
                    <span className="eyebrow rounded-[3px] border border-copper/50 bg-copper/15 px-4 py-2.5 text-copper">
                      VELINKIT
                    </span>
                    <div
                      aria-hidden="true"
                      className="h-8 w-px bg-gradient-to-b from-copper/70 to-paper/25"
                    />
                  </div>

                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {products.slice(0, 3).map((p) => (
                      <li key={p.id} className="relative">
                        <div
                          aria-hidden="true"
                          className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-paper/25"
                        />
                        <Link
                          href={`/products/${p.id}`}
                          className="mt-4 block rounded-[3px] border border-paper/18 bg-paper/[0.08] p-4 transition-colors duration-300 hover:border-copper hover:bg-paper/[0.14]"
                        >
                          <span className="numeral block text-[10px] text-paper/60">
                            {String(products.indexOf(p) + 1).padStart(2, "0")}
                          </span>
                          <span className="mt-2 block text-[14px] font-medium leading-tight text-paper">
                            {p.shortName}
                          </span>
                          <span className="eyebrow mt-2.5 block text-copper">
                            {p.status === "live" ? "Live" : "Soon"}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 border-t border-paper/12 pt-5 text-[13px] leading-[1.6] text-paper/65">
                    Each product runs independently. The ecosystem grows one considered product
                    at a time.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 · FINAL CTA ───────────────────────────────────── */}
      <section className="border-t border-rule">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-x-10 gap-y-8 py-20 sm:py-28 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="eyebrow text-faint">
                  <span className="numeral text-copper">05</span> &nbsp; Get started
                </p>
                <h2 className="display-tight mt-6 text-[clamp(2rem,4.8vw,3.6rem)] font-medium text-ink">
                  Discover what you can do with{" "}
                  <span className="editorial text-copper">VELINKIT.</span>
                </h2>
                <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.65] text-muted sm:text-[17px]">
                  Explore our growing collection of thoughtfully designed digital products.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Reveal delay={0.1}>
                <Button href="/products" variant="dark" size="lg" arrow className="w-full sm:w-auto">
                  Explore Products
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
