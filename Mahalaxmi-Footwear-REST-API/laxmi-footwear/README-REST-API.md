# Mahalaxmi Footwear – Express REST API

This project keeps the existing Laxmi Footwear website and adds a REST API for footwear products.

## 1. Install and run

Open a terminal in this folder and run:

```bash
npm install
npm start
```

The server runs at `http://localhost:3000`.

## 2. API routes

| Method | URL | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/1` | Get one product by ID |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/1` | Update a product |
| DELETE | `/api/products/1` | Delete a product |

## 3. Test with Postman

For POST and PUT, select **Body → raw → JSON** and use:

```json
{
  "name": "Running Shoes",
  "category": "Shoes",
  "size": 8,
  "price": 1499,
  "stock": 12
}
```

Example requests:

- `GET http://localhost:3000/api/products`
- `GET http://localhost:3000/api/products/1`
- `POST http://localhost:3000/api/products`
- `PUT http://localhost:3000/api/products/1`
- `DELETE http://localhost:3000/api/products/1`

## 4. Test with curl

Get all products:

```bash
curl http://localhost:3000/api/products
```

Add a product:

```bash
curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d "{\"name\":\"Running Shoes\",\"category\":\"Shoes\",\"size\":8,\"price\":1499,\"stock\":12}"
```

Update product 1:

```bash
curl -X PUT http://localhost:3000/api/products/1 -H "Content-Type: application/json" -d "{\"price\":1599,\"stock\":8}"
```

Delete product 1:

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## 5. HTTP status codes

- `200 OK` – successful GET, PUT or DELETE
- `201 Created` – product created successfully
- `400 Bad Request` – required data is missing or invalid
- `404 Not Found` – product ID or API route does not exist

## Important note

The product data is stored in an in-memory array for this assignment. It resets to the sample products whenever the server restarts. A database can be connected later for permanent storage.
