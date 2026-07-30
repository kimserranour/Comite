# Módulo de Comité — Next.js (standalone)

Port del módulo **Comité** del sistema Brel a un proyecto Next.js independiente,
**solo frontend**, con datos ficticios. No requiere backend, variables de
entorno ni autenticación: se clona, se instala y corre.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:3000
```

Otros comandos:

```bash
npm run build    # build de producción
npm run start    # sirve el build
```

La raíz `/` redirige a `/committee/cases`.

## Stack

| Capa            | Tecnología                        |
| --------------- | --------------------------------- |
| Framework       | Next.js 15 (App Router) + React 19 |
| Lenguaje        | TypeScript 5                      |
| Estilos         | Tailwind CSS 4 + shadcn/ui        |
| Estado servidor | TanStack React Query 5            |
| Estado cliente  | Zustand                           |
| Tablas          | TanStack Table 8                  |
| Formularios     | React Hook Form + Zod             |
| Íconos          | Lucide React                      |

## Pantallas

| Ruta                              | Descripción                                        |
| --------------------------------- | -------------------------------------------------- |
| `/committee/cases`                | Casos en comité: KPIs por estado, filtros, tabla    |
| `/committee/cases/[caseId]`       | Detalle del caso con 7 tabs                        |
| `/committee/sessions`             | Sesiones de comité                                 |
| `/committee/sessions/[sessionId]` | Detalle de sesión (casos del paquete, participantes) |
| `/committee/sessions/create`      | Wizard de creación de sesión                       |
| `/committee/sessions/[id]/edit`   | Edición de sesión                                  |
| `/committee/participants`         | Catálogo de participantes                          |
| `/committee/cases-log`            | Histórico de casos (solo lectura)                  |

Los 7 tabs del detalle de caso: **Resumen**, **Sesión**, **Dictamen**,
**Documentos**, **Firmas**, **Conversación** y **Bitácoras**.

## Datos falsos

Los datos viven en `src/modules/committee/_mock/`:

| Archivo            | Contenido                                                     |
| ------------------ | ------------------------------------------------------------- |
| `cases.ts`         | 15 casos que cubren los 6 estados y las 5 resoluciones         |
| `sessions.ts`      | 6 sesiones (programada, en curso, finalizada) + detalle        |
| `participants.ts`  | 18 participantes internos/externos, activos e inactivos        |
| `case-details.ts`  | Detalle de caso, firmantes, bitácora, documentos, conversación |
| `store.ts`         | Base de datos mutable en memoria                               |
| `delay.ts`         | Latencia simulada, paginación y búsqueda                       |

Los hooks de React Query conservan la misma firma que en el proyecto original;
solo se cambió el `queryFn` para leer de los mocks con un delay artificial, de
modo que los estados de carga y los skeletons se comportan igual que contra el
backend real.

**Las mutaciones sí persisten**: crear una sesión, agregar casos a una sesión,
registrar un dictamen, activar/desactivar un participante o subir un documento
modifican el store en memoria y se reflejan en toda la app. Un refresh completo
del navegador regresa todo a los datos semilla.

## Estructura

```
src/
├── app/                        # App Router: layout, providers y páginas
│   └── committee/              # Una carpeta por ruta del módulo
├── components/
│   ├── ui/                     # Primitivos shadcn/ui + data-table
│   ├── dashboard/              # KpiCard, PageHeader, FinanceCard, sidebar
│   └── general/                # AlertBanner, diálogos de archivo
├── helpers/                    # cn, formatters, sleep, utilidades de archivo
├── hooks/                      # useDebounce + shims de router
├── modules/
│   ├── committee/              # El módulo portado
│   │   ├── _api/               # Tipos y formatters del dominio
│   │   ├── _mock/              # Datos falsos y store en memoria
│   │   ├── cases/ sessions/ participants/ cases-log/
│   └── risk-analysis/          # Tablas de tarjetas y cotizaciones (dependencia)
└── services/users/             # Búsqueda de usuarios de plataforma (mock)
```

## Diferencias contra el módulo original

Cambios necesarios para que corra aislado y sobre Next:

- **Router**: el módulo usa `useSearchParams` y `useNavigate` de
  `react-router-dom` para filtros, tabs y modales. `src/hooks/use-search-params.ts`
  y `use-navigate.ts` reimplementan esa API sobre el App Router, así que los
  componentes portados no cambiaron.
- **Rutas**: `/dashboard/committee/...` pasó a `/committee/...`.
- **Permisos**: `useModulePermissions` es un stub que siempre concede acceso —
  no hay autenticación en la demo, así que se ven todas las acciones.
- **PDFs**: los cuatro templates de dictamen en `@react-pdf/renderer` se
  omitieron. El tab de Dictamen conserva toda la información de la resolución en
  HTML y muestra un placeholder donde iban los botones de ver/descargar.
- **Cotizaciones**: el detalle completo de una cotización pertenece al módulo
  Cotizador; aquí es un diálogo placeholder.
- **Uploads**: el flujo de 3 pasos contra Azure Blob Storage se simula. El
  archivo no sale del navegador, pero el documento sí aparece en la lista.
- **TypeScript 5**: el proyecto original usa 4.7, incompatible con Next 15.
- **Tests**: no se portaron los archivos `*.test.*` del módulo original.
