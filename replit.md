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
- `client/public/renter-activity.html` - Renter dashboard with order history (role-protected)
- `client/public/owner-dashboard.html` - Owner dashboard with edit/delete items (role-protected)
- `client/public/admin.html` - Admin panel with disputes + moderation (role-protected)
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
- **Renter**: Cart system (add/remove items), checkout with rental duration, order history
- **Owner**: Edit items (price, image via modal), delete own listings
- **Admin**: Resolve/dismiss disputes, delete any listing (moderation)

## localStorage Keys
- `isLoggedIn`, `role`, `email`, `name` - Auth state
- `cart` - Array of item IDs in cart (renter)
- `orders` - Array of order objects (renter checkout history)
- `customItems` - Items added by owners
- `ownerItems` - Owner's item list with edits
- `adminDisputes` - Dispute states
- `adminItemsList` - Admin's view of all items

## User Preferences
- NO frameworks (no React, no Vue, etc.)
- NO backend database (no PostgreSQL, no Firebase)
- Plain HTML, CSS, vanilla JavaScript only
- Beginner-friendly code with short comments
- All prices in AED currency
