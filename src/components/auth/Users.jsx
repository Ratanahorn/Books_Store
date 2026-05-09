import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

const benefits = [
  "Save favorite titles",
  "Track recent orders",
  "Get reading recommendations",
];

export default function Users() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");

    login({
      name: email?.toString().split("@")[0] || "Reader",
      email,
      role: "user",
    });
    navigate("/profile");
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="max-w-7xl mx-auto grid min-h-[calc(100vh-88px)] items-center gap-10 px-6 py-14 lg:grid-cols-[460px_1fr]">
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
                Reader account
              </span>
            </span>
          </Link>

          <div className="mt-8">
            <h1 className="text-3xl font-bold text-slate-900">User login</h1>
            <p className="mt-2 text-slate-500">
              Continue to your saved books and order history.
            </p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Email address
              </span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                name="email"
                placeholder="reader@example.com"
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
                placeholder="Enter your password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>

            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-2 text-slate-600">
                <input
                  className="h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-400"
                  type="checkbox"
                />
                Remember me
              </label>
              <a
                href="#forgot-password"
                className="font-semibold text-amber-600 transition hover:text-amber-700"
              >
                Forgot password?
              </a>
            </div>

            <button
              className="w-full rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2"
              type="submit"
            >
              Sign in
            </button>
          </form>

          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-600">
            Need staff access?{" "}
            <Link
              to="/admin"
              className="font-semibold text-amber-600 transition hover:text-amber-700"
            >
              Open admin page
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Reader space
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
            Pick up where you left off.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Your BookStore account keeps your favorite books, personal details,
            and orders ready whenever you return.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-lg border border-slate-200 bg-white p-5 font-semibold text-slate-700 shadow-sm"
              >
                {benefit}
              </li>
            ))}
          </ul>

          <div className="mt-10 overflow-hidden rounded-lg shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1200&q=80"
              alt="Open book on a reading table"
              className="h-72 w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
