import Link from "next/link";
import { LogoInverse } from "./Logo";
import { footerNav, isPlaceholder, site, socials } from "@/lib/site";
import { products } from "@/lib/products";

function SocialIcon({ platform }: { platform: string }) {
  const common = { width: 17, height: 17, viewBox: "0 0 24 24", fill: "currentColor" };
  switch (platform) {
    case "instagram":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.05 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.17.4.37 1 .42 2.2.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.05 1.2-.25 1.8-.42 2.2-.22.6-.48 1-.9 1.4-.4.4-.8.7-1.4.9-.4.17-1 .37-2.2.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.05-1.8-.25-2.2-.42-.6-.22-1-.48-1.4-.9-.4-.4-.7-.8-.9-1.4-.17-.4-.37-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.2.25-1.8.42-2.2.22-.6.48-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.17 1-.37 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3.2A6.6 6.6 0 1 0 18.6 12 6.6 6.6 0 0 0 12 5.4Zm0 10.9A4.3 4.3 0 1 1 16.3 12 4.3 4.3 0 0 1 12 16.3Zm6.9-11.1a1.55 1.55 0 1 1-1.55-1.55A1.55 1.55 0 0 1 18.9 5.2Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05a4.2 4.2 0 0 1 3.75-2c4 0 4.75 2.6 4.75 6V21h-4v-5.6c0-1.35 0-3.1-1.9-3.1s-2.2 1.45-2.2 3v5.7h-4V9Z" />
        </svg>
      );
    case "github":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.8a9.6 9.6 0 0 1 2.5.34c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );
    default:
      return (
        <svg {...common} aria-hidden="true">
          <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.76-1.77C19.3 5.1 12 5.1 12 5.1s-7.3 0-8.84.43A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.76 1.77c1.54.43 8.84.43 8.84.43s7.3 0 8.84-.43A2.5 2.5 0 0 0 22.6 16.7C23 15.2 23 12 23 12ZM9.75 15.02V8.98L15.5 12Z" />
        </svg>
      );
  }
}

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-ink/25 bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* Upper */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:gap-8 lg:py-20">
          <div className="md:col-span-5">
            <LogoInverse size={24} />
            <p className="mt-5 max-w-[34ch] text-[15px] leading-[1.65] text-paper/70">
              {site.tagline}
            </p>
            <p className="mt-2 max-w-[38ch] text-[14px] leading-[1.6] text-paper/60">
              {site.supporting}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-7">
            <div>
              <p className="eyebrow text-paper/60">Company</p>
              <ul className="mt-4 space-y-2.5">
                {footerNav.company.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-copper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-paper/60">Products</p>
              <ul className="mt-4 space-y-2.5">
                {products.slice(0, 5).map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.id}`}
                      className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-copper"
                    >
                      {p.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-paper/60">Support</p>
              <ul className="mt-4 space-y-2.5">
                {footerNav.support.map((item) => {
                  const placeholder = isPlaceholder(item.href.replace("mailto:", ""));
                  return (
                    <li key={item.label}>
                      {placeholder ? (
                        <span
                          title="Configure this address in src/lib/site.ts"
                          className="cursor-not-allowed text-[14px] text-paper/70"
                        >
                          {item.label}
                          <span className="eyebrow ml-1.5 align-middle text-copper/70">cfg</span>
                        </span>
                      ) : (
                        <a
                          href={item.href}
                          className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-copper"
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-paper/60">Legal</p>
              <ul className="mt-4 space-y-2.5">
                {footerNav.legal.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-copper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Social row */}
        <div className="flex flex-col gap-5 border-t border-paper/12 py-7 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-2">
            {socials.map((s) => {
              const placeholder = isPlaceholder(s.url);
              const inner = (
                <>
                  <SocialIcon platform={s.platform} />
                  <span>{s.label}</span>
                </>
              );
              return (
                <li key={s.platform}>
                  {placeholder ? (
                    <span
                      title={`Configure ${s.label} in src/lib/site.ts`}
                      className="inline-flex cursor-not-allowed items-center gap-2 rounded-[3px] border border-paper/12 px-3 py-2 text-[13px] text-paper/70"
                    >
                      {inner}
                    </span>
                  ) : (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[3px] border border-paper/12 px-3 py-2 text-[13px] text-paper/70 transition-colors duration-200 hover:border-copper hover:text-copper"
                    >
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <p className="numeral text-[12px] text-paper/60">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
