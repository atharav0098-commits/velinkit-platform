import { createElement } from "react";
import {
  Boxes,
  Code,
  FileText,
  LayoutDashboard,
  QrCode,
  Receipt,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ProductIcon as ProductIconName } from "@/lib/products";

const MAP: Record<ProductIconName, LucideIcon> = {
  FileText,
  Receipt,
  QrCode,
  LayoutDashboard,
  Sparkles,
  Wrench,
  Code,
  Boxes,
};

export function iconFor(name: ProductIconName): LucideIcon {
  return MAP[name] ?? Boxes;
}

export function ProductIcon({
  name,
  size = 16,
  strokeWidth = 1.5,
  className = "",
}: {
  name: ProductIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return createElement(iconFor(name), {
    size,
    strokeWidth,
    className,
    "aria-hidden": true,
  });
}
