const infoBlocks = [
  {
    title: "Shipping",
    text: "Standard delivery usually arrives within 2 to 5 business days after your order is processed.",
  },
  {
    title: "Payment",
    text: "We support secure card payments and clear order confirmation after checkout.",
  },
  {
    title: "Returns",
    text: "Books can be returned in original condition within the return period shown at checkout.",
  },
  {
    title: "Support",
    text: "Our support team can help with product questions, orders, and account issues.",
  },
];

const faqs = [
  {
    question: "Can I track my order?",
    answer: "Yes. After checkout, you receive an order update with tracking information when available.",
  },
  {
    question: "Do you offer gift orders?",
    answer: "Yes. You can request gift packaging and include a short note with selected orders.",
  },
  {
    question: "How do I choose the right book?",
    answer: "Start with a category, compare ratings and authors, or contact us for a recommendation.",
  },
];

export default function Information() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-[1fr_420px] gap-12 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
              Store information
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
              Everything you need to shop with confidence.
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-8">
              Find quick details about shipping, payment, returns, and support
              before you place an order.
            </p>
          </div>
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.LgiVAMIFw7t6A2_zGIJUsQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Books arranged on a wooden table"
            className="h-80 w-full rounded-lg object-cover shadow-xl"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoBlocks.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <h2 className="text-xl font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-3 text-slate-600 leading-7">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">
            Common questions
          </h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50">
            {faqs.map((faq) => (
              <article key={faq.question} className="p-6">
                <h3 className="text-lg font-bold text-slate-900">
                  {faq.question}
                </h3>
                <p className="mt-2 text-slate-600 leading-7">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
