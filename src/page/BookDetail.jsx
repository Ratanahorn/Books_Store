import { Link, useParams } from "react-router-dom";
import BookCard from "../components/books/BookCard";
import { useCart } from "../hooks/useCart";
import { useBooks } from "../hooks/useBooks";

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function BookDetail() {
  const { id } = useParams();
  const { books } = useBooks();
  const book = books.find((item) => item.id === Number(id));
  const { addItem, items, updateQuantity } = useCart();

  if (!book) {
    return (
      <div className="bg-slate-50 px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Book not found</h1>
        <Link
          to="/books"
          className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
        >
          Browse Books
        </Link>
      </div>
    );
  }

  const cartItem = items.find((item) => item.id === book.id);
  const quantity = cartItem?.quantity ?? 0;
  const recommendedBooks = books
    .filter((item) => item.category === book.category && item.id !== book.id)
    .slice(0, 3);

  const decreaseQuantity = () => {
    updateQuantity(book.id, quantity - 1);
  };

  const handleBuyNow = () => {
    if (quantity === 0) {
      addItem(book);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[360px_1fr]">
          <div className="rounded-lg bg-slate-100 p-5">
            <img
              src={book.image}
              alt={book.title}
              className="mx-auto aspect-[3/4] w-full max-w-80 rounded-lg object-cover shadow-lg"
            />
          </div>

          <div className="flex flex-col justify-center">
            <Link
              to="/books"
              className="text-sm font-semibold text-amber-600 transition hover:text-amber-700"
            >
              Back to books
            </Link>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-amber-600">
              {book.category}
            </p>
            <h1 className="mt-3 text-4xl font-bold md:text-5xl">
              {book.title}
            </h1>
            <p className="mt-3 text-lg text-slate-500">by {book.author}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                Rating {book.rating}
              </span>
              <span className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                In stock
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {book.description}
            </p>

            <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-500">Price</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {book.price}
                  </p>
                </div>

                {quantity > 0 ? (
                  <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white">
                    <button
                      className="grid h-12 w-12 place-items-center text-xl font-bold text-slate-700 transition hover:bg-slate-100"
                      onClick={decreaseQuantity}
                      type="button"
                    >
                      -
                    </button>
                    <span className="grid h-12 min-w-14 place-items-center border-x border-slate-300 px-4 font-bold">
                      {quantity}
                    </span>
                    <button
                      className="grid h-12 w-12 place-items-center text-xl font-bold text-slate-700 transition hover:bg-slate-100"
                      onClick={() => addItem(book)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
                    onClick={() => addItem(book)}
                    type="button"
                  >
                    Add to Cart
                  </button>
                )}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link
                  to="/cart"
                  onClick={handleBuyNow}
                  className="rounded-lg bg-amber-500 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-amber-600"
                >
                  Buy Now
                </Link>
                <p className="rounded-lg bg-white px-5 py-3 text-center text-sm font-semibold text-slate-600">
                  Total:{" "}
                  {formatPrice(
                    Number(book.price.replace("$", "")) * Math.max(quantity, 1)
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {recommendedBooks.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-12">
          <h2 className="text-2xl font-bold">More like this</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedBooks.map((item) => (
              <BookCard key={item.id} book={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
