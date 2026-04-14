# Nike E-commerce Store

A complete Nike e-commerce UI built with Next.js (JavaScript, no TypeScript).

## Features

- **Home Page** - Hero banner, featured products, trending section, categories, newsletter
- **Product Listing** - Filter by category, type, price range, sale/new status. Sort by featured, newest, price
- **Product Detail** - Image gallery, size selection, color swatches, add to cart, favorites
- **Shopping Cart** - Quantity management, order summary, free shipping threshold
- **Checkout** - Shipping & payment forms, order confirmation
- **Favorites** - Save and manage favorite products

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- React Context API for state management

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/           # Next.js App Router pages
  components/    # Reusable UI components
  context/       # React Context (CartContext)
  data/          # Mock product data
```
