import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import SearchBar from "../components/SearchBar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusUpdate, setStatusUpdate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleView = (order) => {
    setSelectedOrder(order);
    setStatusUpdate(order.status);
  };

  const handleUpdateStatus = async () => {
    await axios
      .patch(
        `http://localhost:5000/api/orders/${selectedOrder._id}`,
        {
          status: statusUpdate,
          isPaid: selectedOrder.isPaid,
          paymentMethod: selectedOrder.paymentMethod,
        },
        {
          withCredentials: true,
        }
      )
      .then((res) => {
        setOrders((prev) =>
          prev.map((o) => (o._id === res.data._id ? res.data : o))
        );
        toast.success("Updated Successfully");
        window.location.reload();
        setSelectedOrder(null);
      })
      .catch((err) => {
        console.error("Failed to update order:", err);
      });
  };

  const filteredOrders = orders.filter((order) =>
    `${order.user?.name} ${order._id} ${order.shippingAddress?.address} ${order.status}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders", {
          withCredentials: true,
        });
        setOrders(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="sm:px-6 lg:px-8 py-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition"
      >
        ← Back
      </button>
      <h1 className="text-2xl font-bold text-gray-800">📦 Orders</h1>

      <div className="grid sm:grid-cols-3 gap-4 w-full">
        <div className="bg-green-100 text-green-800 border border-green-200 px-5 py-3 rounded-lg font-semibold shadow-sm">
          ✅ Delivered: ₹
          {orders
            .filter((order) => order.status === "Delivered")
            .reduce((total, order) => total + order.totalPrice, 0)
            .toLocaleString()}
        </div>
        <div className="bg-blue-100 text-blue-800 border border-blue-200 px-5 py-3 rounded-lg font-semibold shadow-sm">
          🚚 Shipped: ₹
          {orders
            .filter((order) => order.status === "Shipped")
            .reduce((total, order) => total + order.totalPrice, 0)
            .toLocaleString()}
        </div>
        <div className="bg-yellow-100 text-yellow-800 border border-yellow-200 px-5 py-3 rounded-lg font-semibold shadow-sm">
          ⏳ Processing: ₹
          {orders
            .filter((order) => order.status === "Processing")
            .reduce((total, order) => total + order.totalPrice, 0)
            .toLocaleString()}
        </div>
      </div>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="bg-white shadow overflow-x-auto">
        <table className="min-w-full text-sm border border-gray-200">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
            <tr>
              <th className="p-3 border">S.NO</th>
              <th className="p-3 border">Customer</th>
              <th className="p-3 border hidden md:table-cell">Items</th>
              <th className="p-3 border hidden md:table-cell">Amount</th>
              <th className="p-3 border hidden md:table-cell">Payment</th>
              <th className="p-3 border hidden md:table-cell">Date</th>
              <th className="p-3 border hidden lg:table-cell">Address</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-3 border text-gray-600">{index + 1}</td>
                  <td className="p-3 border">{order?.user?.name}</td>
                  <td className="p-3 border hidden md:table-cell text-center">
                    {order.orderItems?.length}
                  </td>
                  <td className="p-3 border hidden md:table-cell">
                    ₹{order.totalPrice}
                  </td>
                  <td className="p-3 border hidden md:table-cell">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.paymentMethod === "Cash on Delivery"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {order.paymentMethod}
                    </span>
                  </td>
                  <td className="p-3 border hidden md:table-cell">
                    {order.createdAt?.slice(0, 10)}
                  </td>
                  <td className="p-3 border hidden lg:table-cell text-gray-600">
                    {order.shippingAddress?.address}
                  </td>
                  <td className="p-3 border">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        order.status === "Processing"
                          ? "bg-yellow-100 text-yellow-800"
                          : order.status === "Shipped"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3 border text-center">
                    <button
                      onClick={() => handleView(order)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center py-6 text-gray-500">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-[90%] max-w-md relative h-[80vh] overflow-x-auto">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
              onClick={() => setSelectedOrder(null)}
            >
              <CloseIcon />
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              📝 Order Details
            </h2>
            <div className="space-y-2 text-gray-700 text-sm">
              <p>
                <strong>Order ID:</strong> {selectedOrder._id}
              </p>
              <p>
                <strong>Customer:</strong> {selectedOrder.user?.name}
              </p>
              <p>
                <strong>Phone:</strong> {selectedOrder.user?.phone || "N/A"}
              </p>
              <p>
                <strong>Address:</strong>{" "}
                {selectedOrder.shippingAddress?.address},{" "}
                {selectedOrder.shippingAddress?.city},{" "}
                {selectedOrder.shippingAddress?.postalCode},{" "}
                {selectedOrder.shippingAddress?.country}
              </p>
              <div>
                <strong>Items:</strong>
                <div className="mt-2 space-y-2">
                  {selectedOrder?.orderItems?.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 mb-2 border p-2 rounded"
                    >
                      <img
                        src={`http://localhost:5000${item?.product?.thumbnail}`}
                        alt={item.product.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div>
                        <p className="font-semibold">{item.product.title}</p>
                        <p>
                          ₹{item.product.price} × {item.quantity}
                        </p>
                        <p>Total: ₹{item.product.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p>
                <strong>Total Amount:</strong> ₹{selectedOrder?.totalPrice}
              </p>
              <p>
                <strong>Date:</strong> {selectedOrder.createdAt?.slice(0, 10)}
              </p>

              {/* Paid Dropdown */}
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-600">
                  Paid Status
                </label>
                <select
                  className="border w-full rounded px-3 py-2 mb-2"
                  value={selectedOrder.isPaid}
                  onChange={(e) =>
                    setSelectedOrder((prev) => ({
                      ...prev,
                      isPaid: e.target.value === "true",
                    }))
                  }
                >
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>

              {/* Method Dropdown */}
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-600">
                  Payment Method
                </label>
                <select
                  className="border w-full rounded px-3 py-2 mb-2"
                  value={selectedOrder.paymentMethod}
                  onChange={(e) =>
                    setSelectedOrder((prev) => ({
                      ...prev,
                      paymentMethod: e.target.value,
                    }))
                  }
                >
                  <option value="Cash on Delivery">Cash</option>
                  <option value="Card">Card</option>
                  <option value="UPI">UPI</option>
                  <option value="Net Banking">Net Banking</option>
                </select>
              </div>

              {/* Status Dropdown */}
              <div>
                <label className="block text-sm font-medium mb-1 text-gray-600">
                  Order Status
                </label>
                <select
                  className="border w-full rounded px-3 py-2"
                  value={statusUpdate}
                  onChange={(e) => setStatusUpdate(e.target.value)}
                >
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>

              <button
                onClick={handleUpdateStatus}
                className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
