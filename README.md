# Travel Insurance Quote – 3 Pages

Three responsive pages built from Figma designs: **Get Quote**, **Plan Option**, and **Travellers**.

## Tech stack

- **HTML5**, **CSS3**, **JavaScript** (no React/Angular/Vue)
- **Tailwind CSS** (CDN) for layout and styling
- Vanilla JS for destinations dropdown, trip type toggle, and navigation

## Pages

1. **index.html** – Get a Quote  
   Hero with “Find the Right Plan for You”, Single/Multi trip toggle, destinations dropdown (search, chips, keyboard accessible), dates, traveller age, promo code, GET A QUOTE.

2. **plan-option.html** – Plan Option  
   Progress steps (Get Quote ✓, Plan Option, Travellers, Payment), quote summary with Edit, VOYAGER vs VOYAGER PLUS comparison, benefits table, CHOOSE PLAN and View Policy links.

3. **travellers.html** – Travellers  
   Same header/progress, traveller details form, CONTINUE TO PAYMENT.

## Destinations dropdown

- Type or choose destinations; unique selection (no duplicates).
- Chips with × to remove.
- Empty search shows “Destination not found”.
- Keyboard: Arrow Up/Down to move, Enter to select, Escape to close.

## Run locally

Open `index.html` in a browser, or use a local server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:8000` (or the port shown).

## Browser support

Modern browsers (Chrome, Firefox, Safari, Edge). Responsive across breakpoints.

## Web Vitals

- LCP: hero image preloaded.
- Accessibility: skip link, focus styles, ARIA on dropdown, semantic HTML.
- Fonts: Inter with `display=swap` and preconnect.

## Repository

<https://github.com/AyushGupta-0/figma-test-1.git>
