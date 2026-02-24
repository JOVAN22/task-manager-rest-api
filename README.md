# Task Manager REST API

## Overview

A backend REST API demonstrating SQL integration, filtering, and pagination using Node.js and MariaDB.

---

## Tech Stack

- Node.js
- Express.js
- MariaDB
- mysql2 (connection pooling)
- dotenv
- MVC architecture

---

## Project Structure

task-manager-api/
├── config/
├── controllers/
├── models/
├── routes/
├── server.js
├── package.json
└── .gitignore

---

## Setup Instructions

### 1. Clone Repository

```bash
git clone <repo-url>
cd task-manager-api
```

### 2. Install Dependencies

```bash
npm install
node server.js

### 3. Create .env File

DB_HOST=localhost
DB_USER=taskuser
DB_PASSWORD=taskpassword
DB_NAME=task_manager
PORT=5000

### 4. Start Server

node server.js

Server runs at:
http://localhost:5000

---

## Database Setup

CREATE DATABASE task_manager;

USE task_manager;

CREATE TABLE tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

---

## API Endpoints

GET /tasks

GET /tasks?completed=true

GET /tasks?page=1&limit=5

POST /tasks

PUT /tasks/:id

DELETE /tasks/:id

---

## Features

- MVC architecture
- Async/Await
- SQL filtering (WHERE clause)
- Pagination (LIMIT & OFFSET)
- Environment variable management
- Clean JSON responses
