# CLAUDE.md — Ambulante

Guía para Claude Code y cualquier agente/desarrollador que trabaje en este repo.
**PRD completo:** [`docs/PRD.md`](./docs/PRD.md) — fuente de verdad del producto.

---

## 1. Resumen del producto

**Ambulante** es una PWA que conecta clientes con tiendas ambulantes (food trucks, puestos callejeros) vía geolocalización en tiempo real.
**No es un marketplace transaccional**: no procesa pagos, no gestiona stock, no tiene ratings ni chat. Solo coordina la intención de compra para facilitar el encuentro físico.

**Estado actual del repo:** solo frontend. No hay backend todavía — los datos se mockean mientras tanto.

---

## 2. Stack técnico

### Core
- **Framework:** Next.js 15 (App Router) — *actualmente en 14.2.5, migrar cuando haya ventana*
- **Lenguaje:** TypeScript **strict mode** (no negociable)
- **Runtime:** Node 20+
- **Package manager:** `pnpm` (preferido; si el repo hoy tiene `package-lock.json`, migrar a `pnpm-lock.yaml`)

### UI
- **Estilos:** Tailwind CSS v4
- **Componentes base:** `shadcn/ui` (copiados al repo en `shared/components/ui/`)
- **Primitivas:** Radix UI (via shadcn)
- **Iconos:** `lucide-react`
- **Animaciones:** `motion` (ex Framer Motion)

### Formularios y validación
- **Formularios:** `react-hook-form`
- **Validación / schemas:** `zod` — siempre en los boundaries (inputs de usuario, respuestas externas, params de URL).

### Estado
- **Server state / data fetching:** `@tanstack/react-query` v5
- **Client state global:** `zustand` (solo cuando React state local no alcance)
- **URL state:** `nuqs` para filtros sincronizados con query params

### Mapas (crítico)
- **Librería:** `react-map-gl` + **MapLibre GL JS** (open source, sin API key)

### PWA
- **Service worker / PWA:** `serwist` (NO usar `next-pwa`, está abandonado)
- **Push:** Web Push API nativa

### Testing
- **Unit / component:** `vitest` + `@testing-library/react`
- **E2E:** `playwright`
- **Cobertura mínima:** 80%

### Tooling
- `eslint` + `prettier` + `husky` + `lint-staged`
- Conventional commits (`commitlint`)

### Deploy
- **Vercel** (creadores de Next.js)

### Backend futuro (cuando llegue)
- **Supabase** (Postgres + Auth + Realtime + Storage + PostGIS) es el candidato. No lo implementemos todavía; los servicios de datos se mockean en `shared/services/` con interfaces claras para que el swap sea trivial.

---

## 3. Comandos

```bash
pnpm dev         # dev server
pnpm build       # build de producción
pnpm start       # servir build
pnpm lint        # ESLint
pnpm typecheck   # tsc --noEmit
pnpm test        # vitest
pnpm test:e2e    # playwright
```

---

## 4. Arquitectura de carpetas

**Filosofía:** *todo lo reutilizable vive en `shared/`. Las features son islas independientes.*

```
ambulante/
├── app/                      # Next.js App Router (solo rutas, layouts, páginas)
│   ├── (client)/             # Rutas del rol Cliente
│   ├── (store)/              # Rutas del rol Tienda
│   ├── (admin)/              # Rutas del rol Administrador
│   └── layout.tsx
│
├── features/                 # Una carpeta por feature, totalmente aislada
│   ├── <feature-name>/
│   │   ├── components/       # Componentes SOLO de esta feature
│   │   │   ├── <Component>/
│   │   │   │   ├── <Component>.tsx            # dumb (presentational)
│   │   │   │   ├── <Component>.container.tsx  # smart (lógica / data)
│   │   │   │   ├── <Component>.types.ts
│   │   │   │   ├── <Component>.test.tsx
│   │   │   │   └── index.ts
│   │   ├── hooks/            # Hooks específicos de la feature
│   │   ├── services/         # Llamadas a API / mocks
│   │   ├── types/            # Tipos específicos
│   │   ├── utils/            # Helpers específicos
│   │   └── index.ts          # Barrel de exports públicos de la feature
│   │
│   ├── map/                  # Ej: feature del mapa de tiendas
│   ├── order-flow/           # Ej: feature del flujo de pedido
│   └── store-dashboard/      # Ej: dashboard de la tienda
│
├── shared/                   # Todo lo REUTILIZABLE (usado en 2+ lugares)
│   ├── components/
│   │   ├── ui/               # Primitivas shadcn (Button, Card, Input…)
│   │   └── <Custom>/         # Componentes compuestos reutilizables
│   ├── hooks/                # ej: useGeolocation, useDebounce
│   ├── services/             # Clientes de datos (hoy mocks, mañana Supabase)
│   ├── utils/                # Funciones puras genéricas
│   ├── styles/               # Tokens, temas, globals compartidos
│   ├── types/                # Tipos globales del dominio
│   ├── constants/            # Constantes de dominio (estados, timeouts, enums)
│   └── REGISTRY.md           # 🔑 Índice vivo de todo lo disponible en shared/
│
├── docs/
│   └── PRD.md                # PRD completo del producto
│
└── public/
```

### Regla de promoción a `shared/`
- Si algo se usa **en una sola feature** → vive dentro de esa feature.
- Si algo se usa **en 2 o más lugares** → se mueve a `shared/` y se documenta en `shared/REGISTRY.md`.
- Borrar una feature **nunca** debe romper otras — por eso nada cruzado entre features. Si dos features necesitan lo mismo, va a `shared/`.

---

## 5. El registro `shared/REGISTRY.md` (fuente de verdad de lo reutilizable)

El registro tiene **dos niveles**:

1. **`shared/REGISTRY.md`** — orquestador liviano (~2k tokens). Contiene:
   - Tabla de routing por categoría → qué detail file leer
   - Índice rápido alfabético por nombre (Nombre | Tipo | Ruta | Detail)
2. **`shared/REGISTRY-detail/<categoría>.md`** — detalle completo por dominio:
   - `ui.md` — componentes UI primitivos, compuestos, layout y providers
   - `data.md` — query keys, hooks de datos, services, repositories, offline queue
   - `domain.md` — tipos TS, schemas Zod, state machine, domain events, constantes
   - `infra.md` — utils puros, design tokens, config de entorno, stores Zustand
   - `features.md` — componentes/hooks de features existentes
   - `testing.md` — test utilities

**Protocolo de consulta (obligatorio antes de crear algo nuevo):**

1. Leer `shared/REGISTRY.md` — ¿el nombre aparece en el índice rápido? ¿la categoría está en el routing?
2. Si hay candidatos → leer solo el detail file correspondiente.
3. Si ya existe → reutilizar o extender; no duplicar.
4. Si no existe y se crea → actualizar el índice de `REGISTRY.md` Y el detail file correspondiente **en el mismo commit**.

---

## 6. Reglas de código (invariantes — NO negociables)

### 6.1 TypeScript
1. **Prohibido `any`**. Usar `unknown` + narrowing, o definir el tipo correcto. Si es absolutamente inevitable, justificarlo con `// @ts-expect-error <razón>`.
2. **Strict mode siempre activo.** No bajar flags de `tsconfig`.
3. **Nunca `as` casts** sin justificación. Preferir type guards.

### 6.2 Nombres
1. **Prohibido magic strings.** Todo string literal con significado va a `shared/constants/` o `features/<x>/constants.ts` como `const` tipada o `enum as const`.
   - ❌ `if (order.status === "ACCEPTED")`
   - ✅ `if (order.status === ORDER_STATUS.ACCEPTED)`
2. **Prohibido magic numbers.** Mismo tratamiento (`GEO_REFRESH_INTERVAL_MS`, `ORDER_EXPIRATION_MINUTES`…).
3. **Prohibidas variables de una sola letra** que no sean descriptivas. Excepciones acotadas: índice `i` en un `for` clásico, `e` para `event` en handlers cortos. Nada más.
4. **Nombres en inglés** para código (variables, funciones, tipos, archivos). **UI copy en español.**

### 6.3 Funciones
1. **Funciones puras** siempre que sea posible. Efectos secundarios solo en los bordes (event handlers, effects, services).
2. **Máximo 2 parámetros posicionales.** Si hace falta un tercero, es un **objeto único con su interfaz nombrada**, deconstruido en la firma:
   ```ts
   // ❌
   function createOrder(clientId: string, storeId: string, items: Item[], notes: string) {}

   // ✅
   interface CreateOrderInput {
     clientId: string;
     storeId: string;
     items: Item[];
     notes?: string;
   }
   function createOrder({ clientId, storeId, items, notes }: CreateOrderInput) {}
   ```
3. **Máximo 50 líneas por función.** Si crece, extraer helpers.
4. **Una sola responsabilidad.** Si el nombre tiene "y"/"and", hay que partirla.

### 6.4 Componentes — patrón Container / Presentational (Smart/Dumb)
1. **Dumb (`<Component>.tsx`):** solo recibe props y renderiza. **Sin llamadas a hooks de datos, sin fetching, sin estado global.** Son testables y reutilizables.
2. **Smart (`<Component>.container.tsx`):** conecta datos (React Query, Zustand, services) y pasa props al dumb. Nada de JSX complejo acá.
3. **Prohibidos los componentes gigantes.** Máximo **200 líneas por archivo de componente**. Si crece, partir en subcomponentes.
4. **Un componente por archivo.** Nombre del archivo = nombre del componente.
5. **Server Components por defecto.** Marcar `"use client"` solo cuando haya interactividad, hooks o APIs del browser.

### 6.5 Archivos
1. **Máximo 300 líneas por archivo.** Hard limit 400. Si crece, partir por responsabilidad.
2. **Un archivo = una responsabilidad.** No mezclar tipos, utils y componentes en el mismo archivo.
3. **Imports:** absolutos con alias (`@/shared/...`, `@/features/...`). Nada de `../../../`.

### 6.6 Inmutabilidad
1. **Nunca mutar.** Siempre retornar nuevas copias (`...spread`, `map`, `filter`, `Object.assign({}, ...)`, estructuras persistentes).
2. **`const` por default**, `let` solo si hay reasignación real.
3. **`readonly`** en props e interfaces cuando aplique.

### 6.7 Errores
1. **Nunca tragar errores.** Todo `catch` debe loggear (con contexto) y decidir qué mostrar al usuario.
2. **Mensajes de error en UI:** humanos, en español, sin stack traces.
3. **Validación de inputs** en el boundary con Zod — siempre.

### 6.8 Comentarios
1. **Default: no comentar.** Código bien nombrado se explica solo.
2. **Comentar solo el "por qué"** cuando no sea obvio (workaround de un bug, constraint de negocio no capturado en el tipo).
3. **Nunca** comentar "qué hace" el código.

---

## 7. Invariantes de dominio (del PRD)

Estas reglas son del producto y no pueden cambiar sin actualizar `docs/PRD.md` primero.

### 7.1 Máquina de estados del pedido
```
[ENVIADO] → [RECIBIDO] → [ACEPTADO] → [EN_CAMINO] → [FINALIZADO]
               ↓             ↓
           [RECHAZADO]   [CANCELADO]
           [EXPIRADO]
```
- Solo el **actor autorizado** dispara cada transición:
  - Cliente: `ENVIADO`, `EN_CAMINO`, `CANCELADO` (pre-`ACEPTADO`)
  - Tienda: `ACEPTADO`, `RECHAZADO`, `FINALIZADO`
  - Sistema: `RECIBIDO`, `EXPIRADO`
- Estados terminales son inmutables.
- Toda transición registra timestamp.

### 7.2 Privacidad de ubicación
- La ubicación exacta del cliente **nunca** se expone a la tienda antes de `ACEPTADO`.

### 7.3 Roles aislados
- Una tienda no puede ver ni tocar pedidos de otra tienda.
- Un cliente no puede disparar transiciones que le corresponden a la tienda (y viceversa).

### 7.4 Snapshot de productos
- Al crear un pedido se guarda un snapshot del producto. Si después se edita o elimina el producto del catálogo, el pedido conserva lo que tenía al momento de envío.

### 7.5 Geolocalización
- Tienda reporta ubicación cada 30–60s mientras `disponibilidad = activa`.
- Descartar lecturas con error > 50m.
- Si pasan > 2min sin update, marcar "ubicación desactualizada".

### 7.6 Timeouts
- Pedido sin respuesta de tienda → `EXPIRADO` a los 10 min.
- Pedido `ACEPTADO` sin cierre → auto-cierre a las 2h.

### 7.7 Fuera de alcance MVP
Pagos, stock, ratings, chat. **Si aparece una tarea que los incluye, el agente debe detenerse y preguntar.**

---

## 8. Flujo de trabajo esperado del agente

Antes de escribir código:
1. **Leer `shared/REGISTRY.md`** — ¿el nombre o categoría aparecen en el índice? Si hay candidatos, leer el detail file correspondiente (`shared/REGISTRY-detail/<categoría>.md`).
2. **Verificar alcance** — ¿está en §5 del PRD? ¿respeta §7 (invariantes)?
3. **Decidir ubicación** — ¿es de una sola feature o va a `shared/`?
4. **Diseñar tipos primero** (Zod schema → TS type) antes de implementar.
5. **Escribir el test primero** (TDD) para lógica no trivial.

Al terminar código:
1. Si tocó `shared/` → actualizar el índice de `REGISTRY.md` Y el detail file de la categoría.
2. Correr `pnpm lint` + `pnpm typecheck`.
3. Verificar que el archivo resultante cumpla los límites de §6.5 y §6.4.
4. Commit con conventional commits.

---

## 9. Gotchas

- **iOS Safari + Push notifications:** solo funcionan si el usuario instaló la PWA. Fallback a polling para usuarios no-instalados.
- **Geolocalización en dev:** Chrome DevTools permite mockear coordenadas (Sensors → Location). Usar esto en lugar de hardcodear.
- **Service Worker:** solo corre en build de producción. En dev, usar `pnpm build && pnpm start` para testearlo.
- **Mocks mientras no hay back:** todo lo que va a ser API real vive en `shared/services/` detrás de una interfaz. No importar mocks directamente en componentes.

---

## 10. Backend (Supabase)

El backend corre sobre **Supabase** (Postgres + Auth + Realtime + Storage + PostGIS). La implementación se ejecuta desde el índice [`docs/epic-backend/INDEX.md`](./docs/epic-backend/INDEX.md), siguiendo el plan operativo de [`docs/PARALLEL-EXECUTION-BACKEND.md`](./docs/PARALLEL-EXECUTION-BACKEND.md).

### 10.0 Flujo unificado para arrancar y cerrar tareas

**Comandos:**

- `/start <ID|texto>` — arranca cualquier tarea. Detecta el tier automáticamente leyendo el task file (si pasaste un Task ID) o el texto. Vos confirmás con Enter o pisás con `1`/`2`/`3`.
- `/done` — cierra la tarea según el tier detectado por el prefijo de la branch (`t1/`, `t2/`, `t3/`).

**Tiers:**

| Tier | Cuándo aplica | Aislamiento | Ceremonia | Tiempo objetivo |
|---|---|---|---|---|
| **1** | TS-only, ≤5 archivos, sin SQL/RLS/auth/facade nuevo, estim S/M | branch normal en directorio principal | typecheck + test + commit + merge | 2-5 min |
| **2** | L/XL o multi-feature o `--parallel` | worktree liviano | typecheck + test + merge + cleanup (gate Cursor) | 5-10 min |
| **3** | SQL, migration, RLS, auth flow, facade/repo nuevo, trigger | worktree + claim INDEX + Supabase shared | full backend protocol (audit + 1-pass review + gates) | 20-30 min |

**Reglas:**

- **No elegís tier vos.** `/start` lo detecta y te muestra. Si no te convence, lo cambiás con un número antes de arrancar.
- **No hay auto-continuación de cadenas.** Si la tarea tenía `Continues with: Bx.y`, `/done` (tier 3) imprime el comando para arrancar Bx.y en chat NUEVO.
- **El SQL guard (`~/.claude/hooks/ambulante-backend-guard.sh`) bloquea mecánicamente** edits a `*.sql`, `supabase/migrations/`, `supabase/policies/`, `supabase/functions/` cuando estás en main. Eso es el único enforcement automático — el resto lo decide la heurística de `/start`.

> **Comandos viejos deprecados:** `/b-start`, `/b-finish`, `/b-quick-start`, `/b-quick-finish` siguen funcionando como aliases de `/start` y `/done` para no romper costumbres, pero el flujo correcto hoy es `/start` + `/done`.

> **Histórico:** los archivos legacy `docs/EPIC-BACKEND.md`, `docs/PROMPT-TEMPLATE-BACKEND.md` y `docs/workflows/backend-task-protocol.md` quedan como referencia para tier 3 — NO leerlos para tier 1 o 2.

### 10.1 Skill obligatoria para tareas tier 3

Cualquier tarea que escriba SQL, policies RLS, migraciones o índices (= tier 3) **debe leer primero** las reglas aplicables de [`.claude/skills/supabase-postgres-best-practices/`](./.claude/skills/supabase-postgres-best-practices/). Cada bloque de tarea en el epic backend lista en su campo `Skill rules aplicables:` cuáles rules específicas del directorio `references/` aplican.

**No es opcional para tier 3.** El code review rechaza PRs que violen reglas CRITICAL/HIGH de la skill.

> Nota: `.claude/` está gitignored por diseño (config per-developer). Si el directorio `.claude/skills/supabase-postgres-best-practices/` no existe en tu worktree, instalalo con:
> ```
> npx skills add https://github.com/supabase/agent-skills --skill supabase-postgres-best-practices -y
> ```

### 10.2 Patrón de acceso (híbrido con portabilidad)

- **Reads** del frontend → client-direct contra Supabase con anon key, protegidas por RLS.
- **Writes críticas** (transiciones del pedido, onboarding tienda, moderación, etc.) → Server Actions / Route Handlers con service role + state machine TS (F3.2) + domain events (F3.5).
- **Realtime** → `@supabase/ssr` desde el browser via el facade `RealtimeService`.
- **Cron jobs** → `pg_cron + pg_net` dispara HTTP a `/api/cron/*` que corre state machine TS.

### 10.3 Regla dura de portabilidad

**Imports de `@supabase/*` solo permitidos en 3 directorios:**

1. `shared/repositories/supabase/*.ts` — implementaciones de las interfaces F3.4.
2. `shared/services/*.supabase.ts` — 4 facades (auth, storage, realtime, push).
3. `app/api/cron/**/route.ts` — Route Handlers de jobs del sistema.

**Features / componentes / hooks nunca importan el SDK directo.** Consumen los facades y repositories. La regla está enforced por ESLint `no-restricted-imports` y por un check de CI (B3.3 y B3.4 del epic backend).

### 10.4 Convenciones SQL invariantes (del epic y de la skill)

1. `snake_case` lowercase para tablas, columnas, índices, constraints, funciones. Prohibido mixedCase con comillas.
2. PKs `bigint generated always as identity` por default. UUIDv7 solo para IDs expuestos al cliente (con justificación).
3. Toda FK con índice explícito en la misma migración que la crea. Test CI (B1.5) audita la DB y falla si encuentra FK sin índice.
4. RLS policies usan `(select auth.uid())`, nunca `auth.uid()` directo. Lint SQL (B2.5) enforza.
5. Transacciones cortas, sin I/O externo (fetch, webpush, email) adentro. Efectos secundarios via domain events post-commit.
6. Jobs que reclaman filas de una queue (expirar pedidos, retry de push) usan `FOR UPDATE SKIP LOCKED` — skill rule `lock-skip-locked`.

### 10.5 REGISTRY y backend

Todo archivo nuevo en `shared/repositories/`, `shared/services/*.supabase.ts`, o utilidades de backend que vayan a `shared/` **debe actualizar `shared/REGISTRY.md` Y el detail file correspondiente de `shared/REGISTRY-detail/` en el mismo commit** (§5 de este doc). El campo `REGISTRY:` de cada bloque del epic backend lista explícitamente cuál detail file actualizar.

### 10.6 Ambientes

- **Dev local:** Supabase CLI + Docker. Cada worktree levanta su propia instancia con `pnpm supabase:start`.
- **Prod:** Supabase Cloud, región AWS SA-East-1.
- **Staging:** no hay en MVP. Se activa cuando crezca el equipo (ver NT-06 en NEXT-TASK.md).

### 10.7 Parking lot de backend

Toda mejora, optimización o feature descubierta fuera del scope del epic se registra en [`docs/NEXT-TASK.md`](./docs/NEXT-TASK.md) con formato estructurado `NT-NN`. **Nunca** se agrega al epic si no es MVP.

---

## 11. Design system

Dos fuentes de verdad para todo lo visual:

1. **`shared/styles/tokens.ts`** — valores runtime (colores, radii, shadows, fonts). Type-safe, consumido por `tailwind.config.ts` y código TS. Source of truth numérica.
2. **`docs/DESIGN.md`** — contrato humano: narrativa visual, foundations (incluyendo §11.1 abajo), do's/don'ts, agent prompt guide. Referencia `tokens.ts` por nombre (ej. `RADIUS.card`), **nunca duplica valores numéricos**.

**Protocolo (obligatorio antes de tocar UI):**

1. Leer `docs/DESIGN.md` para entender el POV visual y las reglas no negociables.
2. Si el valor que necesitás (color, radius, shadow, spacing) no existe en `tokens.ts` → **agregarlo al token, no hardcodearlo** en el componente.
3. Si se agrega un token nuevo o un componente reutilizable → documentar también en `docs/DESIGN.md` (sección Components) y `shared/REGISTRY-detail/ui.md`.

### 11.1 Mobile-first (NO negociable)

**Toda la app es mobile-first.** Diseño, layout, breakpoints, decisiones de jerarquía, densidad y touch targets se piensan primero en mobile (≥360px) y se escalan hacia arriba con prefijos Tailwind (`sm:`, `md:`, `lg:`).

**Reglas duras:**

1. **Defaults sin prefijo = mobile.** `md:`/`lg:` solo para *escalar* hacia desktop, nunca para "arreglar" desktop primero.
2. **Touch targets ≥ 44×44px** (Apple HIG) en mobile siempre. Botones más chicos requieren `hitSlop` equivalente (padding del wrapper).
3. **Prohibido scroll horizontal** en mobile. Si el contenido no entra, partir / truncar / wrap, nunca overflow-x.
4. **Tipografía mínima 16px en body** mobile para evitar zoom automático de iOS.
5. **`pb-safe` + `pt-safe`** en elementos fijos que tocan los bordes del viewport (bottom nav, top header sticky).
6. **Probar en 360×640 (Android chico) y 390×844 (iPhone moderno) antes de claim de "listo"**. Si no se probó en mobile, no está hecho.
7. **Desktop es un upgrade visual**, no la experiencia base. Sidebars, multi-columna y grids amplios viven detrás de `md:`+.

**Excepciones:** el **contenido interno** de las páginas de admin (`app/(admin)/...`) puede ser desktop-first por contexto de uso (tablas anchas, dashboards densos, formularios largos). El **chrome** del admin (header + bottom nav) sigue las mismas reglas mobile-first que cliente/tienda: usa `<BottomNav>` con `ADMIN_NAV_ITEMS`. La excepción aplica solo al área `<main>` de las pantallas admin.
