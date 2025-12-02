import { Routes, Route } from "react-router-dom";
import AdminLayout from "./Layouts/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import AddProducts from "./pages/AddProducts";
import TotalSales from "./pages/TotalSales";

const AdminApp = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/users" element={<Users />} />
        <Route path="/totalSales" element={<TotalSales />} />
        <Route path="/products/new" element={<AddProducts />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminApp;
