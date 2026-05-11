# HandCraft Boutique eCommerce

A modern full-stack handcrafted products commerce application with a premium mobile-first storefront, admin analytics, marketing dashboard, Razorpay payment API stubs, Google Sheets syncing, invoice generation, and PWA support.

## Stack

- Frontend: Vite React, Tailwind CSS, Framer Motion, Recharts, Lucide icons
- Backend: Node.js, Express, JWT, Razorpay SDK, Google Sheets API, jsPDF
- Data layer: in-memory demo store ready to replace with MongoDB/Firebase collections
- Deployment: Vercel for the frontend and Render/Railway for the backend

## Run locally

```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`; the API runs on `http://localhost:8080`.

## Environment

Copy `.env.example` to `.env` and add Razorpay, Google Sheets, JWT, admin, and WhatsApp credentials. Without credentials, Google Sheets and Razorpay endpoints run in safe dry-run mode for previews.

## Preview coverage

The single-page demo includes homepage, shop/search/filter, product details, cart/checkout, order success, login/profile, contact/enquiry, admin dashboard, marketing dashboard, responsive navigation, floating WhatsApp/Instagram links, testimonial social proof, PWA manifest, and service worker caching.

## UI walkthrough

Use the **How it works** navigation item in the app to demonstrate the full UI flow to stakeholders:

1. **Customer discovery** — homepage offer, categories, featured products, gift/fashion collections, testimonials, and floating WhatsApp/Instagram buttons.
2. **Shopping journey** — shop search/filter, wishlist, product detail images, reviews, ratings, stock, add-to-cart, buy-now, and share buttons.
3. **Checkout journey** — cart quantity controls, coupon discount, shipping, total, Razorpay payment CTA, and payment success screen.
4. **Operations journey** — successful orders can sync customer/order/payment/delivery fields to Google Sheets and generate invoice PDFs.
5. **Admin journey** — secure admin dashboard previews products, customers, orders, inventory, coupons, sales analytics, revenue charts, order charts, and exports.
6. **Marketing journey** — marketing dashboard previews WhatsApp, email, Instagram, Facebook, enquiry, lead, spend, conversion, and engagement tracking.
