import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

const adminNavItems = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/dashboard/books", label: "Books" },
  { to: "/admin/dashboard/orders", label: "Orders" },
  { to: "/admin/dashboard/users", label: "Users" },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-slate-950 px-5 py-6 text-white lg:block">
        <Link to="/admin/dashboard" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-amber-500 text-lg font-bold">
            B
          </span>
          <span>
            <span className="block text-xl font-bold">BookStore</span>
            <span className="block text-sm text-slate-400">Admin website</span>
          </span>
        </Link>

        <nav className="mt-10 space-y-2">
          {adminNavItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-amber-500 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute inset-x-5 bottom-6">
          <p className="text-sm text-slate-400">Signed in as</p>
          <p className="mt-1 font-semibold">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="mt-4 w-full rounded-lg border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-400 hover:text-amber-300"
            type="button"
          >
            Log out
          </button>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
                Admin control
              </p>
              <h1 className="text-2xl font-bold text-slate-900">
                Store management
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-amber-400 hover:text-amber-600"
              >
                User website
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600 lg:hidden"
                type="button"
              >
                Log out
              </button>
            </div>
          </div>
        </header>

        <main className="px-6 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
