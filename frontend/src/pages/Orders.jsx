import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("ownData"));
        const userId = user?._id;

        if (!userId) {
          console.error("User not found in localStorage");
          return;
        }

        const res = await axios.get(
          `http://localhost:5000/api/orders/${userId}`,
          { withCredentials: true }
        );
        setOrders(res.data);
      } catch (error) {
        console.error("Failed to fetch user orders:", error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-6 text-sm text-gray-500 flex items-center gap-2">
        <Link to="/" className="text-indigo-600 hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-800">{"Orders"}</span>
      </div>
      <h1 className="text-2xl font-bold mb-6 text-gray-800">🧾 My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600 text-lg text-center">
          You haven’t placed any orders yet.
        </p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border p-4 rounded-lg shadow-sm bg-white"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold text-gray-700">
                  Order #{order._id}
                </h2>
                <span className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="space-y-3">
                {order.orderItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 border-b pb-2"
                  >
                    <img
                      src={`http://localhost:5000${item.product.thumbnail}`}
                      alt={item.product.title}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h3 className="font-medium text-gray-800">
                        {item.product.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        ₹{item.product.price} × {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between items-center">
                <span
                  className={`text-sm font-semibold px-2 py-1 rounded-full ${
                    order.status === "Processing"
                      ? "bg-yellow-100 text-yellow-800"
                      : order.status === "Shipped"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {order.status}
                </span>

                <div className="text-right font-semibold text-indigo-600">
                  Total: ₹{order.totalPrice.toFixed(2)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
