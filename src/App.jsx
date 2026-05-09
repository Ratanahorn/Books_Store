import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider.jsx";
import { BookProvider } from "./context/BookProvider.jsx";
import { CartProvider } from "./context/CartProvider.jsx";
import router from "./routes/AppRoute.jsx";

function App() {
  return (
    <AuthProvider>
      <BookProvider>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </BookProvider>
    </AuthProvider>
  );
}

export default App;
