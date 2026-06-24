# Full-Stack Interview — Product Catalog with Wishlist

A monorepo containing a **React + MUI** frontend and a **NestJS** backend, managed with pnpm workspaces.

---

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **pnpm** >= 9 (`corepack enable` to activate)

### Install & run

```bash
pnpm install
pnpm dev          # starts frontend and backend in parallel
```

| App      | URL                       |
|----------|---------------------------|
| Frontend | http://localhost:5173     |
| Backend  | http://localhost:3000/api |

```bash
pnpm test         # run all tests (39 passing)
pnpm lint         # lint all packages
pnpm format       # format with Prettier
pnpm build        # build all packages
```

---

## What I built

### API endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/store-name` | Store name (pre-existing) |
| `GET` | `/api/products` | All products; `?type=` and `?search=` filters |
| `GET` | `/api/products/types` | Sorted unique product types for the filter UI |
| `GET` | `/api/wishlist` | All wishlisted items with full product detail |
| `POST` | `/api/wishlist` | Add product; `409` if duplicate, `404` if unknown id |
| `DELETE` | `/api/wishlist/:productId` | Remove item; `404` if not present, `204` on success |

### Frontend pages

- **`/`** — Product catalog: responsive card grid, type-chip filter, live search
- **`/wishlist`** — Dedicated wishlist view: item list with avatar, price, remove button

### Extension tasks completed

| Task | Implementation |
|------|---------------|
| Wishlist page | Separate `/wishlist` route via react-router-dom |
| Remove from wishlist | `DELETE` endpoint + optimistic in-memory update |
| Search | `?search=` query param, live-filtered on each keystroke |
| Duplicate prevention | `409 Conflict` from API, surfaced as a Snackbar in the UI |

---

## Architecture decisions

**Backend** uses the NestJS module pattern — `ProductsModule` and `WishlistModule` are independently testable and imported into `AppModule`. The wishlist uses a `Map<productId, WishlistItem>` for O(1) operations. A global `ValidationPipe` (with `whitelist` and `transform`) enforces the `AddToWishlistDto` shape at the HTTP boundary so the service layer only sees valid data.

**Frontend** is split into three layers:
- `api/` — typed fetch wrappers; `ApiError` carries the HTTP status so callers can discriminate 409 from 500
- `hooks/` — `useProducts` fetches types once on mount and re-fetches products on filter/search changes; `useWishlist` applies updates optimistically and surfaces meaningful error messages
- `components/` + `pages/` — pure presentational components that receive only what they render; wishlist state lives in `App` so both the catalog and the wishlist page share a single source of truth without a global store

---

## Project structure (after changes)

```
apps/
├── backend/src/
│   ├── products/
│   │   ├── product.type.ts
│   │   ├── products.service.ts       # filter/search in-memory
│   │   ├── products.service.spec.ts
│   │   ├── products.controller.ts
│   │   ├── products.controller.spec.ts
│   │   └── products.module.ts
│   ├── wishlist/
│   │   ├── wishlist-item.type.ts
│   │   ├── add-to-wishlist.dto.ts    # class-validator decorators
│   │   ├── wishlist.service.ts       # Map-backed in-memory store
│   │   ├── wishlist.service.spec.ts
│   │   ├── wishlist.controller.ts
│   │   ├── wishlist.controller.spec.ts
│   │   └── wishlist.module.ts
│   ├── app.module.ts                 # imports ProductsModule + WishlistModule
│   └── main.ts                       # global ValidationPipe
└── frontend/src/
    ├── types/           product.ts, wishlist.ts
    ├── api/             client.ts (ApiError), products.ts, wishlist.ts
    ├── hooks/           useProducts.ts, useWishlist.ts
    ├── components/      AppNav, ProductCard (+test), ProductFilters, ProductGrid
    ├── pages/           CatalogPage, WishlistPage
    ├── App.tsx          BrowserRouter + route config
    └── App.test.tsx     updated integration tests
```

## Test summary

```
Backend  — 31 tests, 6 files  (service + controller specs per module)
Frontend —  8 tests, 2 files  (App integration, ProductCard unit)
Total    — 39 tests, all passing
```
