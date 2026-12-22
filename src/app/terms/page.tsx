import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply when using the VELINKIT company website and the independent software products it links to.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "1. Acceptance of terms",
    b: [
      "By using this website you agree to these Terms of Service. If you do not agree, please do not use the site.",
      "Individual VELINKIT products may present their own terms when you open them. Where a product publishes its own terms, those terms govern your use of that product.",
    ],
  },
  {
    h: "2. About this website",
    b: [
      `${site.name} is a technology company website. It describes the software products that ${site.name} develops, owns and operates, and links to those products where they are available.`,
      "This site is not a marketplace, an affiliate directory, or a listing of third-party products. Every product presented here belongs to the VELINKIT ecosystem.",
    ],
  },
  {
    h: "3. Independent products",
    b: [
      "Each product runs as its own independent application with its own deployment, scope and availability. Opening a product takes you to that application, which is governed by its own terms and policies.",
      "Products are not required to share accounts, and an account on one product does not create an account on another.",
    ],
  },
  {
    h: "4. Permitted use",
    b: [
      "You may use this website for lawful personal and business purposes. You must not attempt to interfere with the operation of the site, probe its security, scrape it at a disruptive rate, or use it in a way that harms other users or the service.",
    ],
  },
  {
    h: "5. Intellectual property",
    b: [
      "The VELINKIT name, wordmark, symbol, website design, text and illustrations are owned by VELINKIT and are protected by applicable intellectual property laws.",
      "Product names, designs and software are likewise owned by VELINKIT. Nothing on this site grants you a licence to use them except as expressly stated.",
    ],
  },
  {
    h: "6. Accuracy of information",
    b: [
      "We aim to keep the information on this site accurate and current, but it is provided on an \"as is\" basis without warranties of any kind, whether express or implied, to the extent permitted by law.",
      "Product features, availability and pricing may change. Pricing shown on this site is only displayed when it has actually been configured here; otherwise it is marked as not published.",
    ],
  },
  {
    h: "7. Third-party links",
    b: [
      "Links from this site lead to applications operated by VELINKIT. Where a link points elsewhere, that destination is identified as such. We are not responsible for the content or practices of external sites.",
    ],
  },
  {
    h: "8. Limitation of liability",
    b: [
      "To the maximum extent permitted by law, VELINKIT will not be liable for any indirect, incidental, or consequential loss arising from your use of this website or of the products it links to.",
    ],
  },
  {
    h: "9. Changes to these terms",
    b: [
      "We may update these terms from time to time. Continued use of the website after changes are published constitutes acceptance of the revised terms.",
    ],
  },
  {
    h: "10. Contact",
    b: [
      "Questions about these terms can be sent through the contact page on this website.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        index="06"
        label="Legal"
        title={
          <>
            Terms of <span className="editorial text-copper">Service.</span>
          </>
        }
        description="The terms that apply when you use the VELINKIT company website and the independent products it links to."
      />

      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-x-12 gap-y-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:px-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-faint">Contents</p>
            <ol className="mt-4 space-y-2 border-t border-rule pt-4">
              {sections.map((s, i) => (
                <li key={s.h}>
                  <a
                    href={`#t${i + 1}`}
                    className="block text-[13.5px] text-muted transition-colors hover:text-copper"
                  >
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-8 flex items-center gap-2 text-[12.5px] text-faint">
              <Scale size={14} strokeWidth={1.5} aria-hidden="true" /> Effective: 2026
            </p>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="rounded-[4px] border border-rule bg-surface p-6 sm:p-10">
            <div className="space-y-9">
              {sections.map((s, i) => (
                <Reveal key={s.h} delay={Math.min(i, 4) * 0.03}>
                  <section id={`t${i + 1}`} className="scroll-mt-28">
                    <h2 className="text-[18px] font-medium tracking-[-0.015em] text-ink sm:text-[20px]">
                      {s.h}
                    </h2>
                    <div className="mt-3 space-y-3">
                      {s.b.map((p) => (
                        <p key={p} className="max-w-[68ch] text-[15px] leading-[1.7] text-muted">
                          {p}
                        </p>
                      ))}
                    </div>
                  </section>
                </Reveal>
              ))}
            </div>

            <p className="mt-10 border-t border-rule pt-6 text-[14px] text-muted">
              See also our{" "}
              <Link
                href="/privacy"
                className="font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-copper"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
