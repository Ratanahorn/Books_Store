import { Link } from "react-router-dom";
import BookCard from "../components/books/BookCard";
import { useBooks } from "../hooks/useBooks";

export default function Home() {
  const { books } = useBooks();
  const featuredBooks = books.slice(0, 4);

  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Discover Your Next <span className="text-orange-500">Great Read</span>
          </h1>

          <p className="text-gray-500 mt-4 text-lg">
            Explore thousands of books from different categories and authors.
          </p>

          <Link
            to="/books"
            className="mt-6 inline-block bg-orange-500 text-white px-6 py-3 rounded-xl shadow hover:bg-orange-600 transition"
          >
            Browse Books
          </Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
          alt="books"
          className="rounded-2xl shadow-lg"
        />
      </section>

      {/* FEATURED BOOKS */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-semibold text-gray-800 mb-8">
          Featured Books
        </h2>

        {/* YOUR CUSTOM GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} compact />
          ))}
        </div>
      </section>

    </div>
  );
}
