# CrateFlow WMS — Backend

This is a real Express + PostgreSQL backend built to match the data model
already used in your `CrateFlow-WMS` React frontend (`DataContext.jsx` /
`AuthContext.jsx`), so it can replace `localStorage` with a real database.

## 1. Install & configure

```bash
npm install
cp .env.example .env
```

Edit `.env` with your Postgres credentials and a real `JWT_SECRET`.
Create the database:

```bash
createdb crateflow_wms
```

## 2. Run

```bash
npm run dev          # auto-restarts on changes
node seed.js          # optional: inserts the same demo data your frontend used to seed
```

Server starts at `http://localhost:5000`.

## Data model (matches the frontend exactly)

| Table            | Frontend equivalent (DataContext)     |
|-------------------|----------------------------------------|
| `users`           | `wms_users` (localStorage)             |
| `categories`       | `wms_categories`                       |
| `suppliers`       | `wms_suppliers`                        |
| `products`         | `wms_products`                         |
| `stock_in_logs`   | `wms_stock_in`                         |
| `stock_out_logs`  | `wms_stock_out`                        |
| `wastage_logs`    | `wms_wastage`                          |
| `orders` + `order_items` | `wms_orders`                    |
| `settings`         | `wms_settings` (now per user)          |

## API Endpoints

All routes except register/login require `Authorization: Bearer <token>`.

| Method | Endpoint                     | Purpose                          |
|--------|-------------------------------|-----------------------------------|
| POST   | `/api/auth/register`          | Sign up                           |
| POST   | `/api/auth/login`             | Log in, get JWT                   |
| GET/POST/PUT/DELETE | `/api/categories[/:id]` | Categories CRUD              |
| GET/POST/PUT/DELETE | `/api/suppliers[/:id]`  | Suppliers CRUD                |
| GET/POST/PUT/DELETE | `/api/products[/:id]`   | Products CRUD                 |
| GET/POST | `/api/stock/in`              | List / record stock-in            |
| GET/POST | `/api/stock/out`             | List / record stock-out           |
| GET/POST/DELETE | `/api/wastage[/:id]`  | Wastage logs                      |
| GET/POST | `/api/orders`                | List / create orders              |
| PUT    | `/api/orders/:id/status`      | Update order status               |
| DELETE | `/api/orders/:id`             | Delete order                      |
| GET/PUT | `/api/settings`              | Get / update current user's settings |
| GET/POST/PUT/DELETE | `/api/users[/:id]`   | Admin User Management CRUD (name/email/role/status) |

## Status: what's already connected to the frontend

- **Auth** (`AuthContext.jsx`) — now calls `/api/auth/register` and
  `/api/auth/login` for real, storing the returned JWT in `localStorage`
  under `wms_token`.
- **User Management** (Redux Toolkit module, `/users` page) — fully wired
  to `/api/users` via Axios + `createAsyncThunk`.

## Still using localStorage (not yet connected)

`DataContext.jsx` (Products, Categories, Suppliers, Stock In/Out, Orders,
Wastage, Settings) still reads/writes `localStorage`, even though matching
REST endpoints already exist above (`/api/products`, `/api/categories`,
etc.). Connecting each of those is the same pattern used for Users —
happy to walk through it function-by-function whenever you're ready.
