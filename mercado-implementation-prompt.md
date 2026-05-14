# Mercado E-commerce App — Agent Implementation Prompt

## 🎯 Mission
You are an expert React frontend engineer. Your task is to implement the **Mercado** e-commerce web application — a fully functional, scalable, and visually stunning React (JSX) app that integrates with the provided REST API.

The API documentation lives in the root folder (`API_DOCUMENTATION.md`). Read it thoroughly before writing a single line of code.

---

## 🗂️ Project Structure

Scaffold the following structure inside `src/`. Do **not** deviate from it:

```
src/
├── api/
│   ├── client.js            # Axios instance, interceptors, token refresh logic
│   ├── auth.js              # Auth endpoints
│   ├── products.js          # Products & categories endpoints
│   ├── cart.js              # Cart endpoints
│   ├── orders.js            # Orders & payment endpoints
│   ├── reviews.js           # Reviews endpoints
│   └── seller.js            # Seller Central endpoints
│
├── store/
│   ├── index.js             # Redux store (or Zustand root)
│   ├── authSlice.js         # Auth state: user, accessToken, loading
│   ├── cartSlice.js         # Cart state: items, subtotal, coupon
│   └── uiSlice.js           # Global UI: modals, toasts, loaders
│
├── hooks/
│   ├── useAuth.js           # Auth helpers: login, logout, refresh
│   ├── useCart.js           # Cart operations with optimistic updates
│   ├── useToast.js          # Trigger toast notifications
│   └── usePagination.js     # Pagination cursor/page logic
│
├── components/
│   ├── ui/                  # Pure presentational atoms
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   ├── Spinner.jsx
│   │   ├── Modal.jsx
│   │   ├── Toast.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── layout/
│   │   ├── Navbar.jsx       # Logo, search, cart icon, auth links
│   │   ├── Footer.jsx
│   │   ├── Sidebar.jsx      # Category filter sidebar
│   │   └── PageWrapper.jsx  # Consistent page padding + SEO title
│   │
│   ├── product/
│   │   ├── ProductCard.jsx  # Grid card with quick-add
│   │   ├── ProductGrid.jsx  # Responsive grid + skeleton
│   │   └── ProductFilters.jsx
│   │
│   ├── cart/
│   │   ├── CartDrawer.jsx   # Slide-in cart panel
│   │   └── CartItem.jsx
│   │
│   └── order/
│       ├── OrderCard.jsx
│       └── OrderTimeline.jsx
│
├── pages/
│   ├── Home.jsx             # Featured products, banners, categories
│   ├── Products.jsx         # Browsing with search/filter/sort/pagination
│   ├── ProductDetail.jsx    # Product info, reviews, add-to-cart
│   ├── Cart.jsx             # Full cart page
│   ├── Checkout.jsx         # Address + payment method selection
│   ├── OrderHistory.jsx     # My orders list
│   ├── OrderDetail.jsx      # Order status + timeline
│   ├── Profile.jsx          # User profile, avatar, wallet top-up
│   ├── Auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── ForgotPassword.jsx
│   │   └── ResetPassword.jsx
│   └── Seller/
│       ├── SellerDashboard.jsx
│       └── SellerProducts.jsx
│
├── router/
│   └── AppRouter.jsx        # React Router v6: all routes, route guards
│
├── utils/
│   ├── sessionId.js         # Generate & persist guest x-session-id in localStorage
│   ├── formatCurrency.js    # Locale-aware price formatting
│   ├── errorHandler.js      # Parse API error shape → user-friendly message
│   └── tokenManager.js      # Store/retrieve accessToken in memory (not localStorage)
│
├── constants/
│   └── index.js             # BASE_URL, payment methods, sort options, etc.
│
└── styles/
    ├── globals.css          # CSS variables, resets, base typography
    └── theme.js             # Design tokens (for CSS-in-JS or Tailwind config)
```

---

## ⚙️ Technical Requirements

### Stack
- **React 18+** with JSX (functional components + hooks only, no class components)
- **React Router v6** for routing
- **Axios** for HTTP with interceptor-based token refresh
- **Zustand** (preferred) or Redux Toolkit for global state
- **React Query (TanStack Query)** for server state, caching, and loading/error states
- **Tailwind CSS** for styling (utility-first, no inline styles except for dynamic values)
- **Framer Motion** for animations

### Package Installation
Run this before anything else:
```bash
npm install axios react-router-dom zustand @tanstack/react-query framer-motion react-hot-toast react-hook-form
```

---

## 🔐 Auth & Security — Critical Rules

1. **Access Token**: Store in memory only (Zustand store). Never `localStorage`. Never `sessionStorage`.
2. **Refresh Token**: Handled automatically via HttpOnly cookie — no JS access needed.
3. **Token Refresh Interceptor**: In `api/client.js`, implement Axios response interceptor that:
   - Catches 401 responses
   - Calls `POST /auth/refresh` once
   - Retries the original request with the new access token
   - On second failure → logs the user out and redirects to `/login`
4. **Guest Session**: Generate a UUID v4 on first visit, persist in `localStorage` as `mercado_session_id`. Attach as `x-session-id` header on every request via Axios default headers.
5. **Protected Routes**: Wrap with a `<PrivateRoute>` component that reads auth state from Zustand. Redirect to `/login` if unauthenticated.

```js
// utils/sessionId.js — example implementation
import { v4 as uuidv4 } from 'uuid';
export const getSessionId = () => {
  let id = localStorage.getItem('mercado_session_id');
  if (!id) { id = uuidv4(); localStorage.setItem('mercado_session_id', id); }
  return id;
};
```

---

## 🛒 Cart — Critical Rules

- The cart must work for **both guests and logged-in users** using the same `x-session-id` header.
- On login (`POST /auth/login`), the backend merges the guest cart automatically — no extra frontend action needed.
- Display a **cart item count badge** on the Navbar cart icon at all times.
- Use **optimistic updates** for add/remove/update — update the UI instantly, roll back on error.
- The `CartDrawer` should slide in from the right on cart icon click (Framer Motion).

---

## 🎨 UI/UX Design Direction

### Aesthetic
Go for a **refined marketplace aesthetic**: clean, modern, slightly warm. Think Zara meets a premium Arab e-commerce brand.

### Design Tokens (define in `styles/globals.css`)
```css
:root {
  --color-brand: #E8450A;          /* Bold orange-red — primary CTA */
  --color-brand-hover: #C93A08;
  --color-surface: #FAFAF8;        /* Off-white page background */
  --color-card: #FFFFFF;
  --color-border: #EBEBEB;
  --color-text-primary: #1A1A1A;
  --color-text-muted: #6B6B6B;
  --color-success: #16A34A;
  --color-error: #DC2626;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --shadow-card: 0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04);
  --font-display: 'Sora', sans-serif;    /* Headlines */
  --font-body: 'DM Sans', sans-serif;   /* Body text */
}
```

Import from Google Fonts in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
```

### Component Rules
- **Buttons**: Rounded (`radius-md`), brand color for primary, clear hover/active states with scale transform.
- **Cards**: White, `shadow-card`, `radius-md`, subtle hover lift (`translateY(-2px)`).
- **Inputs**: Full border, focused ring in brand color, clear error states with red border + message below.
- **Skeletons**: Use animated shimmer skeletons (CSS `@keyframes`) while data loads — never show blank pages.
- **Empty States**: Illustrative empty states with a clear CTA (e.g., "No products found — clear filters").
- **Toasts**: Top-right, auto-dismiss after 4s, success/error/info variants via `react-hot-toast`.

### Page-Specific UX

#### Home (`/`)
- Full-width hero banner (from `/admin/banners` data or static fallback)
- Horizontal scrollable category pills
- "Featured Products" section from `/products/featured`
- Staggered fade-in animation on product cards (Framer Motion `staggerChildren`)

#### Products (`/products`)
- Left sidebar: category tree + price range filter
- Top bar: search input, sort dropdown (`price_asc`, `price_desc`, `newest`, `popular`), result count
- Infinite scroll OR paginated grid (use `usePagination` hook)
- URL-synced filters: `?search=&category=&sort=&page=` — filters should survive page refresh

#### Product Detail (`/products/:id`)
- Image gallery (main + thumbnails)
- Price, stock badge, seller name
- Quantity selector + "Add to Cart" button (disabled when out of stock)
- Tabbed section: Description | Reviews
- Star rating display + review list with pagination
- Review submission form (only rendered when user has purchased the product — infer from order history or API error)

#### Checkout (`/checkout`)
- Step-by-step flow: `Address → Payment → Confirm`
- Payment methods: "Credit Card" (mock form) and "Wallet" (show balance from `/users/me`)
- Apply promo code field
- Order summary sidebar sticky on desktop

---

## 📡 API Integration Patterns

### React Query setup (`main.jsx`)
```jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 1000 * 60, retry: 1 } }
});
```

### Example query hook pattern (follow this for all features)
```js
// hooks/useProducts.js
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../api/products';

export const useProducts = (params) =>
  useQuery({
    queryKey: ['products', params],
    queryFn: () => getProducts(params),
    keepPreviousData: true,
  });
```

### Error handling
Every API call must go through `utils/errorHandler.js` which maps the `{ success, message, code }` error shape to a user-facing toast message. Never expose raw error messages to the user.

---

## 📋 Page Routing Table

| Path | Component | Protected |
|---|---|---|
| `/` | `Home` | No |
| `/products` | `Products` | No |
| `/products/:id` | `ProductDetail` | No |
| `/cart` | `Cart` | No |
| `/checkout` | `Checkout` | **Yes** |
| `/orders` | `OrderHistory` | **Yes** |
| `/orders/:id` | `OrderDetail` | **Yes** |
| `/profile` | `Profile` | **Yes** |
| `/login` | `Auth/Login` | No (redirect if authed) |
| `/register` | `Auth/Register` | No (redirect if authed) |
| `/forgot-password` | `Auth/ForgotPassword` | No |
| `/reset-password` | `Auth/ResetPassword` | No |
| `/seller/dashboard` | `Seller/SellerDashboard` | **Yes** |
| `/seller/products` | `Seller/SellerProducts` | **Yes** |

---

## ✅ Implementation Checklist

Work through this in order. Do not skip steps.

- [ ] **Step 1** — Install dependencies and scaffold folder structure
- [ ] **Step 2** — `utils/sessionId.js` + `api/client.js` (Axios + interceptors + session header)
- [ ] **Step 3** — Zustand stores: `authSlice`, `cartSlice`, `uiSlice`
- [ ] **Step 4** — All API modules (`auth.js`, `products.js`, `cart.js`, `orders.js`, `reviews.js`, `seller.js`)
- [ ] **Step 5** — Router setup with protected routes
- [ ] **Step 6** — UI atoms: `Button`, `Input`, `Badge`, `Spinner`, `Modal`, `Toast`, `EmptyState`
- [ ] **Step 7** — Layout: `Navbar` (with cart badge + auth state), `Footer`, `PageWrapper`
- [ ] **Step 8** — `ProductCard`, `ProductGrid` (with skeleton)
- [ ] **Step 9** — Pages in priority order: `Home` → `Products` → `ProductDetail` → `Cart` → `Checkout` → `Auth pages` → `Profile` → `Orders` → `Seller`
- [ ] **Step 10** — `CartDrawer` (slide-in, Framer Motion)
- [ ] **Step 11** — Global toast notifications wired to all mutations
- [ ] **Step 12** — Responsive audit: test all pages at 375px, 768px, 1280px

---

## 🚫 Hard Rules

1. **No class components.** Hooks only.
2. **No inline styles** except for truly dynamic values (e.g., progress bar width).
3. **No `useEffect` for data fetching.** Use React Query exclusively.
4. **No direct `fetch()` calls.** All requests go through `api/client.js`.
5. **No hardcoded strings** for API paths — define them in the respective `api/*.js` module.
6. **Every page must have a loading state and an error state.**
7. **The app must be fully functional on mobile** (responsive, tap targets ≥ 44px).
8. **Commit to the design tokens** — never introduce a color, font, or radius outside of what's defined in `globals.css`.

---

## 🏁 Done Criteria

The implementation is complete when:
- A guest user can browse products, add to cart, and see their cart persist on refresh
- A registered user can log in, complete a checkout (card or wallet), and view their order history with the timeline
- A seller can view their dashboard earnings and product listings
- The app is fully responsive and has no blank loading states (skeletons everywhere)
- All API errors show a toast with a human-readable message
- The design is cohesive, using only the defined design tokens
