const contactMethods = [
  {
    title: "Email",
    value: "info@bookstore.com",
    note: "For orders, support, and general questions.",
  },
  {
    title: "Phone",
    value: "+1 (555) 123-4567",
    note: "Monday to Friday, 9:00 AM - 6:00 PM.",
  },
  {
    title: "Visit",
    value: "123 Book Street",
    note: "Reading City, RC 12345.",
  },
];

export default function Contact() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Contact us
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Have a question about a book or order?
          </h1>
          <p className="mt-5 text-lg text-slate-600 leading-8">
            Send us a message and our team will help with recommendations,
            delivery questions, returns, or account support.
          </p>

          <div className="mt-10 grid gap-4">
            {contactMethods.map((method) => (
              <article
                key={method.title}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  {method.title}
                </p>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {method.value}
                </h2>
                <p className="mt-2 text-slate-600">{method.note}</p>
              </article>
            ))}
          </div>
        </div>

        <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                First name
              </span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                placeholder="Your first name"
                type="text"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">
                Last name
              </span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                placeholder="Your last name"
                type="text"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="text-sm font-semibold text-slate-700">Email</span>
            <input
              className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              placeholder="you@example.com"
              type="email"
            />
          </label>

          <label className="mt-5 block">
            <span className="text-sm font-semibold text-slate-700">Subject</span>
            <select className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200">
              <option>Book recommendation</option>
              <option>Order support</option>
              <option>Return request</option>
              <option>Other question</option>
            </select>
          </label>

          <label className="mt-5 block">
            <span className="text-sm font-semibold text-slate-700">Message</span>
            <textarea
              className="mt-2 min-h-36 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              placeholder="Write your message"
            />
          </label>

          <button
            className="mt-6 w-full rounded-lg bg-amber-500 px-5 py-3 font-semibold text-white transition hover:bg-amber-600"
            type="button"
          >
            Send Message
          </button>
        </form>
      </section>

      <section className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1400&q=80"
              alt="Open book on a desk"
              className="h-72 w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
