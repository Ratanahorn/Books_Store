import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

export default function LogIn() {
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
      <section className="max-w-7xl mx-auto grid min-h-[calc(100vh-88px)] items-center gap-10 px-6 py-14 lg:grid-cols-[1fr_460px]">
        <div className="hidden lg:block">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Welcome back
          </p>
          <h1 className="mt-3 max-w-xl text-5xl font-bold leading-tight">
            Sign in and continue your reading journey.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
            Access saved books, review your orders, and keep your next reads
            close at hand.
          </p>

          <div className="mt-10 overflow-hidden rounded-lg shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80"
              alt="Bookshelves in a calm bookstore"
              className="h-80 w-full object-cover"
            />
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
          <div className="mb-8">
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
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900">Log in</h2>
            <p className="mt-2 text-slate-500">
              Enter your details to access your account.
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
                placeholder="you@example.com"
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
              Log in
            </button>
          </form>

          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-600">
            New to BookStore?{" "}
            <Link
              to="/signup"
              className="font-semibold text-amber-600 transition hover:text-amber-700"
            >
              Create an account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
