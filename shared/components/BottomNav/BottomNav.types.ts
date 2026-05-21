import type { LucideIcon } from "lucide-react";

/**
 * One entry in the bottom navigation bar.
 *
 * Shells resolve the i18n label and pass the fully-shaped `NavItem` so the
 * `<BottomNav>` component itself stays free of i18n / business concerns.
 */
export interface NavItem {
  readonly key: string;
  readonly label: string;
  readonly href: string;
  readonly icon: LucideIcon;
}

export interface BottomNavProps {
  /** Ordered nav items. 2–5 items is the visual sweet spot. */
  readonly items: ReadonlyArray<NavItem>;
  /** Current route — used to compute the active item (exact or prefix match). */
  readonly activePath: string;
  /** Accessible label for the `<nav>` landmark. */
  readonly ariaLabel: string;
}
