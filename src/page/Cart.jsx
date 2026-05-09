import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { adminOrders } from "../data/adminData";
import { useBooks } from "../hooks/useBooks"; // Import useBooks hook

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function Cart() {
  const { clearCart, itemCount, items, removeItem, subtotal, updateQuantity } =
    useCart();
  const { updateBookStock } = useBooks(); // Access updateBookStock from useBooks
  const [isPaying, setIsPaying] = useState(false);

  const shipping = itemCount > 0 ? 2.5 : 0;
  const total = subtotal + shipping;

  const handlePayment = async (event) => {
    event.preventDefault();
    setIsPaying(true);

    const formData = new FormData(event.target);
    const newOrder = {
      id: `#${Math.floor(Math.random() * 9000) + 1000}`,
      customer: formData.get("cardHolder") || "Guest Customer",
      email: formData.get("email") || "guest@example.com",
      total: formatPrice(total),
      status: "Paid",
      payment: "Paid by card",
      date: new Date().toISOString().split("T")[0],
      books: items.map((item) => item.title),
      itemCount: itemCount,
    };

    // Decrement stock for each item in the order
    items.forEach((item) => {
      updateBookStock(item.id, item.quantity);
    });

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    adminOrders.push(newOrder);
    // Persist to localStorage
    localStorage.setItem("adminOrders", JSON.stringify(adminOrders));

    setIsPaying(false);
    clearCart();
    alert("Payment submitted successfully. Thank you for your order.");
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Shopping cart
          </p>
          <h1 className="mt-3 text-4xl font-bold">Review and payment</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Check your selected books, update quantities, and complete the demo
            payment form.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1fr_380px]">
        <div>
          {items.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white px-6 py-14 text-center">
              <h2 className="text-2xl font-bold">Your cart is empty</h2>
              <p className="mt-2 text-slate-500">
                Add books first, then come back here to pay.
              </p>
              <Link
                to="/books"
                className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
              >
                Browse Books
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[96px_1fr_auto]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-[3/4] w-24 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-amber-600">
                      {item.category}
                    </p>
                    <h2 className="mt-1 text-lg font-bold">{item.title}</h2>
                    <p className="text-sm text-slate-500">by {item.author}</p>
                    <button
                      className="mt-3 text-sm font-semibold text-red-600 transition hover:text-red-700"
                      onClick={() => removeItem(item.id)}
                      type="button"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <p className="text-lg font-bold">{item.price}</p>
                    <div className="flex items-center overflow-hidden rounded-lg border border-slate-300">
                      <button
                        className="grid h-10 w-10 place-items-center text-lg font-bold text-slate-700 transition hover:bg-slate-100"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        type="button"
                      >
                        -
                      </button>
                      <span className="grid h-10 min-w-12 place-items-center border-x border-slate-300 px-3 text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        className="grid h-10 w-10 place-items-center text-lg font-bold text-slate-700 transition hover:bg-slate-100"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        type="button"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Order summary</h2>
          <div className="mt-5 space-y-3 border-b border-slate-200 pb-5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Items</span>
              <span className="font-semibold">{itemCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Shipping</span>
              <span className="font-semibold">{formatPrice(shipping)}</span>
            </div>
          </div>
          <div className="mt-5 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handlePayment}>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Card holder
              </span>
              <input
                name="cardHolder"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                placeholder="Name on card"
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Email address
              </span>
              <input
                name="email"
                type="email"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Card number
              </span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                inputMode="numeric"
                placeholder="4242 4242 4242 4242"
                required
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Expiry
                </span>
                <input
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                  placeholder="MM/YY"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  CVC
                </span>
                <input
                  className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                  inputMode="numeric"
                  placeholder="123"
                  required
                />
              </label>
            </div>
            <button
              className="flex w-full items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-slate-300"
              disabled={items.length === 0 || isPaying}
              type="submit"
            >
              {isPaying ? (
                <>
                  <svg
                    className="mr-2 h-4 w-4 animate-spin text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Processing...
                </>
              ) : (
                `Pay ${formatPrice(total)}`
              )}
            </button>
          </form>
        </aside>
      </section>
    </div>
  );
}
