# Product CRUD API

Express.js API using in-memory storage.

## Run
    npm install
    npm start

Server: http://localhost:3000

## Endpoints
| Method | URL | Action |
|---|---|---|
| POST | /products | Create a product |
| GET | /products | Get all products |
| GET | /products/:id | Get a product by ID |
| PUT | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |

## Example body
    { "name": "Phone", "price": 250, "description": "Android phone" }
