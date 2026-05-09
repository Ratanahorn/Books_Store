import { useMemo, useState } from "react";
import BookCard from "../components/books/BookCard";
import { useCart } from "../hooks/useCart";
import { useBooks } from "../hooks/useBooks";

export default function Book() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { itemCount } = useCart();
  const { books, categories } = useBooks();

  const filteredBooks = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return books.filter((book) => {
      const matchesCategory =
        activeCategory === "All" || book.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        book.title.toLowerCase().includes(normalizedSearch) ||
        book.author.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, books, searchTerm]);

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
                Browse books
              </p>
              <h1 className="mt-3 text-4xl md:text-5xl font-bold">
                Find your next useful read.
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-600">
                Explore popular books across productivity, finance, technology,
                and business.
              </p>
            </div>
            <div className="rounded-lg bg-slate-900 px-6 py-5 text-white">
              <p className="text-sm text-slate-300">Featured collection</p>
              <p className="mt-1 text-2xl font-bold">{books.length} books</p>
              <p className="mt-2 text-sm text-slate-300">
                Cart items: {itemCount}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "bg-amber-500 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
            <label className="w-full md:w-80">
              <span className="sr-only">Search books</span>
              <input
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by title or author"
                type="search"
                value={searchTerm}
              />
            </label>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center">
            <h2 className="text-xl font-bold text-slate-900">No books found</h2>
            <p className="mt-2 text-slate-500">
              Try a different category, title, or author.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
