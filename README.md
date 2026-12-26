# The Urban Plate
Run: `npm install && npm run dev`

A website for a made-up restaurant and cafe in Delhi. You can browse the menu, add dishes to a cart and send the order to the restaurant on WhatsApp.

I wanted to build something a small restaurant could actually use: no payment gateway or admin panel, just a good-looking site and an easy way to take orders.

## Pages

- **Home**: signature dishes, seasonal offer, reviews, gallery preview and map
- **Menu**: filter by category and add to cart
- **About**: the story, kitchen and chef
- **Gallery**: photo grid with a lightbox (arrow keys and Esc work)
- **Contact**: validated form, map, WhatsApp button and FAQs
- **Order**: cart, delivery or pickup, and WhatsApp checkout

## Built with

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, React Hook Form and Lucide icons.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## How ordering works

The cart lives in React context and is saved in `localStorage`, so it survives a refresh. On checkout, the items and customer details are turned into a text message and opened through a `wa.me` link. The customer presses send, and the restaurant confirms the order and payment in the chat.

## Using it for another restaurant

- Name, WhatsApp number, address, hours and social links: `config/restaurant.ts`
- Dishes and prices: `data/menu.ts`
- Photos: `data/menu.ts` and `data/gallery.ts`
- Reviews: `data/testimonials.ts`

The name and logo text come from the config file, but the About page and some home page copy are written directly in `app/`.

## What it doesn't do yet

- No online payments or order history
- The newsletter box is a demo and doesn't save emails
- The contact form opens your email app instead of sending from the site

## A note on the content

The restaurant, chef, reviews and numbers are all fictional. Photos are linked from Unsplash.
