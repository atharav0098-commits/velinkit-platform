import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How VELINKIT handles information across its company website and its independent software products.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "1. Scope",
    b: [
      "This Privacy Policy applies to the VELINKIT company website. VELINKIT develops and operates a number of independent software products; each product runs on its own deployment and may maintain its own privacy notice, which is provided inside that product.",
      "Where a product does not publish a separate notice, the principles described here apply to it as well.",
    ],
  },
  {
    h: "2. Information you give us",
    b: [
      "This website does not require you to create an account, and it does not ask for payment details.",
      "If you contact VELINKIT, you may choose to provide your name, email address, the subject of your enquiry and the contents of your message. We use that information only to respond to you.",
      "The contact form on this site prepares a message in your own email application. Messages are not stored by this website.",
    ],
  },
  {
    h: "3. Information collected automatically",
    b: [
      "Your web host may record standard technical information such as IP address, browser type, device type, and the time of a request, for the purposes of operating and securing the service.",
      "This website does not use advertising trackers and does not sell personal information.",
    ],
  },
  {
    h: "4. How information is used",
    b: [
      "To respond to enquiries you send to us.",
      "To operate, maintain and improve the website and the products.",
      "To protect the service from abuse and to keep it reliable.",
      "To comply with legal obligations where they apply.",
    ],
  },
  {
    h: "5. Sharing",
    b: [
      "We do not sell your personal information. We share it only where necessary to operate the service — for example with the hosting provider that runs this website — or where required by law.",
    ],
  },
  {
    h: "6. Retention",
    b: [
      "We keep correspondence only for as long as it is reasonably needed to handle your enquiry and to keep an appropriate record of it, then delete or anonymise it.",
    ],
  },
  {
    h: "7. Your choices and rights",
    b: [
      "You may ask what information we hold about you, request a correction, or ask us to delete it, by contacting VELINKIT through the contact page. You can also opt out of any non-essential communication at any time.",
    ],
  },
  {
    h: "8. Cookies",
    b: [
      "This website does not set advertising or profiling cookies. If that changes, this notice will be updated and, where required, your consent will be requested first.",
    ],
  },
  {
    h: "9. Children",
    b: [
      "VELINKIT products and this website are not directed at children, and we do not knowingly collect personal information from children.",
    ],
  },
  {
    h: "10. Changes to this policy",
    b: [
      "We may update this policy to reflect how the website and products operate. The date below will be revised when that happens.",
    ],
  },
  {
    h: "11. Contact",
    b: [
      "Questions about this policy can be sent through the contact page on this website. If no contact address has been published there yet, the address has not been configured by the site administrator.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        index="05"
        label="Legal"
        title={
          <>
            Privacy <span className="editorial text-copper">Policy.</span>
          </>
        }
        description="A plain-language explanation of what information the VELINKIT website handles, why it is handled, and the choices available to you."
      />

      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-x-12 gap-y-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:px-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-faint">Contents</p>
            <ol className="mt-4 space-y-2 border-t border-rule pt-4">
              {sections.map((s, i) => (
                <li key={s.h}>
                  <a
                    href={`#s${i + 1}`}
                    className="block text-[13.5px] text-muted transition-colors hover:text-copper"
                  >
                    {s.h}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-8 flex items-center gap-2 text-[12.5px] text-faint">
              <FileText size={14} strokeWidth={1.5} aria-hidden="true" /> Last reviewed: 2026
            </p>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="rounded-[4px] border border-rule bg-surface p-6 sm:p-10">
            <div className="space-y-9">
              {sections.map((s, i) => (
                <Reveal key={s.h} delay={Math.min(i, 4) * 0.03}>
                  <section id={`s${i + 1}`} className="scroll-mt-28">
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
                href="/terms"
                className="font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-copper"
              >
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
