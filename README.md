# Inventory Management System

Full-stack Inventory Management System with React, Tailwind, Redux, Node.js, Express, Prisma, and PostgreSQL.

## Prerequisites

- Node.js
- PostgreSQL

## Setup

1.  **Database Setup**
    - Ensure PostgreSQL is running.
    - Create a database named `inventory_db` (or update `server/.env` with your DB URL).
    - Update `server/.env` with your Postgres credentials.

2.  **Server Setup**
    ```bash
    cd server
    npm install
    npx prisma migrate dev --name init
    npm run dev
    ```

3.  **Client Setup**
    ```bash
    cd client
    npm install
    npm run dev
    ```

## Features

- **Authentication**: Register and Login (JWT).
- **Dashboard**: View total revenue, products, invoices, and recent transactions.
- **Inventory**: View, add, update, and delete products.
- **Invoices**: Create invoices (sell stock) and view history.
- **Real-time**: Stock updates are reflected immediately (via state management, real-time socket not fully implemented but architecture supports it).

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Redux Toolkit, RTK Query.
- **Backend**: Node.js, Express, Prisma, PostgreSQL.
