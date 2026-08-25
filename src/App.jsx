import { Route, Routes } from "react-router-dom";
import "./App.css";

import HomePage from "./pages/Home";
import AuthPage from "./pages/Auth";
import CheckoutPage from "./pages/Checkout";
import NavBar from "./components/NavBar";
import AuthProvider from "./context/AuthContext";

import ProductDeatils from "./pages/ProductDetails";
import { CartProvider } from "./context/CardContext";
import Orders from "./pages/Orders";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="p-2 md:p-4 space-y-8">
          <NavBar />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/productdetails/:id" element={<ProductDeatils />} />
          </Routes>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
