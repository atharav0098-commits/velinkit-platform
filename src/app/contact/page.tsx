import type { Metadata } from "next";
import { LifeBuoy, Briefcase, Mail } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/ui";
import { contact, isPlaceholder, site, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with VELINKIT — general enquiries, product support and business enquiries.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    icon: Mail,
    label: "General enquiries",
    body: "Questions about VELINKIT, the ecosystem, or anything else on this site.",
    address: contact.generalEmail,
  },
  {
    icon: LifeBuoy,
    label: "Product support",
    body: "Help with a specific VELINKIT application, including bugs and account questions.",
    address: contact.supportEmail,
  },
  {
    icon: Briefcase,
    label: "Business enquiries",
    body: "Partnerships, distribution and other commercial conversations.",
    address: contact.businessEmail,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="03"
        label="Contact"
        title={
          <>
            Let&rsquo;s <span className="editorial text-copper">talk.</span>
          </>
        }
        description="Whether you have a question about one of our products, need support, or want to discuss something commercial — this is the right place to start."
      />

      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-12">
          {/* Channels */}
          <div className="lg:col-span-5">
            <h2 className="eyebrow text-faint">Enquiry types</h2>
            <ul className="mt-6 border-t border-rule">
              {channels.map((c) => {
                const configured = !isPlaceholder(c.address);
                const Icon = c.icon;
                return (
                  <li key={c.label} className="border-b border-rule py-6">
                    <div className="flex items-start gap-4">
                      <Icon
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-copper"
                      />
                      <div className="min-w-0">
                        <h3 className="text-[16.5px] font-medium tracking-[-0.01em] text-ink">
                          {c.label}
                        </h3>
                        <p className="mt-1.5 text-[14.5px] leading-[1.6] text-muted">{c.body}</p>
                        {configured ? (
                          <a
                            href={`mailto:${c.address}`}
                            className="mt-3 inline-flex items-center gap-2 text-[14px] font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-copper"
                          >
                            {c.address}
                          </a>
                        ) : (
                          <p className="eyebrow mt-3 inline-block rounded-[2px] border border-rule bg-surface px-2 py-1.5 text-faint">
                            Address not configured
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10">
              <h2 className="eyebrow text-faint">Social</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {socials.map((s) => {
                  const configured = !isPlaceholder(s.url);
                  return (
                    <li key={s.platform}>
                      {configured ? (
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-[3px] border border-rule bg-surface px-3.5 py-2.5 text-[13.5px] text-ink transition-colors hover:border-copper hover:text-copper"
                        >
                          {s.label}
                        </a>
                      ) : (
                        <span
                          title={`Configure ${s.label} in src/lib/site.ts`}
                          className="inline-flex cursor-not-allowed items-center gap-2 rounded-[3px] border border-rule px-3.5 py-2.5 text-[13.5px] text-faint"
                        >
                          {s.label}
                          <span className="eyebrow text-copper/70">cfg</span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 max-w-[46ch] text-[13px] leading-[1.6] text-faint">
                Social profiles are published here once they exist — we don&rsquo;t link to
                accounts we haven&rsquo;t created.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[4px] border border-rule bg-surface p-6 sm:p-9">
              <h2 className="eyebrow text-faint">Send a message</h2>
              <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.65] text-muted">
                Fill in the form and we&rsquo;ll prepare it for you to send. {contact.responseNote}
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <Reveal delay={0.1}>
              <p className="mt-6 text-[13px] leading-[1.65] text-faint">
                This site is the {site.name} company website only. Individual applications run on
                their own deployments and handle their own enquiries — check the relevant product
                page for details.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
