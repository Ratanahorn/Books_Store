import { useEffect, useMemo, useState } from "react";
import { defaultBooks } from "../data/books";
import { BookContext } from "./BookContext";

export function BookProvider({ children }) {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("bookstoreBooks");
    return savedBooks ? JSON.parse(savedBooks) : defaultBooks;
  });

  useEffect(() => {
    localStorage.setItem("bookstoreBooks", JSON.stringify(books));
  }, [books]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(books.map((book) => book.category)))],
    [books]
  );

  const addBook = (book) => {
    setBooks((currentBooks) => [
      ...currentBooks,
      {
        ...book,
        id: Date.now(),
      },
    ]);
  };

  const updateBook = (bookId, nextBook) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId ? { ...nextBook, id: bookId } : book
      )
    );
  };

  const deleteBook = (bookId) => {
    setBooks((currentBooks) =>
      currentBooks.filter((book) => book.id !== bookId)
    );
  };

  const value = {
    addBook,
    books,
    categories,
    deleteBook,
    updateBook,
  };

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
}
