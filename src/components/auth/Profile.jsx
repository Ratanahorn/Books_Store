import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

const profileActions = [
  "View saved books",
  "Check recent orders",
  "Update account details",
];

export default function Profile() {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn) {
    return (
      <div className="bg-slate-50 px-6 py-20 text-slate-900">
        <section className="max-w-3xl mx-auto rounded-lg border border-slate-200 bg-white p-8 text-center shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Profile
          </p>
          <h1 className="mt-3 text-3xl font-bold">Please log in first.</h1>
          <p className="mt-3 text-slate-600">
            Your profile appears here after you sign in to BookStore.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-amber-600"
          >
            Go to login
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
          <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid h-20 w-20 place-items-center rounded-lg bg-slate-900 text-3xl font-bold text-white">
              {user.name?.charAt(0).toUpperCase() || "R"}
            </div>
            <h1 className="mt-5 text-3xl font-bold">{user.name}</h1>
            <p className="mt-2 text-slate-500">{user.email}</p>
            <p className="mt-3 inline-block rounded-lg bg-amber-100 px-3 py-1 text-sm font-semibold capitalize text-amber-700">
              {user.role || "user"} account
            </p>
            <Link
              to="/books"
              className="mt-6 block rounded-lg bg-amber-500 px-5 py-3 text-center font-semibold text-white transition hover:bg-amber-600"
            >
              Browse books
            </Link>
          </aside>

          <div className="space-y-6">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
                {user.role === "admin" ? "Admin profile" : "Reader profile"}
              </p>
              <h2 className="mt-3 text-4xl font-bold">
                Welcome back, {user.name}.
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Keep track of your BookStore account, saved reads, and shopping
                activity from this page.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {profileActions.map((action) => (
                <article
                  key={action}
                  className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-bold text-slate-900">{action}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Available from your account dashboard.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
