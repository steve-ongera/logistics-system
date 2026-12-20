# Truck Hire Logistics Management System

A simple system for a truck hire business that supplies trucks to companies such as Coca-Cola, Mombasa Cement and oil companies. It tracks clients, trucks, drivers and the trips (jobs) trucks do for each client.

This is a **learning project**, so everything is kept deliberately simple.

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Backend  | Node.js + Express                   |
| Frontend | React (JSX) with Vite               |
| Database | PostgreSQL (using the `pg` package) |

## What the System Does (Version 1)

1. Manage **clients** (Coca-Cola, Mombasa Cement, oil companies, etc.)
2. Manage **trucks** (plate number, type, capacity, status)
3. Manage **drivers** (name, phone, licence number)
4. Create **trips** that assign a truck + driver to a client, with origin, destination, and rate
5. Update trip status: `pending` -> `in_progress` -> `completed`
6. Simple dashboard showing counts (available trucks, active trips, etc.)

Out of scope for now (add later once the basics work): login/authentication, invoicing, GPS tracking, file uploads.

## Project Structure

```
logistics-system/
├── README.md
├── .gitignore
│
├── backend/
│   ├── package.json
│   ├── .env                      # DB credentials, PORT (never commit)
│   ├── .env.example              # Template for .env
│   ├── server.js                 # Starts the server
│   ├── app.js                    # Express app, middleware, routes
│   │
│   ├── config/
│   │   └── db.js                 # PostgreSQL connection (pg Pool)
│   │
│   ├── db/
│   │   ├── schema.sql            # CREATE TABLE statements
│   │   └── seed.sql              # Sample data (Coca-Cola, etc.)
│   │
│   ├── routes/
│   │   ├── clientRoutes.js
│   │   ├── truckRoutes.js
│   │   ├── driverRoutes.js
│   │   ├── tripRoutes.js
│   │   └── dashboardRoutes.js
│   │
│   ├── controllers/
│   │   ├── clientController.js
│   │   ├── truckController.js
│   │   ├── driverController.js
│   │   ├── tripController.js
│   │   └── dashboardController.js
│   │
│   └── middleware/
│       └── errorHandler.js       # Catches errors, sends clean JSON
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    │
    └── src/
        ├── main.jsx              # React entry point
        ├── App.jsx               # Routes / layout
        ├── api.js                # Functions that call the backend
        │
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Table.jsx         # Reusable table
        │   └── StatusBadge.jsx   # Coloured trip/truck status
        │
        └── pages/
            ├── Dashboard.jsx
            ├── Clients.jsx
            ├── Trucks.jsx
            ├── Drivers.jsx
            └── Trips.jsx
```

### Why this structure?

- **routes/** says *which URL* does what (`GET /api/trucks`).
- **controllers/** holds *the logic* for each route (run SQL, send response).
- **config/db.js** is the only place that knows how to connect to Postgres.
- **middleware/** holds code that runs between request and response.

Keeping these separate is the simplest way to learn how a Node.js API is organised.

## Database Design

Four tables:

```sql
clients
  id            SERIAL PRIMARY KEY
  name          VARCHAR(100) NOT NULL      -- e.g. Coca-Cola
  contact_person VARCHAR(100)
  phone         VARCHAR(20)
  email         VARCHAR(100)
  created_at    TIMESTAMP DEFAULT NOW()

trucks
  id            SERIAL PRIMARY KEY
  plate_number  VARCHAR(20) UNIQUE NOT NULL
  type          VARCHAR(50)                -- flatbed, tanker, box truck
  capacity_tons NUMERIC(5,1)
  status        VARCHAR(20) DEFAULT 'available'   -- available | on_trip | maintenance

drivers
  id            SERIAL PRIMARY KEY
  name          VARCHAR(100) NOT NULL
  phone         VARCHAR(20)
  license_no    VARCHAR(50) UNIQUE
  status        VARCHAR(20) DEFAULT 'available'   -- available | on_trip | off_duty

trips
  id            SERIAL PRIMARY KEY
  client_id     INTEGER REFERENCES clients(id)
  truck_id      INTEGER REFERENCES trucks(id)
  driver_id     INTEGER REFERENCES drivers(id)
  origin        VARCHAR(100)               -- e.g. Mombasa
  destination   VARCHAR(100)               -- e.g. Nairobi
  cargo         VARCHAR(100)               -- e.g. Cement, Fuel, Beverages
  rate          NUMERIC(10,2)              -- agreed price in KES
  status        VARCHAR(20) DEFAULT 'pending'     -- pending | in_progress | completed
  start_date    DATE
  end_date      DATE
  created_at    TIMESTAMP DEFAULT NOW()
```

### Relationships

```
clients 1 ──── * trips * ──── 1 trucks
                    *
                    │
                    1
                 drivers
```

One client can have many trips. Each trip uses one truck and one driver.

## API Endpoints

All endpoints start with `/api`.

| Resource  | Method | URL                 | Purpose                  |
|-----------|--------|---------------------|--------------------------|
| Clients   | GET    | `/clients`          | List all clients         |
|           | GET    | `/clients/:id`      | Get one client           |
|           | POST   | `/clients`          | Create client            |
|           | PUT    | `/clients/:id`      | Update client            |
|           | DELETE | `/clients/:id`      | Delete client            |
| Trucks    | GET/POST/PUT/DELETE | `/trucks`, `/trucks/:id` | Same pattern |
| Drivers   | GET/POST/PUT/DELETE | `/drivers`, `/drivers/:id` | Same pattern |
| Trips     | GET/POST/PUT/DELETE | `/trips`, `/trips/:id` | Same pattern |
|           | PATCH  | `/trips/:id/status` | Change trip status       |
| Dashboard | GET    | `/dashboard`        | Summary counts           |

Once you understand one resource (clients), the others are copy-and-adapt.

## Setup Instructions

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- A code editor (VS Code)

### 1. Create the database

```bash
psql -U postgres
CREATE DATABASE logistics_db;
\q

psql -U postgres -d logistics_db -f backend/db/schema.sql
psql -U postgres -d logistics_db -f backend/db/seed.sql
```

### 2. Run the backend

```bash
cd backend
npm install
cp .env.example .env      # then edit with your DB password
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

### `.env.example`

```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=logistics_db
DB_USER=postgres
DB_PASSWORD=your_password_here
```

## Backend Dependencies

```bash
npm install express pg dotenv cors
npm install --save-dev nodemon
```

| Package   | Why we need it                               |
|-----------|----------------------------------------------|
| express   | Web framework for building the API           |
| pg        | Talks to PostgreSQL                          |
| dotenv    | Loads variables from `.env`                  |
| cors      | Lets the React app call the API              |
| nodemon   | Restarts server automatically when you save  |

## Frontend Dependencies

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install react-router-dom
```

## Learning Roadmap

Build in this order, one step at a time:

| Step | What to build                                        | What you learn                  |
|------|------------------------------------------------------|---------------------------------|
| 1    | Express server with one test route                   | Node basics, Express            |
| 2    | Connect to Postgres, create `schema.sql`             | Databases, `pg` Pool            |
| 3    | Clients CRUD (routes + controller)                   | REST, SQL queries, async/await  |
| 4    | Trucks and Drivers CRUD                              | Repeating the pattern           |
| 5    | Trips CRUD with JOINs                                | Relational data                 |
| 6    | Error handling middleware                            | Middleware                      |
| 7    | React: Clients page that lists and adds clients      | `fetch`, `useState`, `useEffect`|
| 8    | React: Trucks, Drivers and Trips pages               | Components, forms               |
| 9    | Dashboard                                            | Aggregate SQL (`COUNT`)         |
| 10   | (Later) Login with JWT, invoices, reports            | Authentication, more features   |

## Sample Seed Data

- **Clients:** Coca-Cola Kenya, Mombasa Cement, Total Energies, Vivo Energy
- **Trucks:** KDA 123A (tanker, 30t), KDB 456B (flatbed, 28t), KDC 789C (box truck, 10t)
- **Drivers:** a few names with phone numbers and licence numbers
- **Trips:** Mombasa -> Nairobi (cement), Mombasa -> Kisumu (fuel), etc.

## Next Step

Start with **Step 1 and 2**: set up the `backend/` folder, create `server.js`, `app.js`, `config/db.js`, and `db/schema.sql`.
