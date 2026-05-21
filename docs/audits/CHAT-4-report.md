# Design System Audit — Admin Slice (CHAT-4)

**Date:** 2026-05-20
**Worktree:** `ambulante-audit-admin-compliance` · branch `t2/audit-admin-compliance`
**Scope:** `features/admin-shell/**`, `features/admin-kpi-dashboard/**`, `features/admin-audit-log/**`, `features/admin-observability/**`, `features/store-validation/**`, `features/content-moderation/**`, `features/user-management/**`

---

## Admin exceptions applied

Per CLAUDE.md §11.1, admin pages are explicitly desktop-first. Severity overrides for this audit:

| Category | Default | Admin override |
|---|---|---|
| B (mobile-first) | BLOCKER | INFO |
| C (touch 44 px) | HIGH | MEDIUM |
| A (tokens hardcoded) | BLOCKER | BLOCKER |
| D (typography) | as defined | as defined |

---

## Violations found and fixed

### Category A — Hardcoded tokens (bracket-notation HSL)

All instances of `text-[hsl(var(--X))]`, `bg-[hsl(var(--X))]`, `border-[hsl(var(--X))]` bypassing the semantic Tailwind class registered via `COLORS.cssVarRefs` in `tailwind.config.ts`. Replaced with the equivalent semantic class.

| File | Count | Pattern replaced |
|---|---|---|
| `admin-audit-log/AuditLogSearch` | 2 | `text-[hsl(var(--foreground/destructive))]` |
| `admin-audit-log/TransitionTimeline` | 8 | bracket map + label/border/bg |
| `admin-audit-log/OrderAuditLog` | 7 | skeleton, error banner, headings, subtitle |
| `admin-audit-log/AdminOrdersList` | 6 | heading, thead, row, error, empty |
| `store-validation/RejectStoreDialog` | 4 | label, textarea, error |
| `store-validation/StoreDetailPanel` | 4 | `zinc-*` scale colors |
| `store-validation/StoreValidationQueue` | 10 | `zinc-*` + bracket tokens (tablist, input, table) |
| `user-management/SuspendConfirmDialog` | 3 | label, textarea, error |
| `user-management/UserDetailPage` | 8 | skeletons, error banners, card, h1/h2, email, badge |
| `user-management/UserFiltersBar` | 3 | `SELECT_CLASSES` constant + input |
| `user-management/UserManagementPage` | 7 | heading, subtitle, error, skeleton, pagination |
| `user-management/UserTable` | 9 | wrapper, thead, tbody, cells, badge |
| `user-management/UserOrdersTable` | 8 | empty state, table, thead, tbody, cells |

**Total A violations fixed: 79**

Notable: `StoreDetailPanel` and `StoreValidationQueue` used Tailwind's default `zinc-*` scale (bypassing the design system entirely and breaking dark mode support). All replaced with semantic tokens.

### Category D — Typography

**D2 (BLOCKER):** Bare `<input>`/`<textarea>` with `text-sm` trigger iOS Safari auto-zoom on focus (font-size < 16px). Fixed with `text-base` in 4 elements:

| File | Element | Fix |
|---|---|---|
| `store-validation/StoreValidationQueue` | `<input type="search">` | `text-sm` → `text-base` |
| `store-validation/RejectStoreDialog` | `<textarea>` | `text-sm` → `text-base` |
| `user-management/SuspendConfirmDialog` | `<textarea>` | `text-sm` → `text-base` |
| `user-management/UserFiltersBar` | `<input>` + `SELECT_CLASSES` | `text-sm` → `text-base` (×3 elements via constant) |

**Total D2 violations fixed: 4 sites (6 elements)**

### Category B — Mobile-first (downgraded to INFO for admin)

Not fixed — desktop-first intentional per CLAUDE.md §11.1. No layout changes warranted.

### Category C — Touch targets (downgraded to MEDIUM for admin)

Not fixed — mouse-precision context, acceptable per audit exception.

---

## Files not in scope (DEFERRED)

The following were observed to have similar violations but are **off-limits** for this PR:

- `shared/**` — any shared components with bracket-notation tokens
- `app/(admin)/**` — route handlers / layouts
- `features/` outside the audit scope (map, cart, catalog, order-flow, etc.)

---

## Gates

| Gate | Result |
|---|---|
| `pnpm typecheck` | ✅ clean |
| `pnpm lint` | ✅ warnings only (pre-existing, out-of-scope) |
| `pnpm test` | ✅ no new failures (8 pre-existing failures identical to main) |
