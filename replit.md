# Community Rentals

## Overview
A simple community rental marketplace built with plain HTML, CSS, and vanilla JavaScript. Uses localStorage for demo authentication with role-based access (renter, owner, admin). All prices are in AED.

## Architecture
- **Frontend**: Pure HTML, CSS, vanilla JS (no frameworks, no React)
- **Backend**: Minimal Express server only serves static files via Vite dev server. No API routes.
- **Auth**: localStorage-based demo login (no Firebase)
- **Database**: None (demo data in JS, persistence via localStorage)

## Key Files
- `client/index.html` - Home page (navbar, browse items, item detail, add item form, cart page)
- `client/public/style.css` - All styling (responsive, clean design)
- `client/public/js/auth.js` - Shared auth functions (login, logout, role checks, navbar updates)
- `client/public/js/app.js` - Home page logic (items display, search, category filters, cart, checkout)
- `client/public/login.html` - Login page with demo accounts
- `client/public/renter-activity.html` - Renter dashboard with order history, raise disputes, cancel rentals (role-protected)
- `client/public/owner-dashboard.html` - Owner dashboard with edit/delete items, listing fee management, refund complaints (role-protected)
- `client/public/admin.html` - Admin panel with disputes + moderation, items grouped by category, refund verification (role-protected)
- `client/src/main.js` - Intentionally empty (legacy file, app uses public/js/ instead)

## Demo Accounts
1. renter@demo.com / 123456 (role: renter)
2. owner@demo.com / 123456 (role: owner)
3. admin@demo.com / 123456 (role: admin)

## Features
- Browse 25 rental items with search and category filters
- View item details with contact info
- Sign in with demo accounts (localStorage)
- Role-based page access (renter, owner, admin)
- Add new rental items (owner/admin only)
- Categories: Tools, Electronics, Camping, Party, Misc
- **Renter**: Cart system (add/remove items), checkout with rental duration and demo payment form, order history, raise disputes, cancel rentals (no refund policy)
- **Owner**: Edit items (price, image via modal), delete own listings, listing fee system (50 AED/month Electronics, 25 AED/month others), 30-day listing expiry, pay in advance, view refund complaints and issue refunds
- **Admin**: Resolve/dismiss disputes, delete any listing (moderation), listings organized by category with filter buttons, verify refund status on disputes

## Listing Fee System
- Electronics category: 50 AED per month
- All other categories (Tools, Camping, Party, Misc): 25 AED per month
- Each listing stays active for 30 days from payment
- Owners can pay in advance (multiple months) to extend
- Expired listings show red status; expiring soon (<=7 days) shows warning
- Fee payment via modal with simulated processing

## Refund System
- When a renter raises a dispute (broken item, unavailable, etc.), a refund request is created
- Owner sees refund complaints on their dashboard with "Issue Refund" button
- Owner can confirm full refund via modal (simulated processing)
- Admin can see refund status on each dispute: "Refund Pending" (red) or "Refund Issued" (green)
- Renter sees refund confirmation on their order history once processed

## Security Deposit System
- Deposits calculated based on item value:
  - 0-300 AED item value: 100 AED deposit
  - 301-1000 AED item value: 250 AED deposit
  - 1001+ AED item value: 500 AED deposit
- Item value visible only to owner and admin (not shown to renters)
- Checkout shows breakdown: rental total + security deposit = grand total
- Deposit stored in order with depositStatus ("Held" or "Refunded")
- Owner can "Mark as Returned" on rented items to release deposit
- Renter sees deposit status (Held/Refunded) in order history
- getSecurityDeposit() function used in app.js, owner-dashboard.html, admin.html

## Renter Post-Checkout Actions
- Raise Dispute: Select reason (damaged, not as described, missing parts, late delivery, other) + details
- Cancel Rental: Confirmation prompt warns full payment still applies
- Pre-checkout policy notice warns renters about no-refund cancellation policy

## localStorage Keys
- `isLoggedIn`, `role`, `email`, `name` - Auth state
- `cart` - Array of item IDs in cart (renter)
- `orders` - Array of order objects (renter checkout history, includes dispute/cancel status)
- `customItems` - Items added by owners
- `ownerItems` - Owner's item list with edits and paidUntil dates
- `adminDisputes` - Dispute states
- `adminItemsList` - Admin's view of all items
- `refundRequests` - Shared refund requests (created by renter, updated by owner, viewed by admin)

## User Preferences
- NO frameworks (no React, no Vue, etc.)
- NO backend database (no PostgreSQL, no Firebase)
- Plain HTML, CSS, vanilla JavaScript only
- Beginner-friendly code with short comments
- All prices in AED currency
