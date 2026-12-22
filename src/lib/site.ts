/**
 * VELINKIT — global site configuration (single source of truth for brand,
 * navigation, contact and social links).
 *
 * Anything prefixed with REPLACE_WITH_ is a configuration placeholder. It is
 * never rendered as a live link — see `isPlaceholder()` below.
 */

export const PLACEHOLDER_PREFIX = "REPLACE_WITH_";

export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || value.startsWith(PLACEHOLDER_PREFIX) || value === "#";
}

export const site = {
  name: "VELINKIT",
  legalName: "VELINKIT",
  tagline: "Technology That Moves You Forward.",
  supporting: "We build software that makes everyday work simpler.",
  description:
    "VELINKIT is an independent software company building thoughtful digital products that simplify work, improve productivity, and make technology more useful for everyone.",
  /** Configure via NEXT_PUBLIC_SITE_URL at deploy time (no custom domain required). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://velinkit.example",
  locale: "en_US",
  copyright: "© 2026 VELINKIT. All rights reserved.",
} as const;

export const contact = {
  /** Configure the real mailbox here. Until then the contact form shows an honest notice. */
  supportEmail: "REPLACE_WITH_SUPPORT_EMAIL",
  generalEmail: "REPLACE_WITH_GENERAL_EMAIL",
  businessEmail: "REPLACE_WITH_BUSINESS_EMAIL",
  responseNote:
    "VELINKIT replies to genuine enquiries as soon as it reasonably can.",
} as const;

export type SocialPlatform = "instagram" | "linkedin" | "github" | "youtube";

export const socials: {
  platform: SocialPlatform;
  label: string;
  url: string;
}[] = [
  { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/the_atharavv/" },
  { platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/atharav-kadam-5a8bb73ab/" },
  { platform: "github", label: "GitHub", url: "https://github.com/atharav0098-commits" },
  { platform: "youtube", label: "YouTube", url: "REPLACE_WITH_YOUTUBE_URL" },
];

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Updates", href: "/updates" },
];

export const secondaryNav: NavItem[] = [{ label: "Contact", href: "/contact" }];

export const footerNav = {
  company: [
    { label: "About VELINKIT", href: "/about" },
    { label: "Our Products", href: "/products" },
    { label: "Updates", href: "/updates" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "Support Email", href: `mailto:${contact.supportEmail}` },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
