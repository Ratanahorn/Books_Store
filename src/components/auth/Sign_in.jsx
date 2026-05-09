import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

const accountPerks = [
  "Build your personal reading list",
  "Save delivery details for faster checkout",
  "Follow new releases from favorite authors",
];

export default function SignIn() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = formData.get("firstName")?.toString() || "Reader";
    const lastName = formData.get("lastName")?.toString() || "";
    const email = formData.get("email");

    login({
      name: `${firstName} ${lastName}`.trim(),
      email,
      role: "user",
    });
    navigate("/profile");
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="max-w-7xl mx-auto grid min-h-[calc(100vh-88px)] items-center gap-10 px-6 py-14 lg:grid-cols-[1fr_500px]">
        <div className="hidden lg:block">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Create account
          </p>
          <h1 className="mt-3 max-w-2xl text-5xl font-bold leading-tight">
            Join BookStore and keep every great read within reach.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Sign up to save favorite titles, track orders, and make every visit
            feel a little more personal.
          </p>

          <ul className="mt-8 space-y-3">
            {accountPerks.map((perk) => (
              <li
                key={perk}
                className="rounded-lg border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-700 shadow-sm"
              >
                {perk}
              </li>
            ))}
          </ul>

          <div className="mt-10 overflow-hidden rounded-lg shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1200&q=80"
              alt="Reader holding an open book"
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
                New reader account
              </span>
            </span>
          </Link>

          <div className="mt-8">
            <h2 className="text-3xl font-bold text-slate-900">Sign up</h2>
            <p className="mt-2 text-slate-500">
              Create your account in a few simple steps.
            </p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  First name
                </span>
                <input
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                  name="firstName"
                  placeholder="Alex"
                  type="text"
                  autoComplete="given-name"
                  required
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Last name
                </span>
                <input
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                  name="lastName"
                  placeholder="Morgan"
                  type="text"
                  autoComplete="family-name"
                  required
                />
              </label>
            </div>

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
                placeholder="Create a password"
                type="password"
                autoComplete="new-password"
                required
              />
            </label>

            <label className="inline-flex items-start gap-3 text-sm leading-6 text-slate-600">
              <input
                className="mt-1 h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-400"
                type="checkbox"
                required
              />
              <span>
                I agree to BookStore updates, order notices, and account
                messages.
              </span>
            </label>

            <button
              className="w-full rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2"
              type="submit"
            >
              Create account
            </button>
          </form>

          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-amber-600 transition hover:text-amber-700"
            >
              Log in
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
