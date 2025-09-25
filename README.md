# Books API - REST API with Node.js and Express
A simple REST API to manage a list of books using Node.js and Express. This project demonstrates CRUD operations (Create, Read, Update, Delete) with in-memory storage.

# Features:
  - GET /books   - Retrieve all books
  - GET /books/:id   - Retrieve a specific book by ID
  - POST /books   - Add a new book
  - PUT /books/:id   - Update an existing book
  - DELETE /books/:id   - Delete a book
  - In  -memory storage (no database required)
  - Comprehensive error handling
  - Input validation
  - Professional API responses with status codes

# Condition: Before running this project, make sure you have the following installed:
  - [Node.js](https://nodejs.org/) (version 14.0.0 or higher)
  - [npm](https://www.npmjs.com/) (comes with Node.js)
  - [Postman](https://www.postman.com/) (for testing APIs)

# Running the Server
1. Start the server
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

2. The server will start on port 3000
   ```
   🚀 Books API Server is running on port 3000
   📚 Access the API at: http://localhost:3000
   ```

# API Endpoints
1. Get All Books
  - Method: GET
  - URL: `http://localhost:3000/books`
  - Description: Retrieves all books from the collection
Example Response: json
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "To Kill a Mockingbird",
      "author": "Harper Lee"
    }
  ],
  "count": 1
}

2. Get Book by ID
  - Method: GET
  - URL: `http://localhost:3000/books/:id`
  - Description: Retrieves a specific book by its ID
Example: `GET http://localhost:3000/books/1`

 3. Create New Book
  - Method: POST
  - URL: `http://localhost:3000/books`
  - Content-Type: application/json
  - Body:
```json
{
  "title": "The Catcher in the Rye",
  "author": "J.D. Salinger"
}

4. Update Book
  - Method: PUT
  - URL: `http://localhost:3000/books/:id`
  - Content-Type: application/json
  - Body:
    ```json
      {
        "title": "Updated Book Title",
        "author": "Updated Author Name"
      }

5. Delete Book
  - Method: DELETE
  - URL: `http://localhost:3000/books/:id`

Example: `DELETE http://localhost:3000/books/1`

# Testing with Postman

1. Open Postman
2. Import the following requests:

GET All Books
  - Method: GET
  - URL: `http://localhost:3000/books`

POST New Book
  - Method: POST
  - URL: `http://localhost:3000/books`
  - Headers: `Content-Type: application/json`
  - Body (raw JSON):
    ```json
      {
        "title": "New Book Title",
        "author": "Author Name"
      }

PUT Update Book
  - Method: PUT
  - URL: `http://localhost:3000/books/1`
  - Headers: `Content-Type: application/json`
  - Body (raw JSON):
```json
{
  "title": "Updated Title",
  "author": "Updated Author"
}

DELETE Book
  - Method: DELETE
  - URL: `http://localhost:3000/books/1`

# Project Structure

books-api/
   server.js          # Main server file with all API endpoints
   package.json       # Project dependencies and scripts
   README.md         # Project documentation


# Key Concepts Demonstrated
- REST API: Representational State Transfer principles
- Express.js: Web framework for Node.js
- HTTP Methods: GET, POST, PUT, DELETE
- JSON Handling: Parsing and returning JSON data
- Middleware: Express middleware for JSON parsing
- CRUD Operations: Create, Read, Update, Delete
- Error Handling: Comprehensive error responses
- Status Codes: Proper HTTP status codes (200, 201, 400, 404, 500)

🚨 Error Handling: The API includes comprehensive error handling:
- 400 Bad Request: Invalid input data
- 404 Not Found: Book or route not found  
- 500 Internal Server Error: Unexpected server errors

🔧 Troubleshooting
Port Already in Use-
If port 3000 is already in use, change the PORT variable in server.js:
```javascript
const PORT = 3001; // or any other available port
```

Module Not Found
Make sure to run `npm install` to install dependencies.

# Notes
- This project uses in-memory storage, so data will be lost when the server restarts

# Author

Kriti
- Computer Science and Engineering Student
- Web Development Enthusiast
