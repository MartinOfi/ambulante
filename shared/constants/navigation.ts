/**
 * Role-based bottom navigation configurations.
 *
 * Each role exposes a stable, ordered list of items. Labels are resolved by
 * each Shell via `next-intl` so this file only declares the structural data
 * (key, href, icon). The Shells map `key → label` and pass the final
 * `NavItem[]` to `<BottomNav />`.
 *
 * Add a new top-level destination → add an entry here AND its translation
 * under `messages/<locale>.json` (`<Role>Shell.BottomNav.items.<key>`).
 */

import {
  BookOpen,
  ClipboardList,
  LayoutDashboard,
  type LucideIcon,
  Map,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  User,
  Users,
} from "lucide-react";

import { ROUTES } from "@/shared/constants/routes";

export interface RoleNavItem {
  readonly key: string;
  readonly href: string;
  readonly icon: LucideIcon;
}

export const CLIENT_NAV_ITEMS: ReadonlyArray<RoleNavItem> = [
  { key: "map", href: ROUTES.client.map, icon: Map },
  { key: "orders", href: ROUTES.client.orders, icon: ShoppingBag },
  { key: "profile", href: ROUTES.client.profile, icon: User },
];

export const STORE_NAV_ITEMS: ReadonlyArray<RoleNavItem> = [
  { key: "dashboard", href: ROUTES.store.dashboard, icon: LayoutDashboard },
  { key: "orders", href: ROUTES.store.orders, icon: ClipboardList },
  { key: "catalog", href: ROUTES.store.catalog, icon: BookOpen },
  { key: "profile", href: ROUTES.store.profile, icon: User },
];

export const ADMIN_NAV_ITEMS: ReadonlyArray<RoleNavItem> = [
  { key: "dashboard", href: ROUTES.admin.dashboard, icon: LayoutDashboard },
  { key: "orders", href: ROUTES.admin.orders, icon: ClipboardList },
  { key: "moderation", href: ROUTES.admin.moderation, icon: ShieldAlert },
  { key: "stores", href: ROUTES.admin.stores, icon: ShieldCheck },
  { key: "users", href: ROUTES.admin.users, icon: Users },
];
