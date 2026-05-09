export const defaultBooks = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Productivity",
    price: "$16.99",
    rating: "4.9",
    image: "https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
    description:
      "A practical guide to building better habits through small, consistent improvements.",
  },
  {
    id: 2,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    price: "$18.00",
    rating: "4.8",
    image: "https://images-na.ssl-images-amazon.com/images/I/81JJ7fyyKyS.jpg",
    description:
      "A focused look at how to protect attention and produce meaningful work in a distracted world.",
  },
  {
    id: 3,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    price: "$14.50",
    rating: "4.9",
    image: "https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg",
    description:
      "Short lessons about wealth, behavior, risk, and the emotional side of money decisions.",
  },
  {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    price: "$20.00",
    rating: "4.7",
    image: "https://images-na.ssl-images-amazon.com/images/I/41SH-SvWPxL.jpg",
    description:
      "A developer favorite about writing readable, maintainable, and thoughtful software.",
  },
  {
    id: 5,
    title: "Start With Why",
    author: "Simon Sinek",
    category: "Business",
    price: "$17.00",
    rating: "4.6",
    image: "https://images-na.ssl-images-amazon.com/images/I/71QUhm-AnIL.jpg",
    description:
      "A business and leadership book about communicating purpose before tactics.",
  },
  {
    id: 6,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Business",
    price: "$12.00",
    rating: "4.5",
    image: "https://images-na.ssl-images-amazon.com/images/I/71UypkUjStL.jpg",
    description:
      "A classic personal development book about ambition, persistence, and financial goals.",
  },
];

export const defaultCategories = [
  "All",
  ...Array.from(new Set(defaultBooks.map((book) => book.category))),
];
