import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../hooks/useCart";

export default function BookCard({ book, onAdd, compact = false }) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const { addItem, items, updateQuantity } = useCart();
  const cartItem = items.find((item) => item.id === book.id);
  const isAdded = Boolean(cartItem);

  const handleAdd = () => {
    addItem(book);
    onAdd?.(book);
  };

  const handleAddClick = (event) => {
    event.preventDefault();
    handleAdd();
  };

  const decreaseQuantity = (event) => {
    event.preventDefault();
    updateQuantity(book.id, (cartItem?.quantity ?? 1) - 1);
  };

  const renderQuantityControls = () => (
    <div className="flex items-center overflow-hidden rounded-lg border border-slate-300">
      <button
        className="grid h-9 w-9 place-items-center text-lg font-bold text-slate-700 transition hover:bg-slate-100"
        onClick={decreaseQuantity}
        type="button"
      >
        -
      </button>
      <span className="grid h-9 min-w-10 place-items-center border-x border-slate-300 px-2 text-sm font-bold text-slate-900">
        {cartItem?.quantity ?? 0}
      </span>
      <button
        className="grid h-9 w-9 place-items-center text-lg font-bold text-slate-700 transition hover:bg-slate-100"
        onClick={handleAddClick}
        type="button"
      >
        +
      </button>
    </div>
  );

  return (
    <>
      <article className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <Link
          className="aspect-[3/4] overflow-hidden rounded-lg bg-slate-100 text-left"
          to={`/books/${book.id}`}
        >
          <img
            src={book.image}
            alt={book.title}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </Link>

        <div className="flex flex-1 flex-col pt-4">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-medium text-amber-600">{book.category}</span>
            {!compact && (
              <span className="text-slate-500">Rating {book.rating}</span>
            )}
          </div>

          <Link to={`/books/${book.id}`}>
            <h2 className="mt-2 min-h-14 text-lg font-bold text-slate-900 transition hover:text-amber-600">
            {book.title}
            </h2>
          </Link>
          <p className="text-sm text-slate-500">{book.author}</p>

          {!compact && (
            <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
              {book.description}
            </p>
          )}

          <div className="mt-auto pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-slate-900">
                {book.price}
              </span>
              {isAdded ? (
                renderQuantityControls()
              ) : (
                <button
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                  onClick={handleAddClick}
                  type="button"
                >
                  Add
                </button>
              )}
            </div>

            <button
              className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-amber-500 hover:text-amber-600"
              onClick={() => setIsDetailOpen(true)}
              type="button"
            >
              Detail
            </button>
          </div>
        </div>
      </article>

      {isDetailOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-8">
          <div className="max-h-full w-full max-w-3xl overflow-y-auto rounded-lg bg-white shadow-2xl">
            <div className="grid gap-0 md:grid-cols-[280px_1fr]">
              <div className="bg-slate-100 p-5">
                <img
                  src={book.image}
                  alt={book.title}
                  className="mx-auto aspect-[3/4] w-full max-w-64 rounded-lg object-cover shadow"
                />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-amber-600">
                      {book.category}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-slate-900">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-slate-500">by {book.author}</p>
                  </div>
                  <button
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                    onClick={() => setIsDetailOpen(false)}
                    type="button"
                  >
                    Close
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Price</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {book.price}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">Rating</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {book.rating}
                    </p>
                  </div>
                </div>

                <p className="mt-6 leading-7 text-slate-600">
                  {book.description}
                </p>

                <div className="mt-6">
                  {isAdded ? (
                    <div className="flex items-center justify-between gap-4 rounded-lg bg-slate-100 p-3">
                      <span className="text-sm font-semibold text-slate-700">
                        Quantity
                      </span>
                      {renderQuantityControls()}
                    </div>
                  ) : (
                    <button
                      className="w-full rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
                      onClick={handleAdd}
                      type="button"
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
