# Seven_Shades

Fashion e-commerce store: **Django REST backend** (`SevenShades_Backend`) + **React frontend** (`SevenShades_Frontend`).

**Live demo:** https://insane2910.github.io/Seven_Shades/

The live demo is the React app built in demo mode: the catalog is bundled with the site and customer
accounts, bag and addresses are kept in the visitor's browser, so it runs without a server.
Admin panel is read-only there. Run the project locally (below) for the full Django + MySQL version.

Features: home page with banners / categories / brands, mega-menu, search, product listing with sort & filters,
product page with styles and sizes, persistent shopping bag, customer join / sign-in, delivery addresses,
Razorpay (test mode) checkout, and an admin panel to manage categories, sub-categories, brands, products,
product variants (with image galleries) and banners.

## 1. Backend (Django, port 8000)

Requires Python 3.10+ and MySQL 8 (a database named `sevenshades`).

```bash
cd SevenShades_Backend
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo          # optional: loads a demo catalog from the images in static/
python manage.py runserver 8000
```

Database settings default to `root` / `1234` on `127.0.0.1:3306`. Override with the env vars
`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, or set `DB_ENGINE=sqlite` to use a local SQLite file instead.

`python manage.py seed_demo --reset` wipes and reloads the catalog (customers and admins are kept).

## 2. Frontend (React, port 3000)

Requires Node 18+.

```bash
cd SevenShades_Frontend
npm install --legacy-peer-deps
npm start
```

If the backend is not on `http://127.0.0.1:8000`, create `SevenShades_Frontend/.env` with
`REACT_APP_SERVER_URL=http://host:port`.

## Logins (after `seed_demo`)

| Where | URL | Login |
| --- | --- | --- |
| Admin panel | http://localhost:3000/adminlogin | `admin@sevenshades.com` / `admin123` (only created if no admin exists yet) |
| Customer | http://localhost:3000/signindisplay | mobile `9876543210` / `demo123` |

Payments use a Razorpay **test** key; use Razorpay's test cards/UPI to complete an order.

## Publishing the demo (GitHub Pages)

```bash
cd SevenShades_Frontend
npm run build:demo        # builds into build/ with REACT_APP_DEMO=true and copies the images
```

Then publish the contents of `build/` to the `gh-pages` branch (GitHub Pages source: `gh-pages` / root).
To refresh the demo catalog, export it from a running backend into `src/demo/demoData.json`.
