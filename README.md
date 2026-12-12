# Mini E-commerce

A small online shop built with Next.js (App Router), React, and Material UI. Products come from the [DummyJSON](https://dummyjson.com) API. Customers can browse by category, view product details, manage a cart, and check out with cash on delivery or a card payment through Stripe.

## Features

- **Product catalog**: browse products and filter by category
- **Product details**: a page for each product at `/products/[id]`
- **Cart**: slide-out cart drawer and a full cart page; the cart is saved in the browser, so it survives a page refresh
- **Checkout**: shipping form, order review, and a choice of payment method
  - **Cash on delivery**: the order is confirmed right away
  - **Card (Stripe)**: redirects to Stripe Checkout; the success page checks with Stripe on the server that the payment really went through
- **Pricing on the server**: the checkout API receives only product ids and quantities and looks up the real prices itself, so prices can't be changed in the browser
- **Free shipping** on orders of $50 or more (otherwise a $5 flat fee)
- About, Contact, and a custom 404 page

## Tech stack

| Area | Library |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| UI | Material UI 9, Emotion, Tailwind CSS 4 |
| Data fetching | TanStack Query, Axios |
| State | Zustand (with `persist` for cart and checkout) |
| Payments | Stripe Checkout |

## Getting started

### Prerequisites

- Node.js 20 or later
- A [Stripe](https://dashboard.stripe.com/register) account (test mode is fine) if you want to try card payments

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root:

```env
NEXT_PUBLIC_BASE_URL=https://dummyjson.com
STRIPE_SECRET_KEY=sk_test_...
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_BASE_URL` | Base URL of the products API |
| `STRIPE_SECRET_KEY` | Your Stripe **secret** key (from Stripe Dashboard → Developers → API keys). Use a `sk_test_` key while developing. |

`.env` files are git-ignored, so your keys stay out of the repository. The app still builds and runs without a Stripe key; only card payment will fail.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Testing card payments

In Stripe test mode, pay with the card number `4242 4242 4242 4242`, any future expiry date, and any CVC.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
app/
  page.tsx              Home page (categories and products)
  products/[id]/        Product detail page
  cart/                 Cart page
  checkout/             Shipping and payment form
  place-order/          Order review and confirmation
  order-success/        Stripe success page (verifies payment on the server)
  api/checkout/         POST endpoint that creates a Stripe Checkout Session
  about/, contact/      Static info pages
components/             Navbar, cart drawer, product cards, checkout layout, ...
hooks/                  TanStack Query hooks (categories, products, single product)
store/                  Zustand stores: cart, selected category, checkout
lib/
  pricing.ts            Shipping rules, cart totals, price formatting
  stripe.ts             Server-only Stripe client
  site.ts               Shop name and contact details
theme/                  MUI theme and colors
types/                  Shared TypeScript types
dummyData/              Static sample data
```

## Customizing

- **Shop name and contact details**: edit [lib/site.ts](lib/site.ts)
- **Shipping fee and free-shipping threshold**: edit [lib/pricing.ts](lib/pricing.ts)
- **Colors and typography**: edit [theme/theme.ts](theme/theme.ts)

## Deployment

The app can be deployed to any host that supports Next.js, for example [Vercel](https://vercel.com/new). Add `NEXT_PUBLIC_BASE_URL` and `STRIPE_SECRET_KEY` as environment variables in your hosting dashboard.
