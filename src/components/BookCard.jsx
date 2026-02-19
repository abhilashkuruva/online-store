import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const BookCard = ({ book }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />

      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p className="price">₹{book.price}</p>

      <button onClick={() => addToCart(book)}>
        Add to Cart
      </button>
    </div>
  );
};

export default BookCard;
