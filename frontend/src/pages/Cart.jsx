import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  axios.defaults.withCredentials = true;
  const [cartItems, setCartItems] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [countdown, setCountdown] = useState(4);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (orderPlaced && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }

    if (orderPlaced && countdown === 0) {
      window.location.href = "/orders";
    }
  }, [orderPlaced, countdown]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/users/profile", {
          withCredentials: true,
        });
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch user", err);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/cart", {
          withCredentials: true,
        });
        setCartItems(res?.data || []);
      } catch (error) {
        console.error("Failed to load cart:", error);
      }
    };

    fetchCart();
  }, []);

  const updateQuantity = async (productId, delta) => {
    const updatedItems = cartItems.map((item) => {
      if (item.product._id === productId) {
        const newQty = Math.max(item.quantity + delta, 1);
        return { ...item, quantity: newQty };
      }
      return item;
    });

    setCartItems(updatedItems);

    try {
      await axios.patch(
        `http://localhost:5000/api/cart/update-quantity`,
        { productId, delta },
        { withCredentials: true }
      );
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const totalItems = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * (item.quantity || 1),
    0
  );

  const handleProceedToCheckout = async () => {
    if (
      !user ||
      !user.address ||
      !user.city ||
      !user.postalCode ||
      !user.country
    ) {
      toast.error("Please complete your profile before placing order.");
      navigate("/profile");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/orders",
        {
          orderItems: cartItems.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
          })),
          shippingAddress: {
            address: user.address,
            city: user.city,
            postalCode: user.postalCode,
            country: user.country,
          },
          paymentMethod: "Cash on Delivery",
          totalPrice: totalPrice,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Order placed:", res.data);
      setOrderPlaced(true);

      setCartItems([]);
      toast.success("Order placed successfully!");
    } catch (err) {
      console.error("Order failed:", err?.response?.data || err.message);
      toast.error(err?.response?.data?.message || "Failed to place order.");
    }
  };

  const handleOpenDialog = (productId) => {
    setSelectedProductId(productId);
    setOpenDialog(true);
  };

  const handleConfirmRemove = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/api/cart/${selectedProductId}`,
        {
          withCredentials: true,
        }
      );
      const updatedCart = cartItems.filter(
        (item) => item.product._id !== selectedProductId
      );
      setCartItems(updatedCart);
    } catch (err) {
      console.error("Failed to remove item:", err);
    } finally {
      handleCloseDialog();
    }
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedProductId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Your Cart</h1>

      {orderPlaced ? (
        <div className="text-center text-green-600 text-xl font-semibold">
          ✅ Order placed successfully! <br />
          Redirecting in <span className="font-bold">{countdown}</span>{" "}
          seconds...
        </div>
      ) : cartItems.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex relative flex-col sm:flex-row items-center gap-4 p-1 border border-[#848484b6] rounded-lg shadow-lg"
              >
                <img
                  src={`http://localhost:5000${item?.product.thumbnail}`}
                  alt={item.product.title}
                  className="w-full sm:w-40 h-40 object-cover rounded-t-lg sm:rounded"
                />
                <div className="flex-1 w-full px-2">
                  <h2 className="font-semibold text-lg">
                    {item.product.title}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {item.product.description}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.product._id, -1)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      −
                    </button>
                    <span className="px-3">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product._id, 1)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>

                  <p className="mt-1 text-indigo-600 font-semibold">
                    ₹{item.product.price} × {item.quantity || 1}
                  </p>
                  <div className="my-3">
                    <button
                      onClick={() => handleOpenDialog(item.product._id)}
                      className="inline-flex absolute top-3 right-3 items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-full transition"
                    >
                      <DeleteIcon fontSize="small" className="text-red-500" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-80 h-fit border rounded-lg shadow-md p-5 bg-gray-50">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              Order Summary
            </h2>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2">
                <span>Total</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleProceedToCheckout}
              className="mt-6 w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition text-sm font-medium"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Confirm Removal</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to remove this item from your cart?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Cancel
          </Button>
          <Button
            onClick={handleConfirmRemove}
            color="error"
            variant="contained"
          >
            Remove
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Cart;
