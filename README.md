# Zeep Storefront

A modern e-commerce landing page and storefront built with plain HTML, CSS, and JavaScript. It includes a responsive product catalog, filtering, search, cart drawer, product detail modal, and checkout form.

## Features

- Responsive storefront layout
- Product grid with category filters
- Live product search
- Shopping cart drawer with quantity controls
- Product detail modal with size and quantity selection
- Checkout modal and order confirmation flow
- Newsletter signup validation
- Clean, mobile-friendly styling

## Project Structure

- `index.html` – page structure and storefront markup
- `styles.css` – design system, layout, and responsive styling
- `script.js` – product data, cart logic, filtering, and checkout behavior

## Prerequisites

- A modern web browser
- Python 3 (optional, only for serving the project locally)

## Run Locally

### Option 1: Simple local server

From the project folder, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 2: Open directly

You can also open `index.html` directly in a browser, though a local server is recommended for a smoother experience.

## Customization

You can modify:

- Product names, prices, and categories in `script.js`
- Colors, spacing, and layout in `styles.css`
- Section content and marketing text in `index.html`

## Notes

This project is intentionally lightweight and does not require a framework or build tool. It is ideal for learning front-end storefront patterns or as a starting point for a larger e-commerce UI.
