# Pearl LMS

A modern leave management system built with Next.js, requiring a MySQL database to run.

## Features

- **Employee Dashboard**: View leave balance and request history.
- **Leave Requests**: Submit new leave requests.
- **Admin Panel**: Manage employees and approve/reject leave requests.
- **AI-Powered Reporting**: Generate insightful summaries of leave data.

## Getting Started

Follow the steps below to configure and run the application.

### 1. Database Setup

You will need a running MySQL database for this application.

1.  **Create a Database**: In your MySQL instance, create a new database.
    ```sql
    CREATE DATABASE pearl_lms;
    ```
2.  **Import Schema & Data**: Use a MySQL client to connect to your new database and run the SQL commands in the `database.sql` file. This creates the necessary tables and seed data.

### 2. Application Configuration (`.env` file)

The application is configured using environment variables.

1.  **Create `.env` file**: If it doesn't already exist, create a file named `.env` in the root of the project.
2.  **Set Database Credentials**: In your `.env` file, set the following variables to match your MySQL database setup:

    ```
    # --- .env file ---

    # MySQL Database Connection
    DB_HOST="127.0.0.1"
    DB_USER="your_db_user"
    DB_PASSWORD="your_db_password"
    DB_DATABASE="pearl_lms"

    # JWT Secret Key
    # This should be a long, random, and secret string.
    JWT_SECRET_KEY="your-super-secret-and-long-jwt-key"
    ```

### 3. Running the Application

Once the database is ready and the `.env` file is configured, you can run the application:

```bash
npm install
npm run dev
```

The application will be available at `http://localhost:9002`.
