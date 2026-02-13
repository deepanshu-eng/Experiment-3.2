import "./BookItem.css";

function BookItem({ title, author, onRemove }) {
  return (
    <div className="book-item">
      <div>
        <h3>{title}</h3>
        <p>by {author}</p>
      </div>

      <button className="remove-btn" onClick={onRemove}>
        Remove
      </button>
    </div>
  );
}

export default BookItem;
