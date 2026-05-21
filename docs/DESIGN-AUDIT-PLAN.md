# Plan de ejecución — Auditoría del design system

> Plan operativo para auditar el compliance del design system de Ambulante
> ([`CLAUDE.md §11`](../CLAUDE.md#11-design-system) + mobile-first §11.1) en
> chats paralelos, con scope disjunto entre chats.
>
> **Checklist técnica:** [`docs/DESIGN-AUDIT.md`](./DESIGN-AUDIT.md) — las reglas
> A-G que cada chat aplica.
>
> **Este doc:** cómo lo ejecutamos. Quién hace qué, en qué orden, con qué prompts.

---

## Estructura en 3 fases

| Fase | Quién | Cuándo | Duración |
|---|---|---|---|
| **0 — Setup** | Vos (chat actual) | YA HECHO (commit `f41a16f1`) | ~10 min |
| **1 — Auditoría paralela** | 4 chats en paralelo | Cuando arranques los chats | ~1h c/u (en paralelo total ~1.5h) |
| **2 — Merge + shared work** | Vos (chat actual o nuevo) | Cuando terminen los 4 chats | ~30 min |

### Fase 0 (ya completada)

- ✅ `CLAUDE.md §11` + `§11.1` con regla mobile-first
- ✅ `docs/DESIGN-AUDIT.md` con la checklist completa (A-G)
- ✅ Memoria persistente: `feedback_mobile_first_strict.md`, `feedback_design_system_two_files.md`

### Fase 1 (paralelizable)

4 chats independientes, cada uno en su worktree tier 2, branches disjuntas.
Cada uno lee `docs/DESIGN-AUDIT.md`, audita su scope, aplica fixes, escribe
`docs/audits/CHAT-N-report.md`, y mergea con `/done`.

### Fase 2 (secuencial, después de Fase 1)

- Merge de las 4 branches a main (debería ser fast-forward sin conflicts)
- Auditoría de `shared/components/**` (la dejé para después porque depende
  del input de los 4 reports sobre qué patrones son compartibles)
- Procesamiento de "DEFERRED" agrupados: tokens nuevos, componentes shared,
  refactors cross-feature
- Lo grande → `NT-XX` en `docs/NEXT-TASK.md`

---

## Partición de scope (sin overlap)

| Chat | Owns | Tier | Estim |
|---|---|---|---|
| **CHAT 1** | `features/landing/**` + `features/auth/**` | 2 | ~45 min |
| **CHAT 2** | `features/map/**` (excl. lo refactoreado) + `features/orders/components/{OrderCard,OrderHistoryScreen,CancelOrderButton,OrderActions}/**` + `features/client-shell/**` | 2 | ~1 h |
| **CHAT 3** | `features/store-shell/{hooks,stores}/**` + `features/store-dashboard/**` + `features/store-profile/**` + `features/store-onboarding/**` + `features/store-analytics/**` + `features/catalog/**` + `features/orders/components/{IncomingOrdersInbox,StoreOrderDetail}/**` | 2 | ~1.5 h |
| **CHAT 4** | `features/admin-*/**` + `features/store-validation/**` + `features/content-moderation/**` + `features/user-management/**` (excepción §11.1: desktop-first OK) | 2 | ~1 h |

---

## Off-limits para TODOS los chats paralelos

Los maneja Fase 2 (chat principal) para evitar conflicts:

- `shared/**` (todo: tokens.ts, components, utils, hooks, stores)
- `app/**` (layouts y route handlers compartidos entre features)
- `messages/es-AR.json` (i18n shared)
- `tailwind.config.ts` (config shared)
- `CLAUDE.md` (governance shared)
- `features/orders/{hooks,actions,services,schemas,state-machine.ts,store-transitions*}**` (compartidos entre CHAT 2 y CHAT 3)
- Archivos ya refactorizados en el chat principal:
  - `features/map/components/StoreCard.tsx` + `StoreCard.test.tsx`
  - `features/map/components/StoreDetailSheet/**`
  - `features/cart/**` (todo: CartDrawer, CartDrawerModal, CartSummaryBar)
  - `features/orders/components/OrderTracking/**`
  - `features/store-shell/components/{AvailabilityToggle,StoreNav,StoreShell}/**`

**Regla:** si un chat encuentra una violation en un archivo off-limits, lo
anota como `DEFERRED` en su reporte y NO lo toca.

---

## Cómo arrancar cada chat paralelo

Abrí 4 terminales nuevas, en cada una:

```bash
cd /Users/martinoficialdegui/Desktop/ambulante
claude
```

Después pegás el prompt correspondiente abajo.

---

## 🟦 CHAT 1 — Landing + Auth

```
Misión: auditar compliance del design system de Ambulante (mobile-first +
uso de tokens, ver CLAUDE.md §11 y docs/DESIGN-AUDIT.md) en features/landing
y features/auth. Aplicar fixes posibles dentro del scope. Reportar el resto.

Working dir: /Users/martinoficialdegui/Desktop/ambulante

Paso 1 — leé CLAUDE.md §11 + §11.1 entero, después docs/DESIGN-AUDIT.md
completo. Esto es la fuente de verdad de lo que hay que chequear.

Paso 2 — arrancá worktree con: /start audit cliente público landing y auth
Forzá tier 2 si la heurística no lo detecta (worktree liviano).

Paso 3 — auditá los archivos de tu SCOPE contra TODAS las categorías de
docs/DESIGN-AUDIT.md (A-G). Documentá cada violation con archivo:línea +
regla + severidad.

Paso 4 — aplicá fixes en tu scope. Si encontrás violations que requieren:
  - tokens nuevos en shared/styles/tokens.ts
  - componentes nuevos en shared/components/
  - cambios en messages/es-AR.json, tailwind.config.ts, app/**
  → NO los hagas. Anotalos como DEFERRED en docs/audits/CHAT-1-report.md
  con la recommendation.

Paso 5 — pnpm typecheck && pnpm lint && pnpm test (todo verde).

Paso 6 — /done para mergear a main.

SCOPE (solo modificar estos paths):
- features/landing/**
- features/auth/**
- docs/audits/CHAT-1-report.md (nuevo, crear vos)

OFF-LIMITS (anotar como DEFERRED si encontrás violations, NO tocar):
- shared/** (todo: tokens, components, utils, hooks)
- app/** (layouts y route handlers compartidos)
- messages/es-AR.json
- tailwind.config.ts
- CLAUDE.md
- features/* fuera de tu scope (otros chats paralelos)

Output esperado:
1. Commits granulares dentro del scope con conventional commits
2. docs/audits/CHAT-1-report.md con el formato definido en
   docs/DESIGN-AUDIT.md (Resumen + Detalle de violations + Recommendations
   para Fase 2)
3. Tests/lint/typecheck verdes
```

---

## 🟩 CHAT 2 — Cliente app (map + orders cliente + client-shell)

```
Misión: auditar compliance del design system de Ambulante (mobile-first +
uso de tokens, ver CLAUDE.md §11 y docs/DESIGN-AUDIT.md) en features/map
(salvo lo ya refactoreado), features/orders cliente-side, y
features/client-shell. Aplicar fixes posibles dentro del scope.

Working dir: /Users/martinoficialdegui/Desktop/ambulante

Paso 1 — leé CLAUDE.md §11 + §11.1 entero, después docs/DESIGN-AUDIT.md.

Paso 2 — /start audit cliente app map y orders
Forzá tier 2 si no lo detecta.

Paso 3 — auditá tu SCOPE contra A-G de docs/DESIGN-AUDIT.md.

Paso 4 — fixes dentro del scope. Off-limits → DEFERRED en
docs/audits/CHAT-2-report.md.

Paso 5 — typecheck + lint + test.

Paso 6 — /done.

SCOPE (solo modificar estos paths):
- features/map/components/** EXCEPTO:
    × StoreCard.tsx, StoreCard.test.tsx (ya refactoreado)
    × StoreDetailSheet/** (ya refactoreado)
- features/map/hooks/**
- features/map/services/**
- features/map/types/**
- features/map/utils/**
- features/orders/components/OrderCard/**
- features/orders/components/OrderHistoryScreen/**
- features/orders/components/CancelOrderButton/**
- features/orders/components/OrderActions/**
- features/client-shell/**
- docs/audits/CHAT-2-report.md (nuevo)

OFF-LIMITS (anotar como DEFERRED, NO tocar):
- shared/** (todo)
- app/**
- messages/es-AR.json
- tailwind.config.ts
- CLAUDE.md
- features/map/components/{StoreCard.tsx,StoreCard.test.tsx,StoreDetailSheet/**}
- features/orders/components/{OrderTracking/**, IncomingOrdersInbox/**, StoreOrderDetail/**}
- features/orders/{hooks,actions,services,schemas,state-machine.ts,store-transitions*}**
- features/cart/** (ya refactoreado)
- Cualquier otro features/* fuera del scope

Output: igual a CHAT 1, ajustado a tu scope.
```

---

## 🟧 CHAT 3 — Tienda (dashboard + catálogo + perfil + analytics + onboarding + orders tienda)

```
Misión: auditar compliance del design system de Ambulante (mobile-first +
uso de tokens, ver CLAUDE.md §11 y docs/DESIGN-AUDIT.md) en todas las
features del rol Tienda excepto los componentes del shell ya refactoreados.

Working dir: /Users/martinoficialdegui/Desktop/ambulante

Paso 1 — leé CLAUDE.md §11 + §11.1 entero, después docs/DESIGN-AUDIT.md.

Paso 2 — /start audit tienda dashboard catalog onboarding profile analytics
Forzá tier 2 si no lo detecta.

Paso 3 — auditá tu SCOPE contra A-G.

Paso 4 — fixes dentro del scope. Off-limits → DEFERRED en
docs/audits/CHAT-3-report.md.

ATENCIÓN ESPECIAL: features/store-dashboard/components/StoreDashboard/StoreDashboard.tsx
renderiza un AvailabilityToggle duplicado dentro de un card "Estado". El
shell ya muestra ese toggle como header sticky → este duplicado puede ser
redundante. Anotalo en el reporte como recommendation (no decidas vos si
removerlo, dejalo para Fase 2).

Paso 5 — typecheck + lint + test.

Paso 6 — /done.

SCOPE (solo modificar estos paths):
- features/store-shell/hooks/**
- features/store-shell/stores/**
- features/store-dashboard/**
- features/store-profile/**
- features/store-onboarding/**
- features/store-analytics/**
- features/catalog/**
- features/orders/components/IncomingOrdersInbox/**
- features/orders/components/StoreOrderDetail/**
- docs/audits/CHAT-3-report.md (nuevo)

OFF-LIMITS (anotar como DEFERRED, NO tocar):
- shared/** (todo)
- app/**
- messages/es-AR.json
- tailwind.config.ts
- CLAUDE.md
- features/store-shell/components/{AvailabilityToggle/**, StoreNav/**, StoreShell/**} (ya refactoreado)
- features/orders/components/{OrderTracking/**, OrderCard/**, OrderHistoryScreen/**, CancelOrderButton/**, OrderActions/**}
- features/orders/{hooks,actions,services,schemas,state-machine.ts,store-transitions*}**
- features/cart/** (ya refactoreado)
- features/map/** (CHAT 2)
- features/landing/**, features/auth/** (CHAT 1)
- Todo features/admin-* + store-validation + content-moderation + user-management (CHAT 4)

Output: igual a CHAT 1, ajustado a tu scope.
```

---

## 🟪 CHAT 4 — Admin (excepción §11.1: desktop-first OK)

```
Misión: auditar compliance del design system de Ambulante en las features
de admin (CLAUDE.md §11 + docs/DESIGN-AUDIT.md). ATENCIÓN: admin es la
EXCEPCIÓN documentada de la regla mobile-first — desktop-first es OK.
Pero tokens (categoría A) y typography (D) siguen aplicando full. Touch
targets (C) son MEDIUM (mouse precision OK) salvo que el flow se use en
tablet, en cuyo caso son HIGH.

Working dir: /Users/martinoficialdegui/Desktop/ambulante

Paso 1 — leé CLAUDE.md §11 + §11.1 entero (especial atención al párrafo
"Excepciones"), después docs/DESIGN-AUDIT.md completo (especial atención
a las notas de excepción admin en categorías B y C).

Paso 2 — /start audit admin compliance tokens y typography
Forzá tier 2 si no lo detecta.

Paso 3 — auditá tu SCOPE. Excepción explícita:
  - Categoría B (mobile-first): downgrade BLOCKER→INFO para admin
  - Categoría C (touch 44px): downgrade HIGH→MEDIUM salvo flows tablet-usables
  - Categoría A (tokens hardcoded): SIGUE BLOCKER, sin excepción
  - Categoría D (typography): SIGUE como está
  - Categoría F/G (organización/TS): SIGUE como está

Paso 4 — fixes dentro del scope. Off-limits → DEFERRED.

Paso 5 — typecheck + lint + test.

Paso 6 — /done.

SCOPE (solo modificar estos paths):
- features/admin-shell/**
- features/admin-kpi-dashboard/**
- features/admin-audit-log/**
- features/admin-observability/**
- features/store-validation/**
- features/content-moderation/**
- features/user-management/**
- docs/audits/CHAT-4-report.md (nuevo)

OFF-LIMITS (anotar como DEFERRED, NO tocar):
- shared/** (todo)
- app/** (incluyendo app/(admin)/**, son route handlers / layouts)
- messages/es-AR.json
- tailwind.config.ts
- CLAUDE.md
- Todo features/* que no sea admin/store-validation/content-moderation/user-management

Output: igual a CHAT 1, ajustado a tu scope. En recommendations, sé
explícito sobre qué cosas son "intencionalmente desktop-first" vs "deuda".
```

---

## Fase 2 — cuando terminen los 4 chats

Volvés al chat principal (o uno nuevo) y decís *"terminaron los 4 audits, fase 2"*.
Acciones:

1. **Mergear las 4 branches a main**
   - `git checkout main && git merge --ff-only t2/audit-<slug>` por cada una
   - Sin conflicts esperados (scopes disjuntos garantizan trivial merge)
   - Eliminar worktrees y branches después del merge

2. **Auditar `shared/components/**`**
   - Categorías A, D, F, G (no aplican B/C cliente vs admin porque shared es agnóstico)
   - Aplicar fixes a los primitivos UI

3. **Procesar DEFERRED reports**
   - Agrupar tokens propuestos en una sola PR a `tokens.ts`
   - Crear componentes shared identificados (ej: `<NavItem>` para unificar nav cliente/tienda/admin)
   - i18n: agregar claves a `messages/es-AR.json`

4. **Crear `NT-XX` en `docs/NEXT-TASK.md`**
   - Refactors grandes que no entran en esta auditoría
   - Ej: unificar BottomNav cliente + tienda (ya identificado, ver memoria)

---

## Recordatorios operativos

- **Worktree remove mata Cursor:** antes de remover un worktree, cerralo en Cursor (File → Close Folder) — ver `feedback_worktree_cursor_crash.md`.
- **Code review post-fixes:** después de mergear, correr code-reviewer una segunda vez sobre los archivos cambiados — solo mergear con 0 CRITICAL y 0 HIGH.
- **No empezar Fase 2 antes de que terminen los 4 chats:** los merges deben ser FF-only secuenciales, no concurrentes.
