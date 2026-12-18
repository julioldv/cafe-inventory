# Café Inventory

A server-rendered inventory management application for a small café. It allows users to organize ingredients and supplies into categories, track available quantities, and manage inventory records through a responsive web interface.

## Live demo

[View Café Inventory](https://cafe-inventory-8m2u.onrender.com)

The application is hosted on Render, with PostgreSQL
provided by Neon. The initial request may experience
a cold start due to the free hosting plans.

This is a demonstration application containing sample
inventory data. The public demo allows visitors to
create, update, and delete records.

## Screenshots

### Inventory overview

![Inventory overview](docs/screenshots/inventory.png)

### Category details

![Category details](docs/screenshots/category.png)

### Server-side validation

![Server-side validation](docs/screenshots/validation.png)

## Features

- Full CRUD operations for categories and inventory items.
- Category-based inventory browsing and individual item details.
- Stock quantities in grams (`g`), milliliters (`ml`), and pieces (`pcs`), including zero-stock records.
- Server-side input validation and form value preservation when submissions fail.
- Duplicate category name and foreign-key conflict handling.
- Restricted category deletion while associated items exist.
- Confirmation pages for destructive operations.
- Responsive interface with reusable EJS partials.
- PostgreSQL schema and realistic demo seed data.

## Tech stack

| Layer             | Technologies                     |
| ----------------- | -------------------------------- |
| Backend           | Node.js, Express                 |
| Database          | PostgreSQL, node-postgres (`pg`) |
| Validation        | express-validator                |
| Frontend          | EJS, HTML, CSS                   |
| Development tools | npm, ESLint, Prettier, Git       |

## Database design

The application uses two tables with a one-to-many relationship: a category can contain zero or more items, and every item belongs to exactly one category.

```mermaid
erDiagram
    CATEGORIES ||--o{ ITEMS : contains
    CATEGORIES {
        integer id PK
        varchar name UK
        text description
    }
    ITEMS {
        integer id PK
        varchar name
        integer category_id FK
        integer quantity
        varchar unit
    }
```

Database constraints enforce unique, nonblank category names, nonblank item names, nonnegative integer quantities, and valid measurement units. The foreign key uses `ON DELETE RESTRICT` to prevent accidental deletion of categories that still contain inventory records.

## Architecture and engineering decisions

- **Separation of concerns:** Express routers define endpoints and validation rules, controllers coordinate requests and responses, database functions execute SQL, and EJS templates render HTML.
- **Parameterized SQL:** database queries use parameters for user-supplied values rather than interpolating them into SQL statements.
- **Data integrity:** application validation provides useful feedback, while PostgreSQL constraints enforce the underlying rules. Expected uniqueness and foreign-key violations are handled explicitly.
- **Post/Redirect/Get:** successful form submissions redirect with HTTP `303` to avoid resubmitting mutations when a user refreshes the resulting page.
- **Server-rendered UI:** shared EJS partials and a single stylesheet keep presentation consistent without a frontend framework or build step.

## Getting started

### Prerequisites

- Node.js 24 (recommended) and npm
- PostgreSQL server and the `psql` command-line client
- Git

### 1. Clone the repository

```bash
git clone https://github.com/julioldv/cafe-inventory.git
cd cafe-inventory
npm ci
```

### 2. Create a local database

Using a PostgreSQL administrator account, open `psql` and run the following commands. Choose a password when prompted.

```sql
CREATE ROLE cafe_inventory_user LOGIN;
\password cafe_inventory_user
CREATE DATABASE cafe_inventory OWNER cafe_inventory_user;
```

If you already have a suitable PostgreSQL role and empty database, you can use those instead.

### 3. Configure environment variables

Copy the example configuration:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials. For example:

```dotenv
PORT=3000
NODE_ENV=development
SITE_NAME="Cafe Inventory"
PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=cafe_inventory
PGUSER=cafe_inventory_user
PGPASSWORD=YOUR_DATABASE_PASSWORD
```

Replace the placeholder password with the password you chose. Do not commit `.env` or real credentials.

Alternatively, the application supports a PostgreSQL
connection string through the `DATABASE_URL` environment
variable, which is used in production.

### 4. Initialize the schema and optional demo data

Run the following commands from the project root, using the same database connection settings as your `.env` file:

```bash
psql -h 127.0.0.1 -p 5432 -U cafe_inventory_user -d cafe_inventory -W -v ON_ERROR_STOP=1 -f db/schema.sql
psql -h 127.0.0.1 -p 5432 -U cafe_inventory_user -d cafe_inventory -W -v ON_ERROR_STOP=1 -f db/seed.sql
```

The seed script creates five categories and thirteen inventory items, including an out-of-stock item. It is optional and intended for an empty database after schema initialization. Neither SQL file is intended to be rerun against an already initialized and seeded database.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port configured in `.env`).

For production-style execution, provide the required environment variables through the hosting environment and run `npm start`.

## Project structure

```text
cafe-inventory/
├── app.js             # Express configuration and entry point
├── controllers/       # Request handling and application flow
├── routes/            # Routes and validation middleware
├── db/
│   ├── pool.js        # PostgreSQL connection pool
│   ├── queries.js     # Database operations
│   ├── schema.sql     # Tables, relationships and constraints
│   └── seed.sql       # Demonstration data
├── views/
│   └── partials/      # Reusable EJS templates
├── public/
│   └── styles.css     # Shared responsive stylesheet
├── .env.example
└── package.json
```

## Development commands

| Command                | Description                                              |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Run locally with watch mode and `.env` configuration     |
| `npm start`            | Start the server with environment-provided configuration |
| `npm run lint`         | Check JavaScript with ESLint                             |
| `npm run lint:fix`     | Apply supported ESLint fixes                             |
| `npm run format`       | Format files with Prettier                               |
| `npm run format:check` | Check formatting                                         |

## Project status and limitations

The core CRUD workflows have undergone basic manual verification. A comprehensive test suite and automated integration tests are planned; they are not currently implemented.

This application is a learning project and demonstration, not a production-ready inventory system. Authentication, authorization, CSRF protection, and stock movement history are outside the current MVP scope. Use only demonstration data in a public deployment.

## Author

[Julio Lugo](https://github.com/julioldv)
