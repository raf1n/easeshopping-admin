# EaseShopping panel

Where admins and sellers manage EaseShopping, a shop where many sellers offer their products.

It works with the [backend](https://github.com/raf1n/ecommerce-nestjs-backend) and the [storefront](https://github.com/raf1n/ecommerce-nextjs-frontend), which have their own repositories.

**Admins** manage orders and payments, products and their approval, stock, categories, brands, coupons, the flash sale, sellers and their applications, withdrawals, customers, reviews, reports, the home page, the blog and the newsletter.

**Sellers** see their own orders and sales, manage their products, stock and shop profile, and request withdrawals.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Redux Toolkit with RTK Query, Tailwind CSS 4, Tiptap and Vitest.

## Start

You need Node.js 22 or newer, and the backend running.

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3010
```

The backend's `CORS_ORIGINS` must contain this panel's address. The backend's README tells how to create the first admin. Sellers get an account when an admin approves their application.

| Command | What it does |
| --- | --- |
| `npm run build`, `npm start` | Builds and runs the production version |
| `npm test` | Runs the tests |
| `npm run lint`, `npm run typecheck` | Checks the code |
| `npm run api:types` | Makes the API types again from the backend's `openapi.json` |

## How the code is organised

```
src/
  app/          Pages under /admin and /seller. They only show a screen of a feature.
  features/     One folder per subject, such as orders or products,
                with its API endpoints, rules and screens.
  store/        The Redux store, the base query and the base API.
  components/   ui: tables, forms, dialogs. layout: sidebar and top bar.
  hooks/, lib/  Small helpers.
  types/        Types made from the backend's OpenAPI document.
```

**Requests.** `store/baseQuery.ts` sends every request, adds the access token, and renews an expired session once, also when several requests or tabs need it at the same time. `store/baseApi.ts` has no endpoints: each feature adds its own with `injectEndpoints`, for example in `features/orders/ordersApi.ts`.

**Lists.** `components/ui/ListPage.tsx` draws every table page: search, filter, sorting, pages, and the dialogs to add, edit and delete. `hooks/useListState.ts` keeps all of that in the address, so "back" and shared links work.

**Two panels, one set of screens.** Admins and sellers share screens such as products and inventory. `usePanel()` tells a screen whose panel it is in. This only decides what is shown: the backend checks every permission itself.

## History

The first version was written by a team of seven between 2022 and 2024. This version is a complete rebuild by [Rahim Uddin Rafin](https://github.com/raf1n), one of its members. The work of the whole team is in the Git history.
