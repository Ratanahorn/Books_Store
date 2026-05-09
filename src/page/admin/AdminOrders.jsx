import { adminOrders } from "../../data/adminData";
import { useBooks } from "../../hooks/useBooks";

export default function AdminOrders() {
  const { books } = useBooks();

  const findBook = (title) => books.find((book) => book.title === title);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">All orders</h2>
          <p className="mt-1 text-slate-500">
            Review customer purchases, payment status, and ordered books.
          </p>
        </div>
        <span className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
          {adminOrders.length} orders
        </span>
      </div>

      <div className="mt-6 grid gap-4">
        {adminOrders.map((order) => (
          <article
            key={order.id}
            className="rounded-lg border border-slate-200 bg-slate-50 p-5"
          >
            <div className="grid gap-4 lg:grid-cols-[120px_1fr_140px_140px]">
              <p className="font-bold text-slate-900">{order.id}</p>
              <div>
                <p className="font-semibold text-slate-900">
                  {order.customer}
                </p>
                <p className="text-sm text-slate-500">{order.email}</p>
                <p className="mt-1 text-sm text-slate-500">{order.date}</p>
              </div>
              <p className="font-bold text-slate-900">{order.total}</p>
              <div>
                <p className="font-semibold text-amber-600">{order.status}</p>
                <p className="text-sm text-slate-500">{order.payment}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {order.books.map((title) => {
                const book = findBook(title);

                return (
                  <div
                    key={title}
                    className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm"
                  >
                    {book && (
                      <img
                        src={book.image}
                        alt={book.title}
                        className="h-14 w-10 rounded object-cover"
                      />
                    )}
                    <span className="text-sm font-semibold text-slate-700">
                      {title}
                    </span>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
