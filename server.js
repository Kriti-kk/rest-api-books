const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON requests
app.use(express.json());

// In-memory storage for books
let books = [
    { id: 1, title: "To Kill a Mockingbird", author: "Harper Lee" },
    { id: 2, title: "1984", author: "George Orwell" },
    { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald" }
];

// Helper function to get the next available ID
const getNextId = () => {
    const maxId = books.length > 0 ? Math.max(...books.map(book => book.id)) : 0;
    return maxId + 1;
};

// GET /books - Retrieve all books
app.get('/books', (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'Books retrieved successfully',
            data: books,
            count: books.length
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// GET /books/:id - Retrieve a specific book by ID
app.get('/books/:id', (req, res) => {
    try {
        const bookId = parseInt(req.params.id);

        if (isNaN(bookId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID. ID must be a number.'
            });
        }

        const book = books.find(b => b.id === bookId);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Book retrieved successfully',
            data: book
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
    try {
        const { title, author } = req.body;

        // Validation
        if (!title || !author) {
            return res.status(400).json({
                success: false,
                message: 'Both title and author are required'
            });
        }

        if (typeof title !== 'string' || typeof author !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Title and author must be strings'
            });
        }

        if (title.trim().length === 0 || author.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Title and author cannot be empty'
            });
        }

        // Create new book
        const newBook = {
            id: getNextId(),
            title: title.trim(),
            author: author.trim()
        };

        books.push(newBook);

        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: newBook
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// PUT /books/:id - Update an existing book
app.put('/books/:id', (req, res) => {
    try {
        const bookId = parseInt(req.params.id);
        const { title, author } = req.body;

        if (isNaN(bookId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID. ID must be a number.'
            });
        }

        const bookIndex = books.findIndex(b => b.id === bookId);

        if (bookIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        // Validation
        if (!title || !author) {
            return res.status(400).json({
                success: false,
                message: 'Both title and author are required'
            });
        }

        if (typeof title !== 'string' || typeof author !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Title and author must be strings'
            });
        }

        if (title.trim().length === 0 || author.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Title and author cannot be empty'
            });
        }

        // Update the book
        books[bookIndex] = {
            ...books[bookIndex],
            title: title.trim(),
            author: author.trim()
        };

        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: books[bookIndex]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
    try {
        const bookId = parseInt(req.params.id);

        if (isNaN(bookId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID. ID must be a number.'
            });
        }

        const bookIndex = books.findIndex(b => b.id === bookId);

        if (bookIndex === -1) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }

        const deletedBook = books.splice(bookIndex, 1)[0];

        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: deletedBook
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// Error handling middleware for undefined routes
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`\n🚀 Books API Server is running on port ${PORT}`);
    console.log(`📚 Access the API at: http://localhost:${PORT}`);
    console.log(`\n📋 Available endpoints:`);
    console.log(`   GET    /books      - Get all books`);
    console.log(`   GET    /books/:id  - Get a specific book`);
    console.log(`   POST   /books      - Create a new book`);
    console.log(`   PUT    /books/:id  - Update a book`);
    console.log(`   DELETE /books/:id  - Delete a book`);
    console.log(`\n🛠️  Use Postman or curl to test the endpoints`);
});

module.exports = app;