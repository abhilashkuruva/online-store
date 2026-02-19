import React, { useState } from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Programming", "Finance", "Self Help", "Productivity"];

  const filteredBooks = books.filter((book) => {
    return (
      (category === "All" || book.category === category) &&
      book.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="container">
      <SearchBar search={search} setSearch={setSearch} />

      <div className="filter">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={category === c ? "active" : ""}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="book-grid">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Home;
