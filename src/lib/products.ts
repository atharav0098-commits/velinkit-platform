/**
 * VELINKIT PRODUCT CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────
 * Every product shown anywhere on this site is read from this file.
 * To add a product: append an object below. No component changes required.
 * The architecture scales to 50+ products.
 *
 * ⚠ `url` MUST be replaced with the product's real deployment URL.
 *   Placeholders are detected at runtime and never rendered as dead links.
 */

export type ProductStatus = "live" | "coming-soon";

export type ProductCategory =
  | "Business"
  | "Career"
  | "Productivity"
  | "Utilities"
  | "Developer Tools"
  | "AI & Automation"
  | "Other";

export type ProductIcon =
  | "FileText"
  | "Receipt"
  | "QrCode"
  | "LayoutDashboard"
  | "Sparkles"
  | "Wrench"
  | "Code"
  | "Boxes";

export type PricingStatus = "unconfigured" | "free" | "paid" | "freemium";

export interface Product {
  /** Stable id — also the URL segment: /products/[id] */
  id: string;
  name: string;
  /** Short display name used in tight UI (cards, nav, diagram). */
  shortName: string;
  /** Primary category used for filtering. */
  category: ProductCategory;
  /** Display label, e.g. "Career & Productivity". */
  categoryLabel: string;
  status: ProductStatus;
  description: string;
  longDescription: string;
  /** Real deployment URL. Replace the placeholder before launch. */
  url: string;
  icon: ProductIcon;
  featured: boolean;
  /**
   * Pricing is only shown when it is actually configured here.
   * It is never inferred or invented by the website.
   */
  pricing: {
    status: PricingStatus;
    label: string;
  };
  /** Derived strictly from the product's own published description. */
  capabilities: string[];
  /** Optional accent used sparingly in previews. */
  accent: string;
}

export const products: Product[] = [
  {
    id: "resume-builder",
    name: "VELINKIT Resume Builder",
    shortName: "Resume Builder",
    category: "Career",
    categoryLabel: "Career & Productivity",
    status: "live",
    description:
      "Create professional, polished resumes that help you present your skills and experience with confidence.",
    longDescription:
      "VELINKIT Resume Builder helps you create professional, polished resumes so you can present your skills and experience with confidence. It is part of the VELINKIT ecosystem of independent applications, each built to make one everyday task simpler.",
    url: "https://resumify-omega-amber.vercel.app/",
    icon: "FileText",
    featured: true,
    pricing: { status: "unconfigured", label: "Pricing not published" },
    capabilities: [
      "Create a professional, polished resume from start to finish.",
      "Present your skills and experience clearly and with confidence.",
      "A finished document you can be comfortable putting forward.",
    ],
    accent: "#b4531f",
  },
  {
    id: "invoice-generator",
    name: "VELINKIT Invoice Generator",
    shortName: "Invoice Generator",
    category: "Business",
    categoryLabel: "Business & Productivity",
    status: "live",
    description:
      "Create professional invoices and simplify everyday billing with an easy-to-use invoicing experience.",
    longDescription:
      "VELINKIT Invoice Generator lets you create professional invoices and simplifies everyday billing through an easy-to-use invoicing experience. It operates as an independent application within the VELINKIT ecosystem.",
    url: "https://invoices-creation-8y7lr4bz6-atharav-kadam.vercel.app/",
    icon: "Receipt",
    featured: true,
    pricing: { status: "unconfigured", label: "Pricing not published" },
    capabilities: [
      "Create professional invoices quickly and consistently.",
      "Simplify everyday billing with an easy-to-use experience.",
      "A straightforward invoicing workflow for day-to-day use.",
    ],
    accent: "#b4531f",
  },
  {
    id: "qr-code-studio",
    name: "VELINKIT QR Code Studio",
    shortName: "QR Code Studio",
    category: "Utilities",
    categoryLabel: "Utilities & Productivity",
    status: "live",
    description:
      "Create customized QR codes for websites, businesses, contact details, and everyday sharing.",
    longDescription:
      "VELINKIT QR Code Studio creates customized QR codes for websites, businesses, contact details and everyday sharing. It is a focused, independent utility in the VELINKIT product ecosystem.",
    url: "https://qr-code-studio-zeta.vercel.app/",
    icon: "QrCode",
    featured: true,
    pricing: { status: "unconfigured", label: "Pricing not published" },
    capabilities: [
      "Create customized QR codes in one place.",
      "Suitable for websites, businesses and contact details.",
      "Made for everyday sharing needs.",
    ],
    accent: "#b4531f",
  },
];

/* ── Derived helpers ──────────────────────────────────────────── */

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export const featuredProducts = products.filter((p) => p.featured);

/** Categories that actually contain products — never an empty filter chip. */
export const productCategories: { value: ProductCategory; label: string; count: number }[] = (
  Object.keys(
    products.reduce<Record<string, number>>((acc, p) => {
      acc[p.category] = (acc[p.category] ?? 0) + 1;
      return acc;
    }, {}),
  ) as ProductCategory[]
).map((value) => ({
  value,
  label: value,
  count: products.filter((p) => p.category === value).length,
}));

export const productStatuses: { value: ProductStatus; label: string; count: number }[] = (
  [
    { value: "live" as ProductStatus, label: "Live" },
    { value: "coming-soon" as ProductStatus, label: "Coming soon" },
  ]
    .map((s) => ({ ...s, count: products.filter((p) => p.status === s.value).length }))
    .filter((s) => s.count > 0)
);
