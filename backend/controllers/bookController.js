const db = require("../config/db");

// Get all books
const getBooks = (req, res) => {
    const sql = "SELECT * FROM books";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

// Add a new book
const addBook = (req, res) => {
    const { title, author, isbn, category, quantity, available_quantity } = req.body;

    const sql = `
        INSERT INTO books (title, author, isbn, category, quantity, available_quantity)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [title, author, isbn, category, quantity, available_quantity],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: "Book added successfully",
                id: result.insertId
            });
        }
    );
};

// Update a book
const updateBook = (req, res) => {
    const { id } = req.params;
    const { title, author, isbn, category, quantity, available_quantity } = req.body;

    const sql = `
        UPDATE books
        SET title = ?, author = ?, isbn = ?, category = ?, quantity = ?, available_quantity = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [title, author, isbn, category, quantity, available_quantity, id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Book not found"
                });
            }

            res.json({
                message: "Book updated successfully"
            });
        }
    );
};

// Delete a book
const deleteBook = (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM books WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.json({
            message: "Book deleted successfully"
        });
    });
};

module.exports = {
    getBooks,
    addBook,
    updateBook,
    deleteBook
};