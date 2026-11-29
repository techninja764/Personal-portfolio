# VANTA — 3D Animated E-Commerce Web Application

A responsive 3D-inspired storefront prototype built for the internship E-Commerce Web Application assignment.

## Demo features
- Animated 3D hero product, floating details, orbital rings, and perspective product cards
- Responsive product catalog with categories and product ratings
- Add/remove items and change quantities in the shopping bag
- Demo checkout that creates an order ID
- Order history / order tracking view
- Demo admin mode to add products to the catalog
- Browser localStorage persistence for cart and demo orders
- Mobile-friendly layout and reduced-motion support

## Run locally
This is a static HTML prototype with no build step. Open `index.html` in a browser, or serve this folder using:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Important prototype limitations
The assignment calls for user login/role-based access, backend APIs, and a database. This version demonstrates the user experience with client-side demo interactions only. Admin mode is not secure; orders and products are not stored in a shared database, and checkout does not process real payments. The demo cart and order history are saved in the browser.

For a production full-stack version, implement server-side authentication and authorization, product/order REST APIs, a database (PostgreSQL, MySQL, or MongoDB), input validation, and a payment provider's secure checkout. Never store passwords or payment details in localStorage.
