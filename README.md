# Finance Backend Assignment

## Overview

This is a backend system for managing financial transactions with role-based access control.

The system allows users to:

* Create and manage financial records
* View transactions with filters
* Get summarized financial insights
* Access features based on user roles

---

## Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)

---

## Features

### 1. Role-Based Access Control

* Viewer → Read-only access
* Analyst → View transactions and summaries
* Admin → Full access (create, update, delete)

Authorization is handled using middleware.

---

### 2. Transaction Management

* Create transaction
* View all transactions
* Filter by type and category
* Update transaction
* Delete transaction

---

### 3. Financial Summary APIs

#### Overall Summary

* Total Income
* Total Expense
* Net Balance

#### Category-wise Summary

* Aggregated totals by category

---

## API Endpoints

### Transactions

* `POST /transactions` → Create (Admin only)
* `GET /transactions` → View (Admin, Analyst)
* `PUT /transactions/:id` → Update
* `DELETE /transactions/:id` → Delete

### Summary

* `GET /summary`
* `GET /summary/category`

---

## Project Structure

```
src/
 ├── models/
 ├── middleware/
 ├── config/
 └── ...
```

---

## How to Run

```bash
npm install
npm run dev
```

---

## Assumptions

* Authentication is simulated using middleware
* Role is assigned manually for testing
* MongoDB Atlas is used for database

---

## Notes

* Focus was on clean architecture and clarity
* Implemented validation and error handling
* Designed scalable structure for future improvements
* The system is designed to be easily extendable with proper authentication (JWT) and database indexing for performance optimization

## Design Decisions

* Used layered architecture (routes → controllers → models) for scalability
* Implemented role-based access using middleware
* Chose simple aggregation logic for summaries to keep performance efficient
* Kept structure extensible for future features like authentication and reporting
