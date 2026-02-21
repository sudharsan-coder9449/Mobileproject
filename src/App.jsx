import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowLogin(true);
  };

  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {!isLoggedIn ? (
            <>
              <Route
                path="/"
                element={
                  showLogin ? (
                    <Login setIsLoggedIn={setIsLoggedIn} />
                  ) : (
                    <Register
                      setIsLoggedIn={setIsLoggedIn}
                      setShowLogin={setShowLogin}
                    />
                  )
                }
              />
              <Route
                path="/login"
                element={<Login setIsLoggedIn={setIsLoggedIn} />}
              />
              <Route
                path="/register"
                element={<Register setIsLoggedIn={setIsLoggedIn} setShowLogin={setShowLogin} />}
              />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home onLogout={handleLogout} />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;