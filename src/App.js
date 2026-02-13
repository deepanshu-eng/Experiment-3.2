import { useState } from "react";
import BookItem from "./components/BookItem";
import "./App.css";

function App() {
  const [books, setBooks] = useState([
    { title: "The Great Gatsby", author: "S. Scott Fitzgerald" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  function addBook() {
    if (title.trim() === "" || author.trim() === "") return;

    setBooks([...books, { title, author }]);
    setTitle("");
    setAuthor("");
  }

  function removeBook(index) {
    setBooks(books.filter((_, i) => i !== index));
  }

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Library Management System</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="add-row">
          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <button onClick={addBook}>Add Book</button>
        </div>
      </div>

      <div className="book-list">
        {filteredBooks.map((book, index) => (
          <BookItem
            key={index}
            title={book.title}
            author={book.author}
            onRemove={() => removeBook(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
