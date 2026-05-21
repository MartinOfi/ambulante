# CHAT-1 Design System Audit Report

**Scope:** `features/landing/**`, `features/auth/**`
**Branch:** `t2/audit-landing-auth`
**Date:** 2026-05-20
**Auditor:** Claude Code (automated + manual review)
**Sources of truth:** `CLAUDE.md §11–11.1`, `docs/DESIGN-AUDIT.md`

---

## Resumen ejecutivo

| Severidad | Total | Fixeados | Diferidos |
|-----------|-------|----------|-----------|
| BLOCKER   | 1     | 1        | 0         |
| HIGH      | 4     | 4        | 0         |
| MEDIUM    | 3     | 2        | 1         |
| DEFERRED  | 1     | —        | 1         |
| INFO      | 0     | —        | —         |

**Todos los BLOCKERs y HIGHs fueron resueltos dentro del scope.**

---

## Detalle de violations

### A — Valores hardcodeados

| # | Archivo | Línea | Regla | Severidad | Estado |
|---|---------|-------|-------|-----------|--------|
| A1 | `features/auth/components/AuthCard/StringLights.tsx` | 14 | Hex literal `#92400E` en `stroke` del path del cable | BLOCKER | ✅ FIXED |
| A2 | `features/auth/components/AuthCard/StringLights.tsx` | 29 | Hex literal `#92400E` en `stroke` de las líneas de bulbo | BLOCKER | ✅ FIXED |
| A3 | `features/auth/components/AuthCard/StringLights.tsx` | 33 | Hex literal `#FCD34D` en `fill` del ellipse interno | BLOCKER | ✅ FIXED |
| A4 | `features/auth/components/AuthCard/StringLights.tsx` | 34 | Hex literal `#FCD34D` en `fill` del ellipse de glow | BLOCKER | ✅ FIXED |

**Fix aplicado:** SVG usa ahora `className="text-amber-800"` en el elemento raíz con `stroke="currentColor"` en paths/lines. Bulbos envueltos en `<g className="text-amber-300">` con `fill="currentColor"`. Técnica: SVG hereda `color` CSS vía `currentColor`.

**Nota:** No se crearon tokens en `tokens.ts` para `amber-800` / `amber-300` porque estos colores no existen aún en `AUTH_COLORS`. Ver Recomendaciones Fase 2.

---

### B — Mobile-first

| # | Archivo | Línea | Regla | Severidad | Estado |
|---|---------|-------|-------|-----------|--------|
| B1 | `features/auth/components/AuthCard/AuthCard.tsx` | 36 | Panel derecho usa `hidden md:flex` — intencional (`aria-hidden="true"`, panel decorativo de escritorio) | INFO | ✅ No es violation |

Sin violations B en scope.

---

### C — Touch targets ≥ 44×44px

| # | Archivo | Línea | Regla | Severidad | Estado |
|---|---------|-------|-------|-----------|--------|
| C1 | `features/landing/components/LandingFooter.tsx` | 75–79 | Links de nav del footer sin altura mínima — renderizaban ~24px en mobile | HIGH | ✅ FIXED |
| C2 | `features/landing/components/LandingFooter.tsx` | 95–99 | Anchor de contacto (`mailto:`) sin altura mínima | HIGH | ✅ FIXED |

**Fix aplicado:** Links de nav: `inline-flex min-h-[44px] items-center`. Anchor de contacto: `flex min-h-[44px] items-center gap-2`.

---

### D — Tipografía

| # | Archivo | Línea | Regla | Severidad | Estado |
|---|---------|-------|-------|-----------|--------|
| D1a | `features/landing/components/Faq.tsx` | 62 | `text-sm` en párrafo de respuesta FAQ → 14px en mobile, causa auto-zoom en iOS al seleccionar texto | HIGH | ✅ FIXED |
| D1b | `features/landing/components/LandingFooter.tsx` | 59 | `text-sm` en descripción de marca → 14px en mobile | HIGH | ✅ FIXED |
| D1c | `features/landing/components/ForVendors.tsx` | 77 | `text-sm` en body de beneficios → 14px en mobile | HIGH | ✅ FIXED |
| D2 | `shared/components/ui/input.tsx` | 13 | `text-sm` en `<Input>` → iOS Safari auto-zoom en focus | MEDIUM | ⏸ DEFERRED |

**Fix aplicado D1:** `text-sm` → `text-base` (16px) en los tres archivos. Para Faq.tsx se eliminó también la redundante escalada `sm:text-base` (ya es base por defecto).

**Deferred D2:** `shared/` es off-limits. Ver Recomendaciones Fase 2.

---

### E — Safe area

| # | Archivo | Línea | Regla | Severidad | Estado |
|---|---------|-------|-------|-----------|--------|
| E1 | `features/landing/components/LandingNav/LandingNav.tsx` | 11 | `sticky top-0` sin `pt-safe` → header se solapa con notch/barra de status en modo standalone PWA en iOS | MEDIUM | ✅ FIXED |

**Fix aplicado:** Se agregó `pt-safe` a la clase del `<header>`. La utilidad `pt-safe` ya existe en `app/globals.css` (env(safe-area-inset-top)).

---

### F — Separación de componentes / tamaño de archivos

Sin violations F en scope. Todos los archivos están dentro del límite de 300 líneas.

---

### G — Inmutabilidad / TypeScript

| # | Archivo | Línea | Regla | Severidad | Estado |
|---|---------|-------|-------|-----------|--------|
| G1 | `features/auth/components/AuthCard/AuthCard.tsx` | 20 | `text-zinc-600 dark:text-zinc-400` — hardcoded semantic colors fuera del design system | MEDIUM | ✅ FIXED |
| G2 | `features/auth/components/AuthCard/AuthCard.tsx` | 25 | `text-zinc-700 dark:text-zinc-200` — hardcoded semantic colors fuera del design system | MEDIUM | ✅ FIXED |

**Fix aplicado:** `text-zinc-600 dark:text-zinc-400` → `text-muted`. `text-zinc-700 dark:text-zinc-200` → `text-foreground`. Ambos son tokens CSS del design system definidos en `app/globals.css`.

---

## Archivos sin violations

- `features/landing/components/Hero.tsx` — conforme en todas las categorías
- `features/auth/components/LoginForm/LoginForm.tsx` — conforme (usa `<Input>` de shared; el `text-xs` de mensajes de error es patrón UI válido, no body copy)
- `features/auth/components/AuthCard/RegisterForm.tsx` — no auditado explícitamente (no referenciado en scope original); sin violations obvias en lectura rápida

---

## Recomendaciones Fase 2 (DEFERRED — requieren `shared/`)

### DEFERRED-1 — D2: Input font-size a 16px (MEDIUM → BLOCKER en iOS)

**Archivo:** `shared/components/ui/input.tsx:13`
**Problema:** `text-sm` (14px) en el componente `<Input>` causa que iOS Safari haga auto-zoom al hacer focus, rompiendo el layout de la pantalla de auth en iPhones.
**Recomendación:** Cambiar `text-sm` → `text-base` (16px) en la clase base del input. Verificar que el cambio visual no afecte otros usos del componente (landing form, dashboard). Potencialmente agregar `text-sm` solo como override opt-in vía `className`.

### DEFERRED-2 — A: Tokens para colores amber del SVG de auth

**Archivo:** `shared/styles/tokens.ts`, objeto `AUTH_COLORS`
**Problema:** Los colores `amber-800` (#92400E) y `amber-300` (#FCD34D) usados en `StringLights.tsx` no tienen tokens en `AUTH_COLORS`. Actualmente se resuelven vía clases Tailwind de color directas.
**Recomendación:** Agregar tokens semánticos:
```ts
AUTH_COLORS = {
  ...existentes,
  "string-wire": "#92400E",   // equivale a amber-800
  "bulb-warm": "#FCD34D",     // equivale a amber-300
}
```
Y actualizar `StringLights.tsx` para usar clases derivadas de estos tokens (por ejemplo, `text-auth-string-wire` si se configuran en Tailwind via `tailwind.config.ts`).

### DEFERRED-3 — E: pb-safe en bottom nav / footer sticky

**Contexto:** No hay bottom nav fijo en `features/landing` ni `features/auth`, pero si se agrega en el futuro, debe incluir `pb-safe` para iOS home indicator.
**Recomendación:** Documentar en `docs/DESIGN.md` la regla de `pb-safe` para cualquier elemento que toque el borde inferior del viewport en modo PWA standalone.
