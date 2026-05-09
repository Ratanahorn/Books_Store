import { adminOrders } from "../../data/adminData";
import { useBooks } from "../../hooks/useBooks";

const tasks = [
  "Approve pending book reviews",
  "Update low-stock inventory",
  "Prepare today shipping list",
];

export default function AdminDashboard() {
  const { books } = useBooks();
  const storedUser = localStorage.getItem("user");
  const currentUser = storedUser ? JSON.parse(storedUser) : null;

  // Calculate Stats
  const totalSale = adminOrders.reduce((sum, order) => {
    const numericPrice = parseFloat(order.total.replace(/[$,]/g, ""));
    return sum + numericPrice;
  }, 0);

  const stockOut = adminOrders.reduce(
    (sum, order) => sum + (order.itemCount || 0),
    0,
  );
  const stockIn = books.reduce((sum, book) => sum + (book.stock || 0), 0); // Sum of actual stock
  const totalPurchase = books.reduce(
    (sum, book) =>
      sum + book.stock * parseFloat(book.price.replace(/[$,]/g, "")) * 0.7,
    0,
  ); // Assuming purchase cost is 70% of sale price

  const stats = [
    { label: "Stock In", value: stockIn.toLocaleString() },
    { label: "Stock Out", value: stockOut.toLocaleString() },
    { label: "Total Sale", value: `$${totalSale.toLocaleString()}` },
    { label: "Total Purchase", value: `$${totalPurchase.toLocaleString()}` },
  ];

  // Chart Data: Aggregating sales by date
  const salesByDate = adminOrders.reduce((acc, order) => {
    const date = order.date;
    const amount = parseFloat(order.total.replace(/[$,]/g, ""));
    acc[date] = (acc[date] || 0) + amount;
    return acc;
  }, {});

  const sortedSalesData = Object.entries(salesByDate)
    .sort((a, b) => new Date(a[0]) - new Date(b[0]))
    .slice(-7); // Last 7 days with sales

  const maxSaleValue = Math.max(...sortedSalesData.map((d) => d[1]), 100);

  // Line Chart Helper: Generate SVG points
  const generateLinePoints = () => {
    if (sortedSalesData.length < 2) return "";
    const width = 400;
    const height = 150;
    return sortedSalesData
      .map(([_, val], i) => {
        const x = (i / (sortedSalesData.length - 1)) * width;
        const y = height - (val / maxSaleValue) * height;
        return `${x},${y}`;
      })
      .join(" ");
  };

  return (
    <div className="space-y-6">
      {currentUser && (
        <header className="flex items-center gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
          <img
            src={currentUser.profile_image}
            alt={currentUser.username}
            className="h-12 w-12 rounded-full border border-slate-300"
          />
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Welcome, {currentUser.username}
            </h1>
            <p className="text-sm text-slate-500">{currentUser.email}</p>
          </div>
        </header>
      )}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <article
            key={item.label}
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-semibold text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {item.value}
            </p>
          </article>
        ))}
      </section>

      {/* Charts Section */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Trend - Line Chart */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Revenue Trend</h2>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
              +12.5% vs last week
            </span>
          </div>
          <div className="mt-8 h-48 w-full">
            {sortedSalesData.length > 0 ? (
              <svg
                viewBox="0 0 400 150"
                className="h-full w-full overflow-visible"
              >
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Grid Lines */}
                <line
                  x1="0"
                  y1="0"
                  x2="400"
                  y2="0"
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="75"
                  x2="400"
                  y2="75"
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="150"
                  x2="400"
                  y2="150"
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />

                {/* Area under line */}
                <polyline
                  points={`0,150 ${generateLinePoints()} 400,150`}
                  fill="url(#lineGradient)"
                />
                {/* Main Path */}
                <polyline
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={generateLinePoints()}
                />
              </svg>
            ) : (
              <div className="flex h-full items-center justify-center text-slate-400 text-sm italic">
                Not enough order data to display trends
              </div>
            )}
          </div>
        </div>

        {/* Inventory Analytics - Bar Chart */}
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Inventory Balance
          </h2>
          <div className="mt-8 flex items-end justify-around h-40 gap-4">
            <div className="flex flex-col items-center gap-2 w-full">
              <div
                className="w-full bg-slate-900 rounded-t-md transition-all duration-500"
                style={{
                  height: `${Math.min((stockIn / (stockIn + stockOut || 1)) * 100, 100)}%`,
                }}
              />
              <span className="text-xs font-bold text-slate-500">In</span>
            </div>
            <div className="flex flex-col items-center gap-2 w-full">
              <div
                className="w-full bg-amber-500 rounded-t-md transition-all duration-500"
                style={{
                  height: `${Math.min((stockOut / (stockIn + stockOut || 1)) * 100, 100)}%`,
                }}
              />
              <span className="text-xs font-bold text-slate-500">Out</span>
            </div>
            <div className="flex flex-col items-center gap-2 w-full">
              <div
                className="w-full bg-emerald-500 rounded-t-md transition-all duration-500"
                style={{ height: "85%" }}
              />
              <span className="text-xs font-bold text-slate-500">Target</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500 text-center">
            Comparison of units received vs units sold
          </p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Store overview</h2>
          <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Area</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-4 font-semibold">Catalog</td>
                  <td className="px-4 py-4 text-emerald-600">Healthy</td>
                  <td className="px-4 py-4 text-slate-500">12 updates</td>
                </tr>
                <tr>
                  <td className="px-4 py-4 font-semibold">Orders</td>
                  <td
                    className={`px-4 py-4 ${adminOrders.length > 0 ? "text-amber-600" : "text-slate-400"}`}
                  >
                    {adminOrders.length > 0 ? "Needs review" : "No orders"}
                  </td>
                  <td className="px-4 py-4 text-slate-500">
                    {adminOrders.length} total
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-4 font-semibold">Customers</td>
                  <td className="px-4 py-4 text-emerald-600">Active</td>
                  <td className="px-4 py-4 text-slate-500">86 new</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Today tasks</h2>
          <ul className="mt-5 space-y-3">
            {tasks.map((task) => (
              <li
                key={task}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
              >
                {task}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </div>
  );
}
