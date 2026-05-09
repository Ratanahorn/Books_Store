import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

const adminStats = [
  { label: "Orders today", value: "128" },
  { label: "Pending reviews", value: "34" },
  { label: "Low stock", value: "12" },
];

export default function Admin() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");

    login({
      name: "Admin",
      email,
      role: "admin",
    });
    navigate("/admin/dashboard");
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="max-w-7xl mx-auto grid min-h-[calc(100vh-88px)] items-center gap-10 px-6 py-14 lg:grid-cols-[1fr_460px]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Admin access
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
            Manage books, orders, and customer activity from one place.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Sign in to review store performance, update inventory, and keep the
            BookStore catalog running smoothly.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {adminStats.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-3xl font-bold text-slate-900">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-lg shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80"
              alt="Admin desk with books and reports"
              className="h-72 w-full object-cover"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-slate-900 text-lg font-bold text-white">
              B
            </span>
            <span>
              <span className="block text-xl font-bold text-slate-900">
                BookStore
              </span>
              <span className="block text-sm text-slate-500">
                Admin portal
              </span>
            </span>
          </Link>

          <div className="mt-8">
            <h2 className="text-3xl font-bold text-slate-900">Admin login</h2>
            <p className="mt-2 text-slate-500">
              Use your staff credentials to continue.
            </p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Staff email
              </span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                name="email"
                placeholder="admin@bookstore.com"
                type="email"
                autoComplete="email"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Password
              </span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                name="password"
                placeholder="Enter admin password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Access code
              </span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                name="accessCode"
                placeholder="6-digit code"
                type="text"
                inputMode="numeric"
              />
            </label>

            <button
              className="w-full rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2"
              type="submit"
            >
              Open dashboard
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Reader account?{" "}
            <Link
              to="/users"
              className="font-semibold text-amber-600 transition hover:text-amber-700"
            >
              Go to user login
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
