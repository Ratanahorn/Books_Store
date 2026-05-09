import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    // In a real app, you would call your API here to send the reset email
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-white rounded-lg border border-slate-200 p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">Forgot Password</h1>
          <p className="mt-3 text-slate-600">
            Enter your email address and we'll send you a link to reset your
            password.
          </p>
        </div>

        {submitted ? (
          <div className="mt-8 text-center animate-in fade-in zoom-in duration-300">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <svg
                className="h-8 w-8 text-emerald-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <h2 className="mt-6 text-xl font-bold text-slate-900">
              Check your email
            </h2>
            <p className="mt-2 text-slate-600">
              We've sent a password reset link to your email address. Please
              check your inbox and spam folder.
            </p>
            <Link
              to="/login"
              className="mt-8 inline-block w-full rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
            >
              Back to login
            </Link>
          </div>
        ) : (
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Email address
              </span>
              <input
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                placeholder="you@example.com"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600 shadow-md active:scale-[0.98]"
            >
              Send Reset Link
            </button>

            <div className="text-center">
              <Link
                to="/login"
                className="text-sm font-semibold text-amber-600 transition hover:text-amber-700"
              >
                Back to login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
