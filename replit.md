# Community Rentals

## Overview
A simple community rental marketplace built with plain HTML, CSS, and vanilla JavaScript. Uses localStorage for demo authentication with role-based access (renter, owner, admin). All prices are in AED.

## Architecture
- **Frontend**: Pure HTML, CSS, vanilla JS (no frameworks, no React)
- **Backend**: Minimal Express server only serves static files via Vite dev server. No API routes.
- **Auth**: localStorage-based demo login (no Firebase)
- **Database**: None (demo data in JS)

## Key Files
- `client/index.html` - Home page (navbar, browse items, item detail, add item form)
- `client/public/style.css` - All styling (responsive, clean design)
- `client/public/js/auth.js` - Shared auth functions (login, logout, role checks, navbar updates)
- `client/public/js/app.js` - Home page logic (items display, search, category filters)
- `client/public/login.html` - Login page with demo accounts
- `client/public/renter-activity.html` - Renter dashboard (role-protected)
- `client/public/owner-dashboard.html` - Owner dashboard (role-protected)
- `client/public/admin.html` - Admin panel (role-protected)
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

## User Preferences
- NO frameworks (no React, no Vue, etc.)
- NO backend database (no PostgreSQL, no Firebase)
- Plain HTML, CSS, vanilla JavaScript only
- Beginner-friendly code with short comments
- All prices in AED currency
