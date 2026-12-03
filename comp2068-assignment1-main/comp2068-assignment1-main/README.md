# Books REST API

## Overview

This project provides a REST API for managing book records. It was developed for COMP 2068 Assignment 1 using Node.js, Express.js, TypeScript, Mongoose, and MongoDB Atlas.

## Features

- Create a book
- Retrieve all books
- Retrieve a book by ID
- Update a book
- Delete a book

## Technologies

- Node.js
- Express.js
- TypeScript
- Mongoose
- MongoDB Atlas
- Swagger / OpenAPI

## Installation

1. Install Node.js.
2. Clone this repository.
3. Run `npm install`.
4. Create a `.env` file using the required environment variables.
5. Configure your MongoDB Atlas connection.

## Environment Variables

- `PORT`: Port used by the server.
- `MONGODB_URI`: MongoDB Atlas connection string.

Do not commit your real `.env` file or database credentials.

## Running Locally

Run `npm run dev` to start the development server.

Run `npm run build` to compile TypeScript.

Run `npm start` to start the compiled application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Create a book |
| GET | `/api/books` | List all books |
| GET | `/api/books/:id` | Retrieve a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

## API Documentation

Local Swagger UI: `http://localhost:3000/api-docs`

Deployed Swagger UI: Add your actual deployed URL followed by `/api-docs`.

## Deployment

Add the actual Render URL after deploying and testing the API.
