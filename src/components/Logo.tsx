interface LogoProps {
  size?: number;
  className?: string;
  /** The mark alone (no wordmark). */
  bare?: boolean;
}

/**
 * The VELINKIT mark: a "V" split by a conductive node.
 * Original geometric symbol — draws cleanly down to 16px.
 */
export function LogoMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.4 4.9 L10.6 17.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M13.4 4.9 L20.6 17.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path d="M12 15.4 L14.6 19.9 L12 22.4 L9.4 19.9 Z" fill="#b4531f" />
    </svg>
  );
}

export function Logo({ size = 24, className = "", bare = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      {!bare && (
        <span
          className="text-[15px] font-semibold uppercase leading-none text-ink"
          style={{ letterSpacing: "0.14em" }}
        >
          VELINKIT
        </span>
      )}
    </span>
  );
}

/** Compact lockup used on dark surfaces. */
export function LogoInverse({ size = 22 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-paper">
      <LogoMark size={size} />
      <span
        className="text-[14px] font-semibold uppercase leading-none"
        style={{ letterSpacing: "0.14em" }}
      >
        VELINKIT
      </span>
    </span>
  );
}
