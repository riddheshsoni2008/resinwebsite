import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./components/Home";
import Products from "./components/products";
import cart from "./components/cart";
import Navbaar from "./components/navbar.jsx";

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <>

      <Navbaar cartItems={cartItems} />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={<Home cartItems={cartItems} setCartItems={setCartItems} />}
        />

        {/* PRODUCT PAGE */}
        <Route
          path="/product"
          element={
            <Products cartItems={cartItems} setCartItems={setCartItems} />
          }
        />

        
        <Route
          path="/cart"
          element={<cart cartItems={cartItems} setCartItems={setCartItems} />}
        />

        {/* CATEGORY ROUTES (OPTIONAL) */}
        <Route path="/mobile" element={<Products />} />
        <Route path="/laptop" element={<Products />} />
        <Route path="/headphone" element={<Products />} />
        <Route path="/accessories" element={<Products />} />

        {/* 404 PAGE */}
        <Route
          path="*"
          element={
            <h1 className="text-center mt-20 text-3xl">
              404 - Page Not Found 🚫
            </h1>
          }
        />
      </Routes>
    </>
  );
}

export default App;
