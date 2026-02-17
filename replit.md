# Community Rentals

## Overview
A simple community rental marketplace built with plain HTML, CSS, and vanilla JavaScript. Uses Firebase Authentication (Google sign-in) and Cloud Firestore for data storage. All prices are in AED.

## Architecture
- **Frontend**: Pure HTML (`client/index.html`), CSS (`client/public/style.css`), vanilla JS (`client/src/main.js`)
- **Backend**: Minimal Express server only serves static files via Vite dev server. No API routes.
- **Database**: Firebase Cloud Firestore (client-side)
- **Auth**: Firebase Authentication with Google sign-in

## Key Files
- `client/index.html` - The entire HTML page (navbar, home, detail, add item, my items pages)
- `client/public/style.css` - All styling (responsive, clean design)
- `client/src/main.js` - All JavaScript logic (Firebase init, auth, Firestore CRUD, page navigation)
- `server/routes.ts` - Empty (no backend API needed)

## Firebase Setup
Requires three secrets:
- `VITE_FIREBASE_API_KEY` - Firebase API key
- `VITE_FIREBASE_PROJECT_ID` - Firebase project ID
- `VITE_FIREBASE_APP_ID` - Firebase app ID

## Features
- Browse rental items with search and category filters
- View item details
- Sign in with Google to list items
- Add new rental items with form
- View and delete your own listings
- Categories: Tools, Electronics, Camping, Party, Misc

## Firestore Collection
Collection: `items`
Fields: title, description, price, category, imageUrl, ownerContact, available, ownerId, ownerName, createdAt
