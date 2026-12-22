import type { Product } from "@/lib/products";

/**
 * Tasteful, hand-built CSS/SVG product previews.
 * These are abstract interface studies — NOT screenshots, and they never
 * claim to show a specific feature that has not been published.
 */

const INK = "#141414";
const RULE = "#d8d3c9";
const COPPER = "#b4531f";
const PAPER = "#f2efe9";

function ResumePreview() {
  return (
    <g>
      <rect x="118" y="26" width="164" height="212" rx="3" fill="#fff" stroke={RULE} />
      <rect x="134" y="46" width="52" height="8" rx="1" fill={INK} />
      <rect x="134" y="60" width="86" height="4" rx="1" fill={RULE} />
      <rect x="134" y="78" width="132" height="1" fill={RULE} />
      {[94, 106, 118].map((y) => (
        <rect key={y} x="134" y={y} width="132" height="4" rx="1" fill={RULE} />
      ))}
      <rect x="134" y="134" width="132" height="1" fill={RULE} />
      <rect x="134" y="146" width="44" height="6" rx="1" fill={COPPER} />
      {[162, 172, 182].map((y) => (
        <rect key={y} x="134" y={y} width="120" height="4" rx="1" fill={RULE} />
      ))}
      <rect x="134" y="200" width="132" height="1" fill={RULE} />
      <rect x="134" y="210" width="60" height="4" rx="1" fill={RULE} />
      {/* left rail */}
      <rect x="34" y="60" width="60" height="1" fill={RULE} />
      <rect x="34" y="72" width="44" height="5" rx="1" fill={RULE} />
      <rect x="34" y="86" width="52" height="5" rx="1" fill={RULE} />
      <rect x="34" y="100" width="36" height="5" rx="1" fill={COPPER} />
      <rect x="316" y="150" width="60" height="1" fill={RULE} />
      <rect x="316" y="162" width="48" height="5" rx="1" fill={RULE} />
      <rect x="316" y="176" width="56" height="5" rx="1" fill={RULE} />
    </g>
  );
}

function InvoicePreview() {
  const rows = [0, 1, 2, 3];
  return (
    <g>
      <rect x="96" y="24" width="208" height="216" rx="3" fill="#fff" stroke={RULE} />
      <rect x="114" y="44" width="60" height="8" rx="1" fill={INK} />
      <rect x="236" y="44" width="50" height="6" rx="1" fill={COPPER} />
      <rect x="114" y="62" width="172" height="1" fill={RULE} />
      {rows.map((r) => (
        <g key={r}>
          <rect x="114" y={76 + r * 22} width="70" height="4" rx="1" fill={RULE} />
          <rect x="216" y={76 + r * 22} width="30" height="4" rx="1" fill={RULE} />
          <rect x="258" y={76 + r * 22} width="28" height="4" rx="1" fill={INK} opacity="0.55" />
        </g>
      ))}
      <rect x="114" y="176" width="172" height="1" fill={RULE} />
      <rect x="114" y="192" width="40" height="5" rx="1" fill={RULE} />
      <rect x="246" y="190" width="40" height="8" rx="1" fill={COPPER} />
      <rect x="114" y="216" width="96" height="4" rx="1" fill={RULE} />
      {/* side marks */}
      <rect x="34" y="90" width="44" height="1" fill={RULE} />
      <rect x="34" y="102" width="30" height="5" rx="1" fill={RULE} />
      <rect x="330" y="170" width="44" height="1" fill={RULE} />
      <rect x="330" y="182" width="34" height="5" rx="1" fill={COPPER} />
    </g>
  );
}

/** Deterministic pseudo-random module grid — a QR *study*, not a scannable code. */
function QrPreview() {
  const size = 13;
  const cell = 11;
  const ox = 128;
  const oy = 44;
  const cells: { x: number; y: number }[] = [];
  const inFinder = (c: number, r: number) =>
    (c < 4 && r < 4) || (c > size - 5 && r < 4) || (c < 4 && r > size - 5);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (inFinder(c, r)) continue;
      const n = (c * 7 + r * 13 + ((c * r) % 5)) % 3;
      if (n !== 0) cells.push({ x: c, y: r });
    }
  }

  const finder = (fx: number, fy: number) => (
    <g key={`${fx}-${fy}`}>
      <rect x={ox + fx * cell} y={oy + fy * cell} width={cell * 3} height={cell * 3} fill="none" stroke={INK} strokeWidth={cell} />
      <rect
        x={ox + (fx + 1) * cell}
        y={oy + (fy + 1) * cell}
        width={cell}
        height={cell}
        fill={fx === 0 && fy === 0 ? COPPER : INK}
      />
    </g>
  );

  return (
    <g>
      <rect x="106" y="24" width="172" height="172" rx="3" fill="#fff" stroke={RULE} />
      {cells.map((m, i) => (
        <rect
          key={i}
          x={ox + m.x * cell}
          y={oy + m.y * cell}
          width={cell - 1.5}
          height={cell - 1.5}
          fill={i % 17 === 0 ? COPPER : INK}
          opacity={i % 17 === 0 ? 1 : 0.86}
        />
      ))}
      {finder(0, 0)}
      {finder(size - 3, 0)}
      {finder(0, size - 3)}
      <rect x="106" y="212" width="172" height="4" rx="1" fill={RULE} />
      <rect x="106" y="224" width="96" height="4" rx="1" fill={RULE} />
      <rect x="330" y="76" width="44" height="1" fill={RULE} />
      <rect x="330" y="88" width="30" height="5" rx="1" fill={COPPER} />
    </g>
  );
}

function GenericPreview({ label }: { label: string }) {
  return (
    <g>
      <rect x="96" y="40" width="208" height="180" rx="3" fill="#fff" stroke={RULE} />
      <rect x="114" y="62" width="72" height="8" rx="1" fill={INK} />
      <rect x="114" y="84" width="172" height="1" fill={RULE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="114" y={100 + i * 20} width={i % 2 ? 120 : 172} height="6" rx="1" fill={RULE} />
      ))}
      <rect x="114" y="196" width="56" height="8" rx="1" fill={COPPER} />
      <text
        x="200"
        y="30"
        textAnchor="middle"
        fill={COPPER}
        fontSize="11"
        fontFamily="var(--font-mono)"
        letterSpacing="2"
      >
        {label}
      </text>
    </g>
  );
}

export function ProductPreview({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const body =
    product.id === "resume-builder" ? (
      <ResumePreview />
    ) : product.id === "invoice-generator" ? (
      <InvoicePreview />
    ) : product.id === "qr-code-studio" ? (
      <QrPreview />
    ) : (
      <GenericPreview label={product.shortName.toUpperCase()} />
    );

  return (
    <div className={`relative overflow-hidden bg-paper-deep ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, #e3dfd7 0 1px, transparent 1px 40px), repeating-linear-gradient(to bottom, #e3dfd7 0 1px, transparent 1px 40px)",
        }}
      />
      <svg
        viewBox="0 0 400 260"
        role="img"
        aria-label={`Abstract interface study representing ${product.name}`}
        className="relative block h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {body}
      </svg>
    </div>
  );
}
