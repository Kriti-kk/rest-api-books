__**Books API Testing Results**__

Project: Task 3 - REST API to Manage Books  
Testing Date: September 25, 2025  
Testing Tool: Postman  
Server: http://localhost:3000  
Status: All Tests PASSED

Test Summary

| Endpoint      | Method | Status | Response Time | Result                |
| `/books`      | GET    | PASS   | ~5ms          | Returns all books     |
| `/books/:id`  | GET    | PASS   | ~3ms          | Returns specific book |
| `/books`      | POST   | PASS   | ~8ms          | Creates new book      |
| `/books/:id`  | PUT    | PASS   | ~6ms          | Updates existing book |
| `/books/:id`  | DELETE | PASS   | ~4ms          | Deletes book          |

Overall Result: 5/5 Tests PASSED (100% Success Rate)

Detailed Test Results

### 1. GET `/books` — Retrieve All Books

Request:  
- Method: GET  
- URL: http://localhost:3000/books  
- Headers: None required

Response:  
- Status Code: 200 OK  
- Content-Type: application/json  
- Response Time: ~5ms

<details>
<summary>Response Body</summary>
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": [
    { "id": 1, "title": "To Kill a Mockingbird", "author": "Harper Lee" },
    { "id": 2, "title": "1984", "author": "George Orwell" },
    { "id": 3, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald" }
  ],
  "count": 3
}
</details>

Test Result: Successfully retrieved 3 initial books

### 2. GET `/books/:id` — Retrieve Specific Book

Request:  
- Method: GET  
- URL: http://localhost:3000/books/1  
- Headers: None required

Response:  
- Status Code: 200 OK  
- Content-Type: application/json  
- Response Time: ~3ms

<details>
<summary>Response Body</summary>
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": {
    "id": 1,
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee"
  }
}
</details>

Test Result: Successfully retrieved specific book by ID

### 3. POST `/books` — Create New Book

Request:  
- Method: POST  
- URL: http://localhost:3000/books  
- Headers: Content-Type: application/json  
- Body:
{
  "title": "The Alchemist",
  "author": "Paulo Coelho"
}

Response:  
- Status Code: 201 Created  
- Content-Type: application/json  
- Response Time: ~8ms

<details>
<summary>Response Body</summary>
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 4,
    "title": "The Alchemist",
    "author": "Paulo Coelho"
  }
}
</details>

Test Result: Successfully created new book with auto-generated ID

### 4. PUT `/books/:id` — Update

4. PUT `/books/:id` — Update Existing Book

Request:  
- Method: PUT  
- URL: http://localhost:3000/books/4  
- Headers: Content-Type: application/json  
- Body:
{
  "title": "The Alchemist - Updated",
  "author": "Paulo Coelho - Updated"
}

Response:  
- Status Code: 200 OK  
- Content-Type: application/json  
- Response Time: ~6ms

<details>
<summary>Response Body</summary>
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": 4,
    "title": "The Alchemist - Updated",
    "author": "Paulo Coelho - Updated"
  }
}
</details>

Test Result: Successfully updated existing book