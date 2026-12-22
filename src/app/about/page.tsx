import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Target, Eye, PenTool, Blocks, Gauge } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button, Reveal, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "VELINKIT is a technology company focused on building practical software products for everyday use — an expanding ecosystem of independent digital products.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Compass,
    title: "Useful first",
    body: "A product earns its place by solving a real, everyday problem — not by adding noise.",
  },
  {
    icon: PenTool,
    title: "Considered design",
    body: "Interfaces are reduced until only what matters remains, then refined until it feels obvious.",
  },
  {
    icon: Blocks,
    title: "Independent by design",
    body: "Each product stands alone: its own deployment, its own scope, its own steady improvement.",
  },
  {
    icon: Gauge,
    title: "Reliable foundations",
    body: "Modern, dependable technology chosen so the software keeps working as it grows.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="02"
        label="About"
        title={
          <>
            Technology should make life <span className="editorial text-copper">simpler.</span>
          </>
        }
        description="VELINKIT is a technology company focused on building practical software products for everyday use. Our goal is to develop an expanding ecosystem of independent digital products that help individuals, professionals, creators, and businesses work more efficiently."
      />

      {/* Image + philosophy */}
      <section className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-x-12 gap-y-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <h2 className="eyebrow flex items-baseline gap-3 text-faint">
              <span className="numeral text-copper">01</span>
              <span className="text-muted">Philosophy</span>
            </h2>
            <Reveal>
              <p className="mt-6 max-w-[58ch] text-[19px] leading-[1.6] text-ink sm:text-[22px]">
                We believe great software should feel simple. Technology should simplify everyday
                life, improve productivity, and make powerful software accessible to everyone.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] text-muted">
                That belief shapes how VELINKIT works. Rather than building one sprawling platform,
                we build focused products — each one designed around a single job, refined until it
                is straightforward to use, and operated independently so it can keep improving on
                its own terms.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <Image
                src="/images/about.jpg"
                alt="Printed specification sheets with hairline rules and a copper object resting on a pale oak desk"
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="w-full rounded-[4px] border border-rule object-cover"
              />
              <p className="mt-3 text-[12.5px] text-faint">
                VELINKIT works spec-first: decide the details, then build exactly that.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <Section index="02" label="Mission & Vision">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-rule bg-rule md:grid-cols-2">
          <div className="bg-surface p-7 sm:p-9">
            <Target size={20} strokeWidth={1.4} className="text-copper" aria-hidden="true" />
            <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-ink">Mission</h3>
            <p className="mt-3 max-w-[44ch] text-[15.5px] leading-[1.65] text-muted">
              To build an expanding collection of practical, beautifully designed software that
              makes everyday work simpler for the people who use it.
            </p>
          </div>
          <div className="bg-surface p-7 sm:p-9">
            <Eye size={20} strokeWidth={1.4} className="text-copper" aria-hidden="true" />
            <h3 className="mt-5 text-[20px] font-medium tracking-[-0.02em] text-ink">Vision</h3>
            <p className="mt-3 max-w-[44ch] text-[15.5px] leading-[1.65] text-muted">
              A growing ecosystem of independent products — each solving a specific problem, and
              together making powerful technology accessible to far more people.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section index="03" label="Core Values">
        <SectionHeading
          title="What we hold to."
          description="The standards every VELINKIT product is measured against before it ships."
        />
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-rule bg-rule sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="group h-full bg-surface p-7 transition-colors duration-300 hover:bg-paper sm:p-9">
                <span className="numeral text-[11px] text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <v.icon
                  size={20}
                  strokeWidth={1.4}
                  className="mt-6 text-copper transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-[18px] font-medium tracking-[-0.02em] text-ink">
                  {v.title}
                </h3>
                <p className="mt-2.5 max-w-[44ch] text-[15px] leading-[1.6] text-muted">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Development approach */}
      <Section index="04" label="How we build">
        <SectionHeading
          title="Product development approach."
          description="A short, honest description of how a VELINKIT product comes to life."
        />
        <ol className="mt-12 border-t border-rule">
          {[
            {
              t: "Start with a real problem",
              b: "We only begin a product when there is a concrete, everyday task worth making easier.",
            },
            {
              t: "Design the whole experience first",
              b: "Layout, wording, states and edge cases are settled before implementation starts.",
            },
            {
              t: "Build it to last",
              b: "Products use modern, dependable technology and are engineered to be maintained over time.",
            },
            {
              t: "Launch, listen, improve",
              b: "Each product ships as its own application and is refined continuously from there.",
            },
          ].map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.06}>
              <div className="group grid grid-cols-1 items-baseline gap-x-8 gap-y-2 border-b border-rule py-7 transition-colors duration-300 hover:border-copper/50 sm:grid-cols-12">
                <span className="numeral text-[12px] text-copper sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[19px] font-medium tracking-[-0.02em] text-ink sm:col-span-5">
                  {s.t}
                </h3>
                <p className="max-w-[52ch] text-[15px] leading-[1.6] text-muted sm:col-span-6">
                  {s.b}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/products" variant="dark" arrow>
              Explore our products
            </Button>
            <Button href="/contact" variant="outline">
              Get in touch
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
