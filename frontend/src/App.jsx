// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import ContactUs from "./pages/ContactUs";
import LoginRegister from "./pages/LoginRegister";
import AdminApp from "./Admin/AdminApp";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
      <ToastContainer
        position="top-right"
        toastClassName={({ type }) =>
          type === "success"
            ? "bg-green-600 text-white flex p-2 rounded px-4"
            : type === "error"
            ? "bg-red-600 text-white flex p-2 rounded px-4"
            : "bg-gray-800 text-white flex p-2 rounded px-4"
        }
        style={{ marginTop: "10px", transform: "translateX(-10px)" }}
        autoClose={1000}
        closeButton={false}
        hideProgressBar={true}
        newestOnTop={false}
        pauseOnHover={true}
        icon={false}
      />
    </>
  );
}

export default App;
