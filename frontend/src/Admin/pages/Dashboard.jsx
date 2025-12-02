import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import GroupIcon from "@mui/icons-material/Group";
import InventoryIcon from "@mui/icons-material/Inventory";
import { toast } from "react-toastify";
import axios from "axios";

const Dashboard = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [productData, setProductData] = useState([]);
  const [totalSales, setTotalSeles] = useState([]);
  const [totalOrders, setTotalOrders] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
  };

  const handleCloseModal = () => setSelectedOrder(null);

  const fetchData = async () => {
    try {
      const [userData, products, TotalSales, totalOrders, recrntOrder] =
        await Promise.all([
          await axios.get("http://localhost:5000/api/users/getAllUsers"),
          await axios.get("http://localhost:5000/api/products"),
          await axios.get("http://localhost:5000/api/orders/total-sales"),
          await axios.get("http://localhost:5000/api/orders/total-orders"),
          await axios.get("http://localhost:5000/api/orders/recent"),
        ]);
      setAllUsers(userData?.data);
      setProductData(products?.data);
      setTotalSeles(TotalSales?.data?.totalSales);
      setTotalOrders(totalOrders?.data?.totalOrders);
      setRecentOrders(recrntOrder?.data);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const stats = [
    {
      title: "Total Sales",
      value: `${totalSales}`,
      icon: <AttachMoneyIcon className="text-green-500" />,
      to: "/admin/totalSales",
    },
    {
      title: "Orders",
      value: `${totalOrders}`,
      icon: <ShoppingCartIcon className="text-blue-500" />,
      to: "/admin/orders",
    },
    {
      title: "Users",
      value: `${allUsers.length}`,
      icon: <GroupIcon className="text-purple-500" />,
      to: "/admin/users",
    },
    {
      title: "Products",
      value: `${productData.length}`,
      icon: <InventoryIcon className="text-yellow-500" />,
      to: "/admin/products",
    },
  ];

  const getStatusBadge = (status) => {
    const base = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case "Delivered":
        return `${base} bg-green-100 text-green-600`;
      case "Processing":
        return `${base} bg-yellow-100 text-yellow-700`;
      case "Shipped":
        return `${base} bg-red-100 text-red-600`;
      default:
        return base;
    }
  };

  return (
    <div className="space-y-6 px-2 sm:px-6 lg:px-8 py-4">
      <h1 className="text-xl sm:text-3xl font-bold text-gray-800">
        📊 Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
        {stats.map((item) => (
          <Link
            to={item.to}
            key={item.title}
            className="bg-white p-2 sm:p-4 rounded-lg shadow flex flex-col sm:flex-row items-center justify-between hover:shadow-md transition hover:bg-gray-50"
          >
            <div className="flex flex-col items-start sm:items-start gap-1">
              <h2 className="text-xs sm:text-sm text-gray-500">{item.title}</h2>
              <p className="text-sm sm:text-lg font-semibold">{item.value}</p>
            </div>
            <div className="text-xl sm:text-3xl mt-1 sm:mt-0">{item.icon}</div>
          </Link>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white p-3 sm:p-6 rounded-lg shadow">
        <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 sm:mb-4">
          🧾 Recent Orders
        </h2>

        {/* Table || Model */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs sm:text-sm text-left border border-gray-200">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                <th className="py-2 px-3 border">ID</th>
                <th className="py-2 px-3 border">Customer</th>
                <th className="py-2 px-3 border hidden sm:table-cell">
                  Amount
                </th>{" "}
                {/* 👈 hidden on mobile */}
                <th className="py-2 px-3 border">Status</th>
                <th className="py-2 px-3 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.slice(0, 10).map((order, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-50 text-gray-700 whitespace-nowrap"
                >
                  <td className="py-2 px-3 border">{index + 1}</td>
                  <td className="py-2 px-3 border">{order.user.name}</td>
                  {/* 👈 hidden on mobile */}
                  <td className="py-2 px-3 border hidden sm:table-cell">
                    ₹{order.totalPrice}
                  </td>{" "}
                  <td className="py-2 px-3 border">
                    <span className={getStatusBadge(order.status)}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-2 px-3 border">
                    <button
                      onClick={() => handleViewOrder(order)}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Model */}
          {selectedOrder && (
            <div className="fixed inset-0 z-50 backdrop-blur-sm bg-black/20 flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-lg p-6 max-w-xl w-[90%]">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold">Order Details</h3>
                  <button
                    onClick={handleCloseModal}
                    className="text-red-500 text-lg"
                  >
                    ×
                  </button>
                </div>

                <p>
                  <strong>Customer:</strong> {selectedOrder.user?.name}
                </p>
                <p>
                  <strong>Phone:</strong> {selectedOrder.user?.phone || "N/A"}
                </p>
                <p>
                  <strong>Email:</strong> {selectedOrder.user?.email}
                </p>
                <p>
                  <strong>Total:</strong> ₹{selectedOrder.totalPrice}
                </p>
                <p>
                  <strong>Status:</strong> {selectedOrder.status}
                </p>
                <p>
                  <strong>Payment:</strong>{" "}
                  {selectedOrder.isPaid ? "Paid" : "Not Paid"}
                </p>
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>

                <div className="mt-4">
                  <h4 className="font-semibold">Items:</h4>
                  <ul className="list-disc pl-5">
                    {selectedOrder.orderItems.map((item, idx) => (
                      <li key={idx}>
                        {item.product?.title || "Unknown Product"} ×{" "}
                        {item.quantity}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold">Shipping Address:</h4>
                  <p>
                    {selectedOrder.shippingAddress.address},{" "}
                    {selectedOrder.shippingAddress.city}
                  </p>
                  <p>
                    {selectedOrder.shippingAddress.postalCode},{" "}
                    {selectedOrder.shippingAddress.country}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
