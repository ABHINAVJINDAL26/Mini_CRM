# Mini CRM Backend

A NestJS-based backend system for managing Users, Customers, and Tasks with role-based access control (Admin/Employee).

## Features

- **Authentication**: JWT-based auth with secure password hashing.
- **Roles**: Admin (full access) and Employee (restricted access).
- **Customers**: Manage customer records with conflict handling and pagination.
- **Tasks**: Assign tasks to employees linked to customers.
- **Documentation**: Full Swagger API documentation.

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: class-validator
- **Docs**: Swagger

## Setup

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Variables**:
    Copy `.env.example` to `.env` and update with your PostgreSQL credentials:
    ```
    DATABASE_URL="postgresql://username:password@localhost:5432/mini_crm?schema=public"
    JWT_SECRET="your_secret"
    ```
4.  **Database Migration**:
    ```bash
    npx prisma migrate dev --name init
    ```
5.  **Run the Server**:
    ```bash
    npm run start:dev
    ```

## API Documentation

Swagger UI is available at: `http://localhost:3000/api`

### Auth Endpoints
- `POST /auth/register`: Register new user
- `POST /auth/login`: Login and get JWT

### Users (Admin Only)
- `GET /users`: List users
- `GET /users/:id`: Get user details
- `PATCH /users/:id`: Update user role

### Customers
- `POST /customers`: Create customer (Admin)
- `GET /customers`: List customers (Pagination support)
- `PATCH /customers/:id`: Update customer (Admin)
- `DELETE /customers/:id`: Delete customer (Admin)

### Tasks
- `POST /tasks`: Create task (Admin)
- `GET /tasks`: List tasks (Admin: all, Employee: assigned)
- `PATCH /tasks/:id/status`: Update status (Employee: own tasks only)
