export const adminUsers = [
  {
    id: 1,
    name: "Sokha Rin",
    email: "sokha@example.com",
    phone: "+855 12 345 678",
    role: "Customer",
    orders: 8,
    status: "Active",
  },
  {
    id: 2,
    name: "Dara Kim",
    email: "dara@example.com",
    phone: "+855 77 240 810",
    role: "Customer",
    orders: 3,
    status: "Active",
  },
  {
    id: 3,
    name: "Mina Lee",
    email: "mina@example.com",
    phone: "+855 88 102 222",
    role: "Customer",
    orders: 12,
    status: "VIP",
  },
  {
    id: 4,
    name: "Admin BookStore",
    email: "admin@bookstore.com",
    phone: "+855 10 900 900",
    role: "Admin",
    orders: 0,
    status: "Staff",
  },
];

// Load orders from localStorage if they exist, otherwise start with an empty array
const savedOrders = localStorage.getItem("adminOrders");
export const adminOrders = savedOrders ? JSON.parse(savedOrders) : [];
