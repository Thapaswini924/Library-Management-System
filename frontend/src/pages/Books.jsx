import { useEffect, useState } from "react";
import api from "../services/api";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    quantity: "",
    available_quantity: "",
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await api.get("/books");
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  const handleChange = (e) => {
    setNewBook({
      ...newBook,
      [e.target.name]: e.target.value,
    });
  };

  const addBook = async () => {
    try {
      await api.post("/books", newBook);

      alert("Book added successfully!");

      resetForm();
      fetchBooks();
    } catch (error) {
      console.error("Error adding book:", error);
    }
  };

  const editBook = (book) => {
    setEditingId(book.id);

    setNewBook({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      quantity: book.quantity,
      available_quantity: book.available_quantity,
    });
  };

  const updateBook = async () => {
    try {
      await api.put(`/books/${editingId}`, newBook);

      alert("Book updated successfully!");

      resetForm();
      fetchBooks();
    } catch (error) {
      console.error("Error updating book:", error);
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) {
      return;
    }

    try {
      await api.delete(`/books/${id}`);

      alert("Book deleted successfully!");

      fetchBooks();
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  const resetForm = () => {
    setEditingId(null);

    setNewBook({
      title: "",
      author: "",
      isbn: "",
      category: "",
      quantity: "",
      available_quantity: "",
    });
  };

  return (
    <div className="container mt-4">

      <h1 className="text-center mb-4">📚 Library Management System</h1>

      <div className="card shadow p-4 mb-4">

        <h3 className="mb-3">
          {editingId ? "Edit Book" : "Add New Book"}
        </h3>

        <div className="row">

          <div className="col-md-4 mb-3">
            <input
              type="text"
              className="form-control"
              name="title"
              placeholder="Title"
              value={newBook.title}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <input
              type="text"
              className="form-control"
              name="author"
              placeholder="Author"
              value={newBook.author}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <input
              type="text"
              className="form-control"
              name="isbn"
              placeholder="ISBN"
              value={newBook.isbn}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <input
              type="text"
              className="form-control"
              name="category"
              placeholder="Category"
              value={newBook.category}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <input
              type="number"
              className="form-control"
              name="quantity"
              placeholder="Quantity"
              value={newBook.quantity}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-4 mb-3">
            <input
              type="number"
              className="form-control"
              name="available_quantity"
              placeholder="Available Quantity"
              value={newBook.available_quantity}
              onChange={handleChange}
            />
          </div>

        </div>

        {editingId ? (
          <>
            <button
              className="btn btn-success me-2"
              onClick={updateBook}
            >
              Update Book
            </button>

            <button
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            className="btn btn-primary"
            onClick={addBook}
          >
            Add Book
          </button>
        )}

      </div>

      <div className="card shadow p-4">

        <div className="row mb-3">

          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by Title, Author, ISBN or Category"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>

        <div className="table-responsive">

          <table className="table table-bordered table-hover">

            <thead className="table-dark">

              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>ISBN</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Available</th>
                <th width="180">Actions</th>
              </tr>

            </thead>

            <tbody>

              {books
                .filter((book) =>
                  book.title.toLowerCase().includes(search.toLowerCase()) ||
                  book.author.toLowerCase().includes(search.toLowerCase()) ||
                  book.isbn.toLowerCase().includes(search.toLowerCase()) ||
                  book.category.toLowerCase().includes(search.toLowerCase())
                )
                .map((book) => (
                  <tr key={book.id}>
                    <td>{book.id}</td>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.isbn}</td>
                    <td>{book.category}</td>
                    <td>{book.quantity}</td>
                    <td>{book.available_quantity}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => editBook(book)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteBook(book.id)}
                      >
                        Delete
                      </button>

                    </td>
                  </tr>
                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Books;