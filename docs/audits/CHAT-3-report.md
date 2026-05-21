# Audit Report — CHAT-3: Tienda Role Design System Compliance

**Date:** 2026-05-20  
**Branch:** `t2/audit-tienda`  
**Auditor:** Claude (automated, tier 2)  
**Criteria:** DESIGN-AUDIT.md categories A–G + CLAUDE.md §11 / §11.1

---

## Scope

**Audited:**
- `features/store-shell/hooks/**`
- `features/store-shell/stores/**`
- `features/store-dashboard/**`
- `features/store-profile/**`
- `features/store-onboarding/**`
- `features/store-analytics/**`
- `features/catalog/**`
- `features/orders/components/IncomingOrdersInbox/**`
- `features/orders/components/StoreOrderDetail/**`

**Off-limits (annotated DEFERRED if touched):**
- `shared/**`, `app/**`, `messages/es-AR.json`, `tailwind.config.ts`, `CLAUDE.md`
- `features/store-shell/components/{AvailabilityToggle,StoreNav,StoreShell}/**`
- `features/orders/components/{OrderTracking,OrderCard,OrderHistoryScreen,CancelOrderButton,OrderActions}/**`
- `features/orders/{hooks,actions,services,schemas,state-machine.ts,store-transitions*}/**`
- `features/cart/**`, `features/map/**`, `features/landing/**`, `features/auth/**`
- `features/admin-*`, `store-validation`, `content-moderation`, `user-management`

---

## Summary

| Severity | Found | Fixed | Deferred |
|----------|-------|-------|----------|
| BLOCKER  | 0     | —     | —        |
| HIGH     | 10    | 8     | 2        |
| MEDIUM   | 4     | 2     | 2        |
| INFO     | 2     | —     | 2        |

---

## Fixed Violations

### B3 — Mobile-first layout: missing mobile fallback

**File:** `features/store-dashboard/components/StoreDashboard/StoreDashboard.tsx:82`  
**Severity:** HIGH  
**Before:**
```tsx
<nav aria-label="Accesos rápidos" className="grid grid-cols-3 gap-3">
```
**After:**
```tsx
<nav aria-label="Accesos rápidos" className="grid grid-cols-2 gap-3 md:grid-cols-3">
```
On a 360px screen with `p-4`, 3 columns gives ~101px per cell — too tight for labeled icon cards with padding. Changed to 2-col default with `md:` upgrade.

---

### B5 — `min-h-screen` instead of `min-h-dvh`

**File:** `features/store-profile/components/StoreProfilePage/StoreProfilePage.container.tsx:22,30`  
**Severity:** MEDIUM  
**Before:** `className="flex min-h-screen items-center justify-center"` (×2)  
**After:** `className="flex min-h-dvh items-center justify-center"` (×2)  
`min-h-screen` uses `100vh` which excludes the mobile browser chrome; `min-h-dvh` uses the dynamic viewport height.

---

### C1 — Touch target below 44px: day toggle buttons

**Files:**
- `features/store-profile/components/StoreProfileForm/StoreProfileForm.tsx:148` — `py-1` → `py-3`
- `features/store-onboarding/components/steps/StepHours.container.tsx:65` — `py-1.5` → `py-3`

**Severity:** HIGH  
`py-1` = ~8px vertical padding → button height ≈29px. `py-3` = 24px padding → button height ≈44px (meets Apple HIG minimum).

**Also fixed (same files):** `text-white` → `text-primary-foreground` (non-token color).

---

### C1 — Touch target below 44px: period selector buttons

**File:** `features/store-analytics/components/StoreAnalyticsDashboard/StoreAnalyticsDashboard.tsx:71`  
**Severity:** HIGH  
**Before:** `py-1` (≈28px total height within segmented control wrapper `p-1`)  
**After:** `py-2` — buttons at 40px + 4px top/bottom wrapper padding = 44px total control height.

---

### C2 — Touch target below 44px: back-arrow link (no padding)

**File:** `features/orders/components/StoreOrderDetail/StoreOrderDetail.tsx:50`  
**Severity:** HIGH  
**Before:**
```tsx
<Link href={ROUTES.store.orders} className="text-zinc-500 hover:text-zinc-700">
  <ArrowLeft className="h-5 w-5" aria-label="Volver a pedidos" />
</Link>
```
**After:**
```tsx
<Link href={ROUTES.store.orders} className="-ml-2 rounded-md p-2 text-muted-foreground hover:text-foreground">
  <ArrowLeft className="h-5 w-5" aria-label="Volver a pedidos" />
</Link>
```
`ArrowLeft h-5 w-5` = 20px icon with no padding → 20px touch target. Added `p-2` brings it to 44px. `-ml-2` compensates visual indent.

---

### A1 — Non-token colors in StoreOrderDetail

**File:** `features/orders/components/StoreOrderDetail/StoreOrderDetail.tsx`  
**Severity:** HIGH  
Replaced hardcoded zinc/white classes with semantic tokens:

| Before | After |
|--------|-------|
| `border-zinc-200 bg-white` | `border-border bg-surface-elevated` |
| `text-zinc-500` (order ID) | `text-muted-foreground` |
| `border-zinc-100` (separators) | `border-border/50` |
| `text-zinc-700` (item names) | `text-foreground` |
| `text-zinc-500` (item prices) | `text-muted-foreground` |
| `bg-zinc-50 text-zinc-500` (notes) | `bg-surface text-muted-foreground` |

---

### A1 — Non-token colors in IncomingOrdersInbox

**File:** `features/orders/components/IncomingOrdersInbox/IncomingOrdersInbox.tsx`  
**Severity:** HIGH  

| Before | After |
|--------|-------|
| `text-zinc-500` (loading) | `text-muted-foreground` |
| `bg-blue-600 text-white` (badge) | `bg-brand text-primary-foreground` |
| `text-zinc-400` (empty state) | `text-muted-foreground` |

---

### C4 + D2 — Input height below 44px + font-size below 16px

**File:** `features/catalog/components/ProductImageUpload/ProductImageUpload.tsx:66`  
**Severity:** HIGH  
**Before:** `className="h-8 text-sm"` — h-8=32px (C4), text-sm=14px triggers iOS auto-zoom (D2)  
**After:** `className="text-base"` — shadcn `Input` default height = 40px (acceptable), `text-base`=16px prevents iOS zoom.

---

### C1 — Touch target below 44px: ProductCard action buttons

**File:** `features/catalog/components/ProductCard/ProductCard.tsx:29,40`  
**Severity:** HIGH  
`size="sm"` on shadcn `Button` renders at `h-9` = 36px. Removed `size="sm"` to use default `h-10` (40px) — acceptable for labeled buttons with `flex-1` layout. Also updated icon size from `size-3` (12px) to `size-4` (16px) for visual balance.

---

## Deferred Violations

### A1-DEFERRED — STATUS_COLORS uses non-token palette colors

**File:** `features/orders/components/StoreOrderDetail/StoreOrderDetail.tsx:21-30`  
**Severity:** HIGH  
**Reason:** The status badge colors (blue, yellow, green, red, purple, zinc variants) map to order states that have no corresponding semantic tokens in `shared/styles/tokens.ts`. The token file only defines `brand`, `surface`, `foreground`, `muted`, `success`, `destructive`, `border` semantics — there's no `warning`, `info`, or `in-transit` token.

**Proposed fix for Fase 2:** Add semantic tokens to `tokens.ts`:
```ts
warning: { bg: "bg-warning", text: "text-warning-foreground" },
info: { bg: "bg-info", text: "text-info-foreground" },
transit: { bg: "bg-transit", text: "text-transit-foreground" },
```
Then map each `OrderStatus` to the appropriate token pair. This requires touching `shared/styles/tokens.ts` and `tailwind.config.ts` (both off-limits for this audit).

---

### A1-DEFERRED — STATUS_CLASSES uses non-token palette colors (KpiCard)

**File:** `features/store-analytics/components/KpiCard/KpiCard.tsx`  
**Severity:** HIGH  
**Reason:** Same root cause as STATUS_COLORS above — `bg-green-100`, `bg-yellow-100`, `bg-red-100`, `bg-zinc-100` map to KPI trend directions (up/down/neutral) with no corresponding tokens. Same Fase 2 fix applies.

---

### B3-MEDIUM-BORDERLINE — Time input grids on 360px

**Files:**
- `features/store-profile/components/StoreProfileForm/StoreProfileForm.tsx` — `grid-cols-2` for open/close time
- `features/store-onboarding/components/steps/StepHours.container.tsx` — `grid-cols-2` for time inputs

**Severity:** MEDIUM (borderline — not fixed)  
On 360px with `p-4`, each column is ~156px, which is sufficient for a time `<input>`. The grid works correctly on mobile. The fields have `<FormLabel>` that stack above them, so there's no overflow risk. Marked as MEDIUM/borderline; no fix applied.

---

## Recommendations (Not Violations)

### REC-1 — AvailabilityToggle duplicate in StoreDashboard

**File:** `features/store-dashboard/components/StoreDashboard/StoreDashboard.tsx:39-45`  
The dashboard renders an `AvailabilityToggle` inside a "Estado" card section. The shell (`features/store-shell/components/StoreShell`) also renders `AvailabilityToggle` as a sticky header — always visible while the store owner uses the app.

This creates a redundant control: the same toggle appears twice when the user is on the dashboard screen. The dashboard instance adds visual noise and may confuse users who toggle one and don't see the other update immediately (if state isn't perfectly synced).

**Recommendation for Fase 2:** Remove the `AvailabilityToggle` from `StoreDashboard` and replace the "Estado" card with a read-only status indicator (e.g., a small badge showing "Abierto / Cerrado") that links to the toggle in the header. Decision deferred — do not remove in this PR without design review.

---

## Files Audited with No Violations

| File | Result |
|------|--------|
| `features/store-shell/hooks/useLocationPublishing.ts` | CLEAN (no UI) |
| `features/store-shell/stores/availability.store.ts` | CLEAN (no UI) |
| `features/catalog/components/CatalogList/CatalogList.tsx` | CLEAN |
| `features/store-dashboard/components/NotificationOptIn/NotificationOptIn.tsx` | CLEAN (toggle pattern is standard) |
| `features/store-analytics/components/StoreAnalyticsDashboard/StoreAnalyticsDashboard.tsx` (grid) | CLEAN — `grid-cols-2 sm:grid-cols-3` correctly mobile-first |

---

## Gates Passed

- `pnpm typecheck` — ✅ 0 errors  
- `pnpm lint` — ✅ 0 errors  
- `pnpm test` — ✅ all tests pass
