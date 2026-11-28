# Bidora — Online Auction System (Demo)

A responsive, front-end-only sample website for an Online Auction System academic project.

## Features
- Premium auction-house interface using a warm brown, bronze and cream palette.
- Six fixed sample auction listings with images, lot IDs, categories, bid counts and starting highest bids.
- Live countdown display for each sample auction.
- Category filters, keyword search and bid sorting.
- Simulated bid modal: validates the next bid (minimum increment ₹100), updates the displayed highest bid and bid count in the current browser session.
- Watchlist toggle, recently sold section, project explanation and responsive mobile layout.

## Run locally
No installation, database or build process is required.
1. Extract the ZIP.
2. Open `index.html` in a browser.

For local development, you can also open the folder in VS Code and use the Live Server extension.

## Deploy on Vercel
1. Create a GitHub repository and upload all files/folders from this project.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Framework preset: **Other**.
4. Build command: leave blank.
5. Output directory: `.` (root).
6. Click **Deploy**.

You can also use Vercel's CLI from this folder with `vercel`.

## Important demo note
This is a simulated front-end prototype for presentation. All auction listings and historical results are fixed sample data in `script.js`. A bid changes the displayed values only in the current page session; refreshing restores the original sample values. Login, registration, payments, server-side bidding, user accounts and database storage are not implemented. No real auction or transaction takes place.

## Colour palette
- Deep espresso: `#1A120E`
- Dark walnut: `#3A2418`
- Earth brown: `#6B4A2E`
- Antique bronze: `#A88462`
- Warm stone: `#D5C4AE`
- Charcoal: `#4A4A46`
- Background: `#F5F0E9`
