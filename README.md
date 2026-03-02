# FiggyFun Core Skeleton

Minimal UI, full-stack technical foundation for a premium e-commerce flow using Next.js App Router.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS (minimal)
- Prisma ORM
- PostgreSQL
- NextAuth (Credentials + optional Google provider)
- Zod validation
- Local upload storage in `public/uploads`

## Features Included

- Product catalog (`/products`, `/products/[slug]`)
- Create-your-figure flow (`/create`)
- Cart + checkout (`/cart`, `/checkout`)
- Orders and order status lifecycle
- Account order pages (`/account/orders`, `/account/orders/[id]`)
- Admin dashboard and management
  - `/admin`
  - `/admin/products`
  - `/admin/orders`
  - `/admin/orders/[id]`
  - `/admin/preview-queue`
- API route handlers for auth, products, cart, checkout, orders, uploads, preview queue

## Prisma Models

Implemented in `prisma/schema.prisma`:

- `User`
- `Product`
- `ProductImage`
- `ProductOption`
- `Cart`
- `CartItem`
- `Order`
- `OrderItem`
- `Upload`
- `Preview`
- `Address`

Enums include:

- `Role`
- `ProductOptionType`
- `OrderStatus`
- `UploadKind`
- `PreviewStatus`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Start PostgreSQL locally and ensure `DATABASE_URL` is correct in `.env`.

4. Generate Prisma client:

```bash
npm run prisma:generate
```

5. Run migration:

```bash
npm run prisma:migrate -- --name init
```

6. Seed sample data (admin + products/options):

```bash
npm run prisma:seed
```

7. Run dev server:

```bash
npm run dev
```

## Seeded Admin Account

- Email: `admin@figgyfun.local`
- Password: `Admin123!`

## Important API Endpoints

- `POST /api/auth/register`
- `GET,POST /api/products`
- `GET,PATCH,DELETE /api/products/[slug]`
- `GET /api/cart`
- `POST /api/cart/items`
- `PATCH,DELETE /api/cart/items/[id]`
- `POST /api/checkout`
- `GET /api/orders`
- `GET,PATCH /api/orders/[id]`
- `POST /api/uploads`
- `GET /api/admin/preview-queue`
- `POST,PATCH /api/admin/preview/[orderId]`

## Notes

- Upload validation supports `image/jpeg`, `image/png`, `image/webp`.
- Upload size limit is controlled by `UPLOAD_MAX_BYTES`.
- `/account/*` and `/admin/*` use server-side auth/role checks.
- Payment is a placeholder in checkout response.
