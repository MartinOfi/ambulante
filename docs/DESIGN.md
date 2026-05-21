# Design System — Ambulante

> Contrato visual y de interacción de la PWA Ambulante. Acá vive el **por qué** y el **cuándo**; los valores numéricos viven en [`shared/styles/tokens.ts`](../shared/styles/tokens.ts) (runtime source of truth). Este doc **nunca duplica valores** — los referencia por nombre (ej. `RADIUS.card`, `text-warning`).
>
> **Reglas duras de governance:** [CLAUDE.md §11](../CLAUDE.md#11-design-system).
> **Catálogo de componentes shared:** [`shared/REGISTRY-detail/ui.md`](../shared/REGISTRY-detail/ui.md).

---

## 1. Brand narrative — "Calle de noche"

**Concepto:** food trucks porteños a las 21 hs. Asfalto húmedo, neón cálido, ventanilla iluminada. Confidence en superficies oscuras, naranja brand como **calor/señal** (no relleno), tipografía con carácter, micromotion que se siente táctil — no decorativa.

### POV en una línea

> *Una herramienta para encontrarse físicamente con la calle. Nada de marketplace transaccional, nada de pagos, nada de chat. Solo el mapa que te dice quién está ahí y la coordinación mínima para que el encuentro suceda.*

### Anclas visuales

- **Surfaces cálidas** — crema (`--surface`), no blanco clínico. Dark mode = noche, no neutral.
- **Naranja brand** — acento de calor y señal. Reservado para CTAs primarios, indicador activo de nav, halos de estado activo. **No es color de relleno** de bloques grandes.
- **Azul brand-accent** — exclusivo del pin de ubicación del usuario en el mapa. **No se usa para otra cosa**, ni siquiera para "info" (para eso está `info` semántico).
- **Sombras direccionales y específicas** — `shadow-pin`, `shadow-fab`, `shadow-sheet` definidas por uso, no por nivel arbitrario (`shadow-lg`).

---

## 2. Foundations (reglas duras)

### 2.1 Mobile-first — NO negociable

Toda la app se diseña primero en mobile (≥360px) y se escala con prefijos Tailwind (`sm:`, `md:`, `lg:`). Ver [`CLAUDE.md §11.1`](../CLAUDE.md#111-mobile-first-no-negociable) para las 7 reglas duras.

Excepción documentada: el área `<main>` de páginas admin (`app/(admin)/...`) puede ser desktop-first por contexto de uso (tablas anchas, dashboards densos). El **chrome** del admin (header + bottom nav) sigue las mismas reglas mobile-first.

### 2.2 Dark mode awareness

- **Light mode** = default público (landing/auth/cliente diurno en la calle). Surface = crema.
- **Dark mode** = experiencia nocturna por excelencia. Surface = casi-negro azulado.
- Cada token de color tiene **valores propios para light y dark** (ver `COLORS.raw.light` y `COLORS.raw.dark`).
- **Los tokens del brand son distintos en cada modo**: en light `--brand-primary` es más oscuro (37% L) para WCAG AA sobre crema; en dark es más claro (55% L) para WCAG AA sobre superficie oscura. Esto se debe a que el contraste cambia con el fondo.
- **Componentes nunca deciden colors por modo manualmente** (`text-zinc-900 dark:text-zinc-100`). El token ya cambia solo.

### 2.3 Accessibility

| Regla | Mínimo |
|---|---|
| Contraste body text vs background | WCAG AA 4.5:1 |
| Contraste text grande vs background | WCAG AA 3:1 |
| Touch target mobile | 44×44 px (Apple HIG) |
| Body font-size mobile | ≥ 16 px (evita auto-zoom iOS) |
| `<input>` font-size | ≥ 16 px |
| Focus rings | Siempre visibles (`focus-visible:ring-*`) |
| `aria-label` en botones icon-only | Obligatorio |
| `motion-safe:` prefijo en animaciones | Siempre |

### 2.4 Token discipline

**Nunca hardcodear** colores, radii, shadows, font-sizes en componentes. Si el valor que necesitás no existe en `tokens.ts`:

1. Agregalo al token (mismo PR si se justifica, o defer a NT-XX si requiere debate de diseño).
2. Actualizá `globals.css` con la variable CSS correspondiente.
3. Actualizá este doc (sección Components / Colors / Shadows) si introduce un patrón nuevo.

**Anti-patterns documentados:**
- ❌ `bg-[hsl(var(--brand-primary))]` → ✅ `bg-brand` (bracket-notation bypasea el alias semántico).
- ❌ `bg-zinc-100 text-zinc-700` → ✅ `bg-muted/15 text-muted-foreground` (zinc no existe en el sistema).
- ❌ `rounded-[20px]` → ✅ `rounded-card`.
- ❌ `shadow-[0_8px_24px_rgba(234,88,12,0.45)]` → ✅ `shadow-fab`.
- ❌ `text-amber-800` para semántica warning → ✅ `text-warning`.

---

## 3. Colors

Todos los valores HSL viven en [`shared/styles/tokens.ts → COLORS.raw`](../shared/styles/tokens.ts) y [`app/globals.css`](../app/globals.css). Acá documentamos el **rol** de cada token.

### 3.1 Brand

| Token | Clase Tailwind | Rol |
|---|---|---|
| `--brand-primary` | `bg-brand`, `text-brand` | CTAs primarios, indicador activo de nav, halos de estado activo, precios "desde $X". **No usar como relleno de bloques grandes.** |
| `--brand-primary-hover` | `bg-brand-hover` | Hover state del CTA primario. |
| `--brand-accent` | `bg-brand-accent` | **Exclusivo del pin de ubicación del usuario en el mapa.** No usar para otra cosa. |

### 3.2 Surfaces

| Token | Clase Tailwind | Rol | Nivel |
|---|---|---|---|
| `--surface` | `bg-surface` | Body / canvas principal. Crema cálida (no blanco clínico) en light, noche profunda en dark. | 0 |
| `--surface-elevated` | `bg-surface-elevated` | Cards, modals, bottom sheets, sticky headers. Blanco puro en light, casi-negro elevado en dark. | 1 |
| `--ink` | `bg-ink` | "Bloque más oscuro" decorativo (hero del landing, secciones de producto en showcase). Stays dark en ambos modos. | — |

### 3.3 Text

| Token | Clase Tailwind | Rol |
|---|---|---|
| `--foreground` | `text-foreground` | Headings, body text principal. |
| `--muted` | `text-muted`, `text-muted-foreground` | Texto secundario, metadata, descripciones, placeholders. |
| `--primary-foreground` | `text-primary-foreground` | Texto encima de `bg-brand` (siempre blanco puro en ambos modos). |

### 3.4 Semantic + Status

| Token | Clase Tailwind | Rol | Cuándo usar |
|---|---|---|---|
| `--success` | `text-success`, `bg-success/10..15` | Estado "abierto", confirmaciones, transiciones positivas (pedido aceptado), KPI bien. | Badge "Abierto", `step-completed`, mensaje "Tu pedido fue confirmado". |
| `--warning` | `text-warning`, `bg-warning/15` | Atención, tienda pending de validación, KPI warning, estado "recibido" del pedido. | Badge "Pendiente de aprobación", KPI atención. |
| `--info` | `text-info`, `bg-info/15` | Informativo. Estado "enviado" del pedido. **No confundir con `--brand-accent`** (ese es solo para el pin de location). | Badge "Enviado" en order status. |
| `--transit` | `text-transit`, `bg-transit/15` | Estados "en tránsito" del pedido (EN_CAMINO). | Badge "En camino". |
| `--destructive` | `text-destructive`, `bg-destructive/10..15` | Errores, rechazos, cancelaciones, acciones destructivas. | Botón "Cancelar pedido", badge "Rechazado", error messages. |

**Patrón de uso para badges semánticos:** `bg-{token}/15 text-{token}` (fill suave + texto saturado). Para botones destructive primarios: `bg-destructive text-white`.

### 3.5 Borders

| Token | Clase Tailwind | Rol |
|---|---|---|
| `--border` | `border-border`, `bg-border` | Bordes de cards, inputs, dividers. Sutil pero presente. |

Para dividers entre items de una lista (más sutil que `border-border`), usar `divide-foreground/[0.06]` directo.

### 3.6 Auth panel (fixed dark)

`AUTH_COLORS` en `tokens.ts` define una paleta **fija dark** (no theme-aware) para el panel derecho del `AuthCard`. No usar fuera de ese contexto.

---

## 4. Typography

### 4.1 Font families

| Token | CSS var | Rol |
|---|---|---|
| `TYPOGRAPHY.fontFamilies.display` | `--font-display` (Space Grotesk) | Headings, nombres de tienda, logotype, números display (totales, precios grandes). |
| `TYPOGRAPHY.fontFamilies.sans` | `--font-sans` (Inter) | Body text, UI controls, descripciones, formularios. |

**Cuándo usar display:** títulos de sección (h1/h2/h3), nombres propios prominentes (tiendas), totales con peso. **Nunca para body copy** — pierde legibilidad en bloques largos.

### 4.2 Type scale (custom)

Definidos en `FONT_SIZE` y consumidos por Tailwind:

| Clase | Tamaño | Uso |
|---|---|---|
| `text-3xs` | 9px | Vendor markers del mini-map (extremo) |
| `text-2xs` | 10px | Live badge, radio labels chicos |
| `text-xs-tight` | 11px | Status chips, eyebrows uppercase, distance/price tags en store cards |
| `text-xs` | 12px (Tailwind) | Helper text, error messages |
| `text-sm` | 14px (Tailwind) | **Solo para chips, badges, captions. NO para body en mobile.** |
| `text-base` | 16px (Tailwind) | **Body text mobile (mínimo iOS)**, descripciones |
| `text-lg` | 18px | Subtítulos |
| `text-xl` | 20px | h3, totales medianos |
| `text-2xl` | 24px | h2, nombres de tienda |
| `text-3xl` | 30px | Totales grandes (KPI value) |
| `text-display-auth` | 40px tight (lh 0.88) | Logotype "AMBULANTE" en AuthCard |
| `text-display-hero` | clamp 32–56px (lh 0.9) | Hero headings del landing |

**Regla crítica:** body text en mobile (`<p>` largos, descripciones) usa **`text-base` (16px) o mayor**. `text-sm` causa auto-zoom de iOS Safari al hacer focus en inputs adyacentes.

### 4.3 Weights

- `font-medium` (500) — labels, badges
- `font-semibold` (600) — headings, CTAs, nombres prominentes
- `font-bold` (700) — totales, números display
- `font-display font-semibold` — combo para títulos de sección

### 4.4 Casing y tracking

- **Eyebrows** (TOTAL, X PRODUCTOS, X TIENDAS): `text-[11px] uppercase tracking-[0.08em] text-muted`. Wide tracking + small caps.
- **Body**: sentence case sin tracking.
- **Headings**: `tracking-tight` (-0.025em) para condensar el feel display.

### 4.5 Tabular numerals

Cualquier número que cambie en runtime (precios, distancias, contadores) usa `tabular-nums` para evitar layout shift.

---

## 5. Spacing & layout

### 5.1 Base unit

**4px / 8px.** Tailwind default. Usar siempre múltiplos: `gap-2`, `gap-3`, `gap-4`, `gap-6`, `gap-8`. Evitar `gap-2.5` o números arbitrarios.

### 5.2 Container widths

| Token | Uso |
|---|---|
| `max-w-sm` (24rem) | AuthCard, modales chicos |
| `max-w-lg` (32rem) | Body de páginas cliente mobile (OrderTracking, StoreProfile) |
| `max-w-2xl` (42rem) | StoreShell main + BottomNav |
| `MAX_WIDTHS["content-sm"]` (260px) | EmptyRadius message |
| `MAX_WIDTHS["content-md"]` (320px) | LocationDenied dialog |

### 5.3 Safe area (iOS PWA standalone)

Cualquier elemento fijo que toque los bordes del viewport debe respetar safe-area-inset:

- **Bottom nav fijo** → `pb-safe` (gesture bar iOS)
- **Header sticky/fixed** → `pt-safe` (notch/status bar)
- **CTAs flotantes en bottom** → `pb-safe` o offset arriba del bottom nav

Las utilidades viven en `globals.css` (`@layer utilities`): `pb-safe`, `pt-safe`, `safe-bottom`, `safe-top`.

### 5.4 Viewport height

Usar `min-h-dvh` (dynamic viewport) en lugar de `min-h-screen` (`100vh`). El primero respeta la barra dinámica del browser mobile; el segundo deja contenido cortado.

---

## 6. Radii

| Token | Valor | Clase | Uso |
|---|---|---|---|
| `RADIUS.card` | (ver tokens.ts) | `rounded-card` | Cards de feature (StoreCard, OrderCard, ProductCard) |
| `RADIUS.sheet` | (ver tokens.ts) | `rounded-sheet`, `rounded-t-sheet` | Bottom sheets, modals que vienen de abajo |
| `rounded-2xl` | Tailwind | `rounded-2xl` | Thumbnails, image frames |
| `rounded-xl` | Tailwind | `rounded-xl` | Inputs grandes, cards secundarios |
| `rounded-lg` | Tailwind | `rounded-lg` | Buttons, inputs default, dialogs |
| `rounded-md` | Tailwind | `rounded-md` | Chips chicos, helper UI |
| `rounded-full` | Tailwind | `rounded-full` | Pills, avatars, FAB, círculos de acción (+/-) |

**Regla:** nunca `rounded-[Npx]` con valor literal. Si necesitás algo entre `lg` y `xl`, agregalo a `RADIUS` con un nombre semántico.

---

## 7. Shadows

| Token | Clase | Cuándo usar |
|---|---|---|
| `SHADOWS.pin` | `shadow-pin` | Map pins (marker de tienda). Naranja sutil. |
| `SHADOWS.fab` | `shadow-fab` | CTAs primarios circulares (FAB del +, RecenterFAB). Naranja prominente. |
| `SHADOWS.sheet` | `shadow-sheet` | Bottom sheets, cards elevados sobre crema/dark. |
| `SHADOWS["card-brutal"]` | `shadow-card-brutal` | Estilo brutalista (offset sólido) — uso decorativo en landing/hero. |

**Anti-pattern:** `shadow-lg`/`shadow-xl`/`shadow-2xl` de Tailwind default. Son grises arbitrarios sin contexto. Usar siempre los tokens custom.

---

## 8. Motion

### 8.1 Duraciones

| Token | Valor (ms) | Uso |
|---|---|---|
| `MOTION.durations.fast` | 200 | Micro-interactions (hover, focus) |
| `MOTION.durations.base` | 300 | Page transitions, modal open/close |
| `MOTION.durations.slow` | 500 | Énfasis (rare) |

### 8.2 Easings

- `MOTION.easings.easeOut` — entradas (más rápido al final = se siente liviano)
- `MOTION.easings.easeInOut` — transiciones que vuelven a su estado
- `MOTION.easings.linear` — solo animaciones infinitas (radar, marquee)

### 8.3 Animations registradas

Todas con prefijo `amb-*` en `globals.css` o como `animate-*` registradas en Tailwind via `MOTION.animations`:

| Animation | Uso |
|---|---|
| `animate-fade-up` | Stagger de entrada de elementos (page-load OrderDetail, items aparecen) |
| `animate-sheet-in` / `out` | Bottom sheet slide |
| `animate-backdrop-in` / `out` | Modal overlay fade |
| `animate-pulse-pin` | Map pins activos |
| `animate-icon-bounce` | Feedback al agregar producto al cart |
| `amb-radar` | Radar ripple del usuario en el mapa |
| `amb-live-blink` | Indicador "EN VIVO" |

### 8.4 Reduced motion

**Siempre** usar prefijo `motion-safe:` en animaciones. `globals.css` ya tiene un override global para `prefers-reduced-motion: reduce` que mata todas las animaciones — pero el prefijo `motion-safe:` es la forma idiomática de Tailwind y deja el código auto-documentado.

---

## 9. Components (catálogo y patrones)

Para el inventario completo de cada componente shared (props, archivos, API), ver [`shared/REGISTRY-detail/ui.md`](../shared/REGISTRY-detail/ui.md). Acá documentamos **cuándo usar cada uno** y los patrones visuales.

### 9.1 Button (`shared/components/ui/button.tsx`)

**Variantes:**
- `default` — CTA primario, bg-brand, shadow-pin
- `destructive` — acciones destructivas (cancelar, eliminar)
- `outline` — secundario, bg-surface-elevated
- `secondary` — terciario muted
- `ghost` — minimal, sin background
- `link` — text-brand con underline on hover

**Sizes:**
- `default` — h-10 (40px), uso general
- `sm` — h-9 (36px), **solo desktop / contextos secundarios** — no cumple 44px touch target
- `lg` — h-11 (44px), **default para CTAs primarios mobile** (cumple Apple HIG)
- `icon` — h-9 w-9, **requiere padding wrapper** o `hitSlop` equivalente para llegar a 44px

**Regla:** en pantallas mobile primarias usar `size="lg"` o `size="default"` + `className="h-11"` para asegurar 44px.

### 9.2 Input (`shared/components/ui/input.tsx`)

- Default `h-10` (40px) — borderline para mobile
- `text-base` (16px) — **obligatorio para evitar auto-zoom iOS**
- Usa `bg-surface`, `border-border`, `focus-visible:ring-brand`

Para inputs en flows mobile críticos (login, register, onboarding), considerar `className="h-11"` para 44px exact.

### 9.3 Card (`shared/components/ui/card.tsx`)

Wrapper estándar shadcn. Sub-exports: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.

**Patrón para cards de feature** (StoreCard, OrderCard):
```
rounded-card bg-surface-elevated p-3
ring-1 ring-foreground/[0.04] shadow-sheet
hover:-translate-y-[1px] hover:ring-foreground/10
active:scale-[0.98]
```

### 9.4 Dialog (`shared/components/ui/dialog.tsx`)

Modal accesible Radix-based. Focus trap + Escape dismiss + scroll lock automáticos. Usar para confirmaciones destructivas y formularios admin.

### 9.5 Badge (`shared/components/ui/badge.tsx`)

Variantes: `default` (brand), `secondary`, `destructive`, `outline`. Para status colors customizados usar `<Badge variant="outline" className="bg-warning/15 text-warning border-warning/20">`.

### 9.6 ProductImage (`shared/components/ProductImage/`)

Wrapper de `next/image` con **aspect-ratio fijo** que reserva espacio (CLS = 0). Cuando `src` está ausente o falla, renderiza placeholder SVG con gradient cálido.

**Props clave:**
- `aspect="square" | "4/3" | "16/9"`
- `rounded="md" | "lg" | "xl" | "2xl" | "card"`
- `sizeClassName="size-14"` etc.

**Cuándo usar:** thumbnails de productos en ProductRow / CartItemRow, foto de tienda en StoreCard, header del StoreDetailSheet, avatar de tienda en OrderTracking header.

**Anti-pattern:** `<img src={photoUrl ?? "/placeholder.svg"} />` directo. Pierde lazy load, sizes responsivos, fallback consistente.

### 9.7 OrderStatusTimeline (`shared/components/OrderStatusTimeline/`)

Stepper vertical para máquinas de estado de pedido. Dot + línea conectora + label + timestamp opcional. Estados visuales: completed (✓ verde), current (brand pulsante con halo), pending (outline mute), terminal-error (destructive).

**Cuándo usar:** OrderTracking dumb component. Cualquier flow con estados secuenciales (no solo orders — podría usarse para onboarding multistep).

### 9.8 BottomNav (`shared/components/BottomNav/`)

Nav inferior fija con safe-area, backdrop blur. Items con icon + label, indicador activo (dot brand + text color). Unifica cliente, tienda y admin con set de items propios por rol.

**Patrón visual del item activo:** texto en `text-brand`, dot indicador arriba del ícono con `shadow-[0_0_6px_hsl(var(--brand-primary)/0.6)]`.

### 9.9 AvailabilityToggle (`features/store-shell/components/AvailabilityToggle/`)

Switch sticky en top del store shell. Muestra estado disponibilidad + GPS status. **No duplicar** dentro del dashboard — el shell ya lo muestra siempre.

### 9.10 Iconografía

- **Stroke 1.5** (definido en `ICON_STROKE_WIDTH`)
- **Sizes canónicos:** `size-4` (16px inline), `size-5` (20px botones), `size-6` (24px nav)
- **Set único:** `lucide-react`. **No mezclar con emojis** para íconos estructurales.
- **Lazy loaded** via `<Icon name="..." />` (cache module-level).

---

## 10. Do's and Don'ts (destilados del audit)

Basado en violations reales encontradas en los 4 chats de auditoría Fase 1 + Fase 2 (`docs/audits/CHAT-{1,2,3,4}-report.md`).

### ✅ Do

- **Usá `text-base` (16px) en `<p>` largos y `<input>`** — evita iOS auto-zoom (D2 BLOCKER).
- **Centrá el contenido mobile-first** con `mx-auto max-w-lg px-4`.
- **Probá en 360×640 y 390×844** antes de claim "listo". Si no se probó en mobile, no está hecho.
- **Animá con `motion-safe:` prefix** y duración 200-300ms (`motion-safe:animate-fade-up`).
- **Reservá espacio con `aspect-ratio`** para imágenes asincrónicas (`<ProductImage>` lo hace solo).
- **Para badges semánticos:** `bg-{token}/15 text-{token}`. Para CTAs primarios destructivos: `bg-destructive text-white`.
- **`min-h-dvh` siempre**, nunca `min-h-screen` o `100vh`.
- **`pb-safe` / `pt-safe` en elementos fijos** que tocan bordes del viewport.
- **Touch targets ≥ 44×44px** en mobile. `size="lg"` en `Button`, o `className="h-11"`, o padding wrapper para íconos chicos.
- **Confidence en el dark mode** — tokens cambian solos, no hardcodees `dark:bg-...` por componente.
- **Tabular nums** en cualquier número que cambia en runtime (precios, distancias, contadores).

### ❌ Don't

- **No uses palette Tailwind directa** (`bg-zinc-100`, `text-red-700`, `bg-amber-500`). Existen tokens semánticos.
- **No uses bracket-notation tokens** (`text-[hsl(var(--foreground))]`). Existe `text-foreground` directo.
- **No hardcodees hex en JSX** (`stroke="#92400E"`). Para SVG, usar `stroke="currentColor"` y wrap en `text-{token}`.
- **No uses `text-sm` en body text mobile** (causa iOS zoom).
- **No mezcles patrón mobile-first invertido** (`hidden md:block` cuando el elemento debería verse en mobile).
- **No animes sin `motion-safe:`** — rompe accessibility para usuarios con `prefers-reduced-motion`.
- **No uses sombras genéricas Tailwind** (`shadow-lg`, `shadow-xl`). Usar tokens custom (`shadow-pin`, `shadow-fab`, `shadow-sheet`).
- **No dupliques `AvailabilityToggle`** en pantallas tienda — el shell ya lo muestra.
- **No uses `<img>` directo** para productos/stores con URL opcional. Usar `<ProductImage>`.
- **No agregues sub-44px touch targets en mobile** sin wrapper de padding equivalente.
- **No re-purposees `--brand-accent`** fuera del pin de location del mapa. Si necesitás azul info, usar `--info`.

---

## 11. Status colors — mapeos canónicos

### 11.1 Order status → token

Ver `STATUS_COLORS` en `features/orders/components/StoreOrderDetail/StoreOrderDetail.tsx`:

| Estado | Token | Patrón |
|---|---|---|
| ENVIADO | `info` | `bg-info/15 text-info` |
| RECIBIDO | `warning` | `bg-warning/15 text-warning` |
| ACEPTADO | `success` | `bg-success/15 text-success` |
| EN_CAMINO | `transit` | `bg-transit/15 text-transit` |
| FINALIZADO | `muted` | `bg-muted/15 text-muted-foreground` |
| CANCELADO | `destructive` (soft) | `bg-destructive/10 text-destructive` |
| RECHAZADO | `destructive` | `bg-destructive/15 text-destructive` |
| EXPIRADO | `muted` (soft) | `bg-muted/10 text-muted-foreground` |

### 11.2 KPI status → token

Ver `STATUS_CLASSES` en `features/store-analytics/components/KpiCard/KpiCard.tsx`:

| Status | Token | Patrón |
|---|---|---|
| SUCCESS | `success` | `bg-success/15 text-success` |
| WARNING | `warning` | `bg-warning/15 text-warning` |
| DANGER | `destructive` | `bg-destructive/15 text-destructive` |
| NEUTRAL | `muted` | `bg-muted/15 text-muted-foreground` |

### 11.3 Store validation status → token

| Estado | Token |
|---|---|
| approved | `success` |
| pending | `warning` |
| rejected | `destructive` |

---

## 12. Agent prompt guide

Cheat sheet para que AI (o vos en 6 meses) genere componentes coherentes sin tener que abrir 5 archivos.

### Quick color reference

```
text/bg/border brand          → CTAs primarios, indicador activo, precios "desde $X"
text/bg/border brand-accent   → SOLO pin de ubicación del usuario en mapa
text/bg surface               → body canvas
text/bg surface-elevated      → cards, modals, sheets, sticky headers
text/bg foreground            → headings, body principal
text/bg muted                 → secondary text, metadata, descriptions
text/bg success               → estado abierto, confirmaciones, KPI bien
text/bg warning               → atención, pending, KPI atención, recibido
text/bg info                  → enviado (informational)
text/bg transit               → en camino
text/bg destructive           → errores, cancelar, eliminar, rechazado
```

### Component recipes

**CTA primario mobile** (44px tap target):
```tsx
<Button size="lg" className="w-full">Enviar pedido</Button>
```

**Card de feature** (StoreCard pattern):
```tsx
<button className="group flex w-full items-center gap-3 rounded-card bg-surface-elevated p-3 ring-1 ring-foreground/[0.04] shadow-sheet hover:-translate-y-[1px] hover:ring-foreground/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
  ...
</button>
```

**Badge semántico** (warning ejemplo):
```tsx
<span className="inline-flex items-center gap-1 rounded-full bg-warning/15 px-2 py-0.5 text-xs-tight font-semibold text-warning">
  <span aria-hidden="true" className="size-1.5 rounded-full bg-warning" />
  Pendiente
</span>
```

**Bottom CTA bar fija** (con safe area):
```tsx
<div className="fixed inset-x-0 bottom-0 z-50 border-t border-foreground/[0.06] bg-surface-elevated/95 backdrop-blur-md pb-safe">
  <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3">
    ...
  </div>
</div>
```

**Sticky top header** (con safe area):
```tsx
<header className="sticky top-0 z-30 border-b border-foreground/[0.06] bg-surface-elevated/95 backdrop-blur-md pt-safe">
  ...
</header>
```

**Thumbnail con placeholder consistente:**
```tsx
<ProductImage
  src={product.photoUrl}
  alt={product.name}
  aspect="square"
  rounded="xl"
  sizeClassName="size-14"
  sizes="56px"
/>
```

**Order status badge:**
```tsx
const STATUS_COLORS: Record<OrderStatus, string> = {
  [ORDER_STATUS.ENVIADO]: "bg-info/15 text-info",
  [ORDER_STATUS.RECIBIDO]: "bg-warning/15 text-warning",
  [ORDER_STATUS.ACEPTADO]: "bg-success/15 text-success",
  [ORDER_STATUS.EN_CAMINO]: "bg-transit/15 text-transit",
  [ORDER_STATUS.FINALIZADO]: "bg-muted/15 text-muted-foreground",
  [ORDER_STATUS.CANCELADO]: "bg-destructive/10 text-destructive",
  [ORDER_STATUS.RECHAZADO]: "bg-destructive/15 text-destructive",
  [ORDER_STATUS.EXPIRADO]: "bg-muted/10 text-muted-foreground",
};
```

---

## 13. Mantenimiento de este doc

- **Cuando agregás un token nuevo** a `tokens.ts`: actualizar §3 / §6 / §7 con su rol.
- **Cuando agregás un componente shared**: actualizar §9 con cuándo usarlo (no la API — eso vive en REGISTRY-detail/ui.md).
- **Cuando descubrís un anti-pattern recurrente**: agregar a §10 Don't.
- **Cuando cambiás la regla mobile-first o agregás una excepción**: actualizar también `CLAUDE.md §11.1`.
- **Si introducís un patrón cross-componente** (ej. "todos los CTAs mobile usan size=lg"): documentar en §9 + §12 agent prompt guide.

**Lo que NUNCA va acá:**
- Valores numéricos (van a `tokens.ts`).
- API de componentes (van a `shared/REGISTRY-detail/ui.md`).
- Reglas duras de governance (van a `CLAUDE.md §11`).
- Bug reports / parking lot (van a `docs/NEXT-TASK.md`).
