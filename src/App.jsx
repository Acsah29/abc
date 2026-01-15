import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Reviews from "./pages/Reviews";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Main pages */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        
        {/* Nested route for product details and reviews */}
        <Route path="/products/:productId" element={<ProductDetails />}>
          <Route path="reviews" element={<Reviews />} />
        </Route>

        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />

        {/* Redirects for outdated URLs */}
        <Route path="/shop" element={<Navigate to="/products" replace />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}