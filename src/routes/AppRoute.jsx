import { createBrowserRouter } from "react-router-dom";
import AdminLayout from "../layout/AdminLayout.jsx";
import Mainlayout from "../layout/Mainlayout";
import About from "../page/About.jsx";
import AdminBooks from "../page/admin/AdminBooks.jsx";
import AdminDashboard from "../page/admin/AdminDashboard.jsx";
import AdminOrders from "../page/admin/AdminOrders.jsx";
import AdminUsers from "../page/admin/AdminUsers.jsx";
import Book from "../page/Book.jsx";
import BookDetail from "../page/BookDetail.jsx";
import Cart from "../page/Cart.jsx";
import Contact from "../page/Contact.jsx";
import Home from "../page/Home.jsx";
import Information from "../page/Information.jsx";
import Service from "../page/Service.jsx";
import Admin from "../components/auth/Admin.jsx";
import LogIn from "../components/auth/Log_in.jsx";
import Profile from "../components/auth/Profile.jsx";
import ProtectedRoute from "../components/auth/ProtectedRoute.jsx";
import SignIn from "../components/auth/Sign_in.jsx";
import Users from "../components/auth/Users.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "books",
        element: <Book />,
      },
      {
        path: "books/:id",
        element: <BookDetail />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "service",
        element: <Service />,
      },
      {
        path: "information",
        element: <Information />,
      },
      {
        path: "login",
        element: <LogIn />,
      },
      {
        path: "signup",
        element: <SignIn />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "admin",
        element: <Admin />,
      },
      {
        path: "users",
        element: <Users />,
      },
    ],
  },
  {
    path: "/admin/dashboard",
    element: (
      <ProtectedRoute allowedRole="admin">
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <AdminDashboard />,
      },
      {
        path: "books",
        element: <AdminBooks />,
      },
      {
        path: "orders",
        element: <AdminOrders />,
      },
      {
        path: "users",
        element: <AdminUsers />,
      },
    ],
  },
]);

export default router;
