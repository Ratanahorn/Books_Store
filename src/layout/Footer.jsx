import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-white">BookStore</h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              A clean online bookstore for discovering practical, thoughtful,
              and beautifully selected reads.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/" className="transition hover:text-amber-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/books" className="transition hover:text-amber-300">
                  Browse Books
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-amber-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/service"
                  className="transition hover:text-amber-300"
                >
                  Service
                </Link>
              </li>
              <li>
                <Link
                  to="/information"
                  className="transition hover:text-amber-300"
                >
                  Information
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-amber-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white">Customer Service</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#faq" className="transition hover:text-amber-300">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#shipping" className="transition hover:text-amber-300">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#returns" className="transition hover:text-amber-300">
                  Returns
                </a>
              </li>
              <li>
                <a href="#terms" className="transition hover:text-amber-300">
                  Terms and Conditions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white">Contact Us</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>Email: info@bookstore.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Book Street, Reading City</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
          <p>&copy; {currentYear} BookStore. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="transition hover:text-amber-300">
              Privacy Policy
            </a>
            <a href="#terms" className="transition hover:text-amber-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
