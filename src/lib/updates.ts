/**
 * VELINKIT UPDATES / CHANGELOG
 * ────────────────────────────
 * Static, data-driven. Entries are only added when there is something real
 * to publish — this array ships empty on purpose so no announcement is ever
 * fabricated. When `updates.length === 0` the page renders its empty state.
 *
 * Shape for a future entry:
 * {
 *   id: "qr-code-studio-launch",
 *   type: "product-launch" | "feature" | "improvement" | "fix" | "company",
 *   title: "VELINKIT QR Code Studio is live",
 *   summary: "…",
 *   date: "2026-03-04",
 *   productId: "qr-code-studio",
 * }
 */

export type UpdateType =
  | "product-launch"
  | "feature"
  | "improvement"
  | "fix"
  | "company";

export interface Update {
  id: string;
  type: UpdateType;
  title: string;
  summary: string;
  date: string;
  productId?: string;
}

export const updates: Update[] = [];

export const updateTypeLabels: Record<UpdateType, string> = {
  "product-launch": "Product launch",
  feature: "Feature release",
  improvement: "Improvement",
  fix: "Fix",
  company: "Company",
};
