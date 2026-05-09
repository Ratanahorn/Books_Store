const stats = [
  { value: "12k+", label: "Books curated" },
  { value: "4.8/5", label: "Reader rating" },
  { value: "48h", label: "Average delivery" },
];

const values = [
  {
    title: "Curated Quality",
    text: "Every title is selected for useful ideas, strong writing, and lasting reader value.",
  },
  {
    title: "Simple Discovery",
    text: "Clean categories and helpful recommendations make it easy to find the right book.",
  },
  {
    title: "Reader First",
    text: "We design every page around browsing, comparing, and buying without friction.",
  },
];

export default function About() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            About BookStore
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            A cleaner way to discover books worth your time.
          </h1>
          <p className="mt-5 text-lg text-slate-600 leading-8">
            BookStore brings together practical nonfiction, modern classics,
            business favorites, and creative reads in one calm browsing
            experience. Our goal is to help readers choose confidently.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <p className="text-2xl font-bold text-slate-900">
                  {item.value}
                </p>
                <p className="mt-1 text-sm text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80"
            alt="Library shelves filled with books"
            className="h-[420px] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-slate-950/75 p-6 text-white">
            <p className="text-sm uppercase tracking-wide text-amber-300">
              Built for readers
            </p>
            <p className="mt-2 text-xl font-semibold">
              Thoughtful collections, clear details, and fast shopping.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-slate-900">
              What makes us different
            </h2>
            <p className="mt-3 text-slate-600">
              We keep the store focused, organized, and useful so the books stay
              at the center of the experience.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-lg border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-3 text-slate-600 leading-7">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
