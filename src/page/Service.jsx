const services = [
  {
    title: "Book Recommendations",
    text: "Tell us what you enjoy and we will point you toward books that match your goals and reading style.",
  },
  {
    title: "Fast Delivery",
    text: "Orders are prepared quickly with clear delivery updates from checkout to arrival.",
  },
  {
    title: "Gift Packaging",
    text: "Choose clean gift wrapping and a short note for birthdays, graduations, and special events.",
  },
  {
    title: "Easy Returns",
    text: "Return eligible books with a simple support process and clear instructions.",
  },
];

const steps = [
  "Choose your books",
  "Confirm delivery details",
  "Track your order",
  "Enjoy your reading",
];

export default function Service() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Our service
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Helpful bookstore service from browsing to delivery.
          </h1>
          <p className="mt-5 text-lg text-slate-600 leading-8">
            We keep the buying experience simple with useful recommendations,
            reliable delivery, gift options, and support when you need it.
          </p>
        </div>

        <div className="overflow-hidden rounded-lg shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1200&q=80"
            alt="A person preparing books for delivery"
            className="h-[420px] w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-lg border border-slate-200 bg-slate-50 p-6"
              >
                <h2 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h2>
                <p className="mt-3 text-slate-600 leading-7">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
        <div className="mt-8 grid md:grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-lg bg-slate-900 p-5 text-white"
            >
              <p className="text-sm font-semibold text-amber-300">
                Step {index + 1}
              </p>
              <p className="mt-2 text-lg font-bold">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
