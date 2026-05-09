import { useState } from "react";
import { useBooks } from "../../hooks/useBooks";

const emptyForm = {
  title: "",
  author: "",
  category: "",
  price: "",
  rating: "",
  image: "",
  description: "",
  stock: "", // Added stock field
};

export default function AdminBooks() {
  const { addBook, books, deleteBook, updateBook } = useBooks();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const isEditing = editingId !== null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextBook = {
      ...form,
      price: form.price.startsWith("$") ? form.price : `$${form.price}`,
      stock: Number(form.stock), // Ensure stock is a number
    };

    if (isEditing) {
      updateBook(editingId, nextBook);
    } else {
      addBook(nextBook);
    }

    resetForm();
  };

  const handleEdit = (book) => {
    setEditingId(book.id);
    setForm(book);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <section className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">
          {isEditing ? "Update book" : "Add new book"}
        </h2>
        <p className="mt-1 text-slate-500">
          This catalog is shared with the user book cards.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <input
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            name="title"
            onChange={handleChange}
            placeholder="Book title"
            required
            value={form.title}
          />
          <input
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            name="author"
            onChange={handleChange}
            placeholder="Author"
            required
            value={form.author}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              name="category"
              onChange={handleChange}
              placeholder="Category"
              required
              value={form.category}
            />
            <input
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              name="rating"
              onChange={handleChange}
              placeholder="Rating"
              required
              value={form.rating}
            />
            <input
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
              name="stock"
              onChange={handleChange}
              placeholder="Stock"
              type="number"
              required
              value={form.stock}
            />
          </div>
          <input
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            name="price"
            onChange={handleChange}
            placeholder="Price, example 16.99"
            required
            value={form.price}
          />
          <input
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            name="image"
            onChange={handleChange}
            placeholder="Book image URL"
            required
            value={form.image}
          />
          <textarea
            className="min-h-28 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
            name="description"
            onChange={handleChange}
            placeholder="Book description"
            required
            value={form.description}
          />

          <div className="flex gap-3">
            <button
              className="flex-1 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
              type="submit"
            >
              {isEditing ? "Save Update" : "Add Book"}
            </button>
            {isEditing && (
              <button
                className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                onClick={resetForm}
                type="button"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Manage books</h2>
            <p className="mt-1 text-slate-500">
              Add, update, and delete catalog books.
            </p>
          </div>
          <span className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
            {books.length} books
          </span>
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Book</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Stock</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {books.map((book) => (
                <tr key={book.id}>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={book.image}
                        alt={book.title}
                        className="h-16 w-12 rounded-md object-cover"
                      />
                      <div>
                        <p className="font-bold text-slate-900">
                          {book.title}
                        </p>
                        <p className="text-slate-500">{book.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-600">
                    {book.category}
                  </td>
                  <td className="px-4 py-4 font-semibold text-slate-900">
                    {book.price}
                  </td>
                  <td className="px-4 py-4 text-slate-600">
                    {book.stock}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-3">
                      <button
                        className="font-semibold text-amber-600 hover:text-amber-700"
                        onClick={() => handleEdit(book)}
                        type="button"
                      >
                        Edit
                      </button>
                      <button
                        className="font-semibold text-red-600 hover:text-red-700"
                        onClick={() => deleteBook(book.id)}
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
