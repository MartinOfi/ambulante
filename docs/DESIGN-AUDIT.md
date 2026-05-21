# Design System Audit — Checklist

> Checklist de compliance del design system de Ambulante. Fuente: [`CLAUDE.md §11`](../CLAUDE.md#11-design-system) + tokens en [`shared/styles/tokens.ts`](../shared/styles/tokens.ts).
>
> **Audiencia:** chats paralelos que auditan distintas slices de `features/`. Cada chat lee este doc, aplica los fixes posibles dentro de su scope, y reporta el resto en `docs/audits/CHAT-N-report.md`.

---

## Severidad de los issues

| Sev | Acción esperada |
|---|---|
| **BLOCKER** | Fix obligatorio en esta auditoría. No mergear sin resolver. |
| **HIGH** | Fix si está en tu scope. Si requiere cambios en shared/tokens → defer al reporte. |
| **MEDIUM** | Anotar en el reporte. Fix oportunista (mismo archivo que ya tocaste por otra razón). |
| **INFO** | Sólo para visibilidad. No fix. |

---

## A — Hardcoded values (deben venir de `tokens.ts`)

| ID | Check | Sev |
|---|---|---|
| A1 | Hex literals (`#[0-9a-f]{3,8}`) en `.tsx`/`.ts` fuera de `tokens.ts` | BLOCKER |
| A2 | `rgb()` / `rgba()` literales en clases o style props | BLOCKER |
| A3 | Magic radii: `rounded-[20px]`, `rounded-[28px]` → usar `rounded-card`, `rounded-sheet` | HIGH |
| A4 | Magic shadows: `shadow-[0_8px_24px...]` → usar `shadow-fab`/`shadow-sheet`/`shadow-pin` | HIGH |
| A5 | Magic font sizes en `.tsx`: `text-[13px]` → usar token (`text-xs-tight`, `text-2xs`, etc.) o agregarlo si falta | HIGH |
| A6 | HSL literal: `hsl(21 90% 37%)` hardcoded → usar `hsl(var(--brand-primary))` o clase Tailwind | BLOCKER |

**Cómo buscar:**
```bash
grep -rEn "#[0-9a-fA-F]{3,8}\b" features/<scope> --include="*.tsx" --include="*.ts" | grep -v "stories\|test"
grep -rEn "rgba?\(" features/<scope> --include="*.tsx" --include="*.ts" | grep -v "tokens\|test"
grep -rEn "rounded-\[" features/<scope>
grep -rEn "shadow-\[" features/<scope>
```

---

## B — Mobile-first (§11.1)

| ID | Check | Sev |
|---|---|---|
| B1 | Defaults Tailwind sin prefijo `md:`/`lg:` deben asumir mobile. Si ves `lg:flex` sin equivalente mobile, el layout default está roto en mobile | BLOCKER |
| B2 | Patrón invertido `hidden md:block` en elementos que deberían verse en mobile (sólo OK para esconder cosas tipo sidebar desktop) | HIGH |
| B3 | Grid multi-columna `grid-cols-3` sin fallback `grid-cols-1 md:grid-cols-3` | HIGH |
| B4 | Width fijo en `px` que no entra en 360px (`w-96` = 384px) sin responsive override | HIGH |
| B5 | `min-h-screen` en lugar de `min-h-dvh` (dynamic viewport iOS) | MEDIUM |
| B6 | `100vh` literal en CSS / style → cambiar a `100dvh` | MEDIUM |
| B7 | Containers con `max-w-xl`+ que no centran (`mx-auto`) → puede romper sensación de "anclado al borde" en desktop | INFO |

**Excepción:** `features/admin-*/**` y `features/{store-validation,content-moderation,user-management}/**` son desktop-first por contexto (herramienta interna). En esos, B1–B4 son INFO, no BLOCKER. Pero tokens (A1–A6) siguen aplicando full.

**Cómo buscar:**
```bash
grep -rEn "(md|lg|xl):(hidden|block|flex|grid)" features/<scope> | grep -v "test"
grep -rn "min-h-screen" features/<scope>
grep -rn "100vh" features/<scope>
```

---

## C — Touch targets (§11.1 regla #2)

| ID | Check | Sev |
|---|---|---|
| C1 | Botón `<button>` o `<Link>` con tamaño < 44×44px sin `hitSlop` ni padding wrapper | HIGH |
| C2 | Íconos clickeables `size-4`, `size-5`, `size-6` sin padding del wrapper para llegar a 44px | HIGH |
| C3 | `h-6`/`h-7`/`h-8` aplicado a botones directos (sin padding interno suficiente) | HIGH |
| C4 | Inputs con `h-8` o menor (no se puede tocar bien en mobile) | HIGH |

**Excepción admin:** en interfaces admin desktop-first, C1–C4 son MEDIUM (mouse precision). Pero si la admin se va a usar en tablet, mantener 44px. Decidir caso por caso y documentar.

**Cómo buscar:**
```bash
grep -rEn "<button" features/<scope> | head -50
grep -rEn "size-(4|5|6|7|8)" features/<scope>
```

---

## D — Typography

| ID | Check | Sev |
|---|---|---|
| D1 | Body text en mobile < 16px: `text-xs`/`text-sm` aplicado a `<p>` largos o bloques de párrafos | HIGH |
| D2 | `<input>` sin `text-base` explícito y default Tailwind < 16px → iOS hace zoom al focus | BLOCKER |
| D3 | Headers usando `font-display` correctamente (no Inter / system fonts) | MEDIUM |
| D4 | Tracking/leading inconsistente (mezcla de `tracking-tight`, `tracking-tighter`, literales) | INFO |

---

## E — Safe area y elementos fijos

| ID | Check | Sev |
|---|---|---|
| E1 | `fixed bottom-0` sin `pb-safe` → contenido se mete debajo de gesture bar iOS | BLOCKER |
| E2 | `sticky top-0` sin `pt-safe` en pantallas full-bleed → puede solapar con notch | MEDIUM |
| E3 | `fixed inset-x-0 bottom-0` necesita también `z-` explícito para no quedar debajo de otro fixed | HIGH |

**Cómo buscar:**
```bash
grep -rEn "fixed.*bottom-0" features/<scope> | grep -v "pb-safe"
grep -rEn "sticky.*top-0" features/<scope> | grep -v "pt-safe"
```

---

## F — Container/Presentational (CLAUDE.md §6.4) — bonus check

| ID | Check | Sev |
|---|---|---|
| F1 | Componente "dumb" (no `.container.tsx`) usando hooks de datos (`useQuery`, `useMutation`, `useStore` de Zustand de feature) | MEDIUM |
| F2 | Componente con > 200 líneas (split required) | MEDIUM |
| F3 | Archivo con > 300 líneas hard, > 400 si imposible (split required) | MEDIUM |

---

## G — Inmutabilidad / TS (CLAUDE.md §6.1, §6.6) — bonus check

| ID | Check | Sev |
|---|---|---|
| G1 | Uso de `any` sin `@ts-expect-error` justificado | HIGH |
| G2 | `as` casts sin razón clara | MEDIUM |
| G3 | Mutación visible (`array.push`, `obj.prop =`) en código de UI | MEDIUM |

---

## Formato del reporte

Cada chat genera `docs/audits/CHAT-<N>-report.md` con esta estructura:

```markdown
# CHAT N — Auditoría de [scope corto]

**Branch:** t2/audit-<slug>
**Worktree:** /Users/martinoficialdegui/Desktop/ambulante-<slug>
**Fecha:** YYYY-MM-DD

## Resumen

- Archivos auditados: X
- Violations encontradas: Y (B blockers / H high / M medium / I info)
- Violations fixed en este chat: Z
- Violations deferred (necesitan shared changes): W

## Detalle de violations

| # | Archivo:línea | Regla | Sev | Estado | Notas |
|---|---|---|---|---|---|
| 1 | features/auth/components/LoginForm.tsx:42 | A1 (hex hardcoded) | BLOCKER | FIXED | usado `bg-brand-primary` |
| 2 | features/landing/components/Hero.tsx:88 | B3 (grid sin mobile fallback) | HIGH | FIXED | `grid-cols-1 md:grid-cols-3` |
| 3 | features/auth/components/SocialButtons.tsx:25 | A4 (shadow custom) | HIGH | DEFERRED | necesita token `shadow-auth-button` en `tokens.ts` |
| ... |

## Recommendations para Fase 2 (shared changes)

1. **Agregar token X**: razón Y, propuesta `RADIUS.modal = "16px"`
2. **Crear shared component Z**: usado en N features, candidato a `shared/components/Z/`
3. **Refactor cross-cutting**: <descripción>

## Conventional commits hechos

- abc1234 fix(auth): replace hex literals with brand tokens
- def5678 fix(landing): add mobile-first fallback to feature grid
- ...
```

---

## Reglas de ejecución

1. **No tocar archivos fuera del scope.** Si encontrás violations en off-limits → DEFERRED en el reporte.
2. **No agregar tokens nuevos a `tokens.ts`.** Si necesitás un token nuevo, DEFERRED.
3. **No crear componentes en `shared/components/`.** Si identificás patrón compartible, DEFERRED con recommendation.
4. **No tocar `messages/es-AR.json` ni `tailwind.config.ts`.** Si necesitás nuevas claves, DEFERRED.
5. **Tests:** mantener `pnpm typecheck` + `pnpm lint` + `pnpm test` verdes. Si un test rompe por el refactor, fix el test (no skip).
6. **Commits granulares por categoría:** `fix(<scope>): replace hardcoded hex with tokens` separado de `fix(<scope>): mobile-first fallbacks`.
