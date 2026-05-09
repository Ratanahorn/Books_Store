import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/books", label: "Books" },
  { to: "/service", label: "Service" },
  { to: "/information", label: "Information" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, logout, user } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-amber-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-900 text-lg font-bold text-white">
            B
          </span>
          <span>
            <span className="block text-xl font-bold text-slate-900">
              BookStore
            </span>
            <span className="hidden text-sm text-slate-500 sm:block">
              Premium book collections
            </span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-amber-100 text-amber-700"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <ul className="hidden lg:flex items-center gap-3">
          <li>
            <Link
              to="/cart"
              className="relative rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-amber-500 hover:text-amber-600"
            >
              Cart
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-amber-500 px-1.5 text-xs font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </li>
          {isLoggedIn ? (
            <>
              <li>
                <button
                  onClick={handleLogout}
                  className="text-sm font-semibold text-slate-700 transition hover:text-amber-600"
                  type="button"
                >
                  Log out
                </button>
              </li>
              <li>
                <Link
                  to={user?.role === "admin" ? "/admin/dashboard" : "/profile"}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                >
                  {user?.role === "admin" ? "Admin" : "Profile"}
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/login"
                  className="text-sm font-semibold text-slate-700 transition hover:text-amber-600"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                >
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>

        <button
          onClick={() => setIsMenuOpen((open) => !open)}
          className="lg:hidden flex flex-col gap-1.5 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-300"
          aria-label="Toggle menu"
          type="button"
        >
          <span
            className={`h-0.5 w-6 rounded bg-slate-900 transition-all ${
              isMenuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded bg-slate-900 transition-all ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded bg-slate-900 transition-all ${
              isMenuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <ul className="flex flex-col px-4 py-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 font-semibold transition ${
                      isActive
                        ? "bg-amber-100 text-amber-700"
                        : "text-slate-700 hover:bg-slate-100"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/cart"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-4 py-3 font-semibold transition ${
                    isActive
                      ? "bg-amber-100 text-amber-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                <span>Cart</span>
                <span className="rounded-full bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                  {itemCount}
                </span>
              </NavLink>
            </li>
            {isLoggedIn ? (
              <>
                <li className="mt-2 border-t border-slate-200 pt-2">
                  <button
                    onClick={handleLogout}
                    className="block w-full rounded-lg px-4 py-3 text-left font-semibold text-slate-700 hover:bg-slate-100"
                    type="button"
                  >
                    Log out
                  </button>
                </li>
                <li>
                  <Link
                    to={
                      user?.role === "admin" ? "/admin/dashboard" : "/profile"
                    }
                    onClick={closeMenu}
                    className="mt-2 block rounded-lg bg-slate-900 px-4 py-3 text-center font-semibold text-white"
                  >
                    {user?.role === "admin" ? "Admin" : "Profile"}
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="mt-2 border-t border-slate-200 pt-2">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="block rounded-lg px-4 py-3 font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/signup"
                    onClick={closeMenu}
                    className="mt-2 block rounded-lg bg-slate-900 px-4 py-3 text-center font-semibold text-white"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
