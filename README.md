# Mechanic

A sleek demo website for a car service shop. Book mechanic services, buy spare parts and follow a fake delivery in real time. No backend — all data is sample data and lives in the browser.

## Features

- **Pages with routing** — Home, Services, Book, Parts, Cart & checkout, Track, Order tracking, My bookings, 404.
- **Service booking** — pick a service, date, time slot and a workshop or home visit. Each booking gets an ID and is saved in `localStorage`.
- **Parts store** — search, category filters, cart with quantity controls, free delivery over $150.
- **Demo delivery** — place an order, then watch it move through 5 steps (confirmed, packed, shipped, out for delivery, delivered). One step every 9 seconds.
- **Animations** — React Bits style components built with Framer Motion and CSS: Aurora, SplitText, BlurText, GradientText, ShinyText, SpotlightCard, TiltedCard, Magnet, CountUp, Marquee and Reveal. Page transitions on every route.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3005.

```bash
npm run build     # type-check and production build
npm run preview   # serve the production build on port 3005
```

## Stack

React 18, TypeScript, Vite, React Router, Framer Motion, lucide-react.

## Structure

```
src/
  components/
    bits/        React Bits style animated components
    Navbar.tsx
    Footer.tsx
    Icon.tsx
  context/StoreContext.tsx   cart, bookings and orders (localStorage)
  data/          services and parts catalog
  pages/         one file per route
  lib/storage.ts ids, money and date helpers
  styles/        pages.css, brands.css, shop.css, detail.css
```
