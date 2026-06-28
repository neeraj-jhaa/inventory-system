# Inventory & Order Management System

A full-stack inventory management system built with **FastAPI**, **React**, and **PostgreSQL**, containerized with **Docker**.

## Tech Stack
- **Backend**: Python 3.12, FastAPI, SQLAlchemy, Pydantic v2
- **Frontend**: React 18, React Router v6, Axios, react-hot-toast
- **Database**: PostgreSQL 16
- **Infrastructure**: Docker, Docker Compose, Nginx

## Features
- ✅ Product management with unique SKU enforcement
- ✅ Customer management with unique email enforcement
- ✅ Order placement with inventory validation & automatic stock deduction
- ✅ Stock restoration on order cancellation
- ✅ Dashboard with live stats (total stock, low stock, out of stock)
- ✅ Responsive React UI with search, modals, and toasts
- ✅ Environment-variable-based configuration (no hardcoded credentials)

---

## Running Locally (Docker Compose)

### 1. Copy and configure environment
```bash
cp .env.example .env
# Edit .env and set a strong POSTGRES_PASSWORD
```

### 2. Start all services
```bash
docker compose up --build
```

| Service  | URL                         |
|----------|-----------------------------|
| Frontend | http://localhost:3000       |
| Backend  | http://localhost:8000       |
| API Docs | http://localhost:8000/docs  |

### 3. Stop
```bash
docker compose down
# To also remove the database volume:
docker compose down -v
```

---

## Deploying to Free Platforms

### Backend → Render.com
1. Create a **Web Service** → connect your GitHub repo → set **Root Directory** to `backend`
2. **Build command**: `pip install -r requirements.txt`
3. **Start command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variable: `DATABASE_URL` → your PostgreSQL connection string

### Database → Render.com (Free PostgreSQL)
1. Create a **PostgreSQL** service on Render
2. Copy the **Internal Database URL** into the backend's `DATABASE_URL` env var

### Frontend → Netlify / Vercel
1. Connect your GitHub repo
2. **Build command**: `npm run build`  
3. **Publish directory**: `build`
4. **Environment variable**: `REACT_APP_API_URL=https://your-backend.onrender.com`

---

## API Endpoints

| Method | Path                  | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | /products             | List all products                    |
| POST   | /products             | Create product (unique SKU)          |
| PUT    | /products/{id}        | Update product                       |
| DELETE | /products/{id}        | Delete product                       |
| GET    | /customers            | List all customers                   |
| POST   | /customers            | Create customer (unique email)       |
| PUT    | /customers/{id}       | Update customer                      |
| DELETE | /customers/{id}       | Delete customer                      |
| GET    | /orders               | List orders (with items & customer)  |
| POST   | /orders               | Place order (validates stock)        |
| DELETE | /orders/{id}          | Cancel order (restores stock)        |
| GET    | /dashboard/stats      | Dashboard statistics                 |

### Order Payload Example
```json
{
  "customer_id": 1,
  "items": [
    {"product_id": 2, "quantity": 3},
    {"product_id": 5, "quantity": 1}
  ],
  "notes": "Express delivery"
}
```
