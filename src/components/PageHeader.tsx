import type { ReactNode } from "react";
import { Reveal } from "./ui";

export function PageHeader({
  index,
  label,
  title,
  description,
  children,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-rule">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-10 pb-14 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-3 xl:col-span-2">
            <p className="eyebrow flex items-baseline gap-3 text-faint">
              <span className="numeral text-copper">{index}</span>
              <span className="text-muted">{label}</span>
            </p>
          </div>
          <div className="lg:col-span-9 xl:col-span-10">
            <Reveal>
              <h1 className="display-tight max-w-[20ch] text-[clamp(2.2rem,5vw,3.9rem)] font-medium text-ink">
                {title}
              </h1>
            </Reveal>
            {description && (
              <Reveal delay={0.08}>
                <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.68] text-muted sm:text-[17.5px]">
                  {description}
                </p>
              </Reveal>
            )}
            {children && <div className="mt-9">{children}</div>}
          </div>
        </div>
      </div>
    </header>
  );
}
