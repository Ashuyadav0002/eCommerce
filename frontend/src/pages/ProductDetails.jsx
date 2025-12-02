import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [showGoToCart, setShowGoToCart] = useState(false);

  useEffect(() => {
    const getAllProductsData = async () => {
      await axios
        .get(`http://localhost:5000/api/products/${id}`)
        .then((res) => {
          setProduct(res?.data);
        })
        .catch((err) => {
          console.log(err);
        });
    };

    getAllProductsData();
  }, []);

  const handleAddToCart = async () => {
    await axios
      .post(
        "http://localhost:5000/api/cart",
        {
          productId: product._id,
          quantity: 1,
        },
        {
          withCredentials: true,
        }
      )
      .then((res) => {
        console.log(res?.data?.cart);
        toast.success(`✅ ${res?.data?.message}!`);
        setShowGoToCart(true);
        navigate("/cart");
      })
      .catch((err) => {
        console.error("Add to cart failed", err);
      });
  };

  if (!product) {
    return <div className="text-center py-16 text-gray-600">Loading...</div>;
  }

  const {
    title,
    description,
    price,
    thumbnail,
    category,
    stock,
    rating,
    brand = "Generic",
    features = [
      "High durability",
      "Premium build quality",
      "Lightweight and compact",
    ],
    shipping = "Free Shipping within 5-7 days",
    returnPolicy = "10-day easy return",
  } = product;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 font-outfit">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-500 flex items-center gap-2">
        <Link to="/" className="text-indigo-600 hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link
          to="/products"
          className="text-indigo-600 hover:underline"
        >
          Products
        </Link>
        <span>/</span>
        <span className="text-gray-800">{category}</span>
      </div>

      {/* Product Card */}
      <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col lg:flex-row gap-10">
        {/* Image with badges */}
        <div className="lg:w-1/2 relative">
          <div className="bg-gray-100 rounded-xl overflow-hidden relative">
            <img
              src={`http://localhost:5000${thumbnail}`}
              alt={title}
              className="w-full h-[400px] object-cover transition duration-300 ease-in-out hover:scale-105"
            />
            {/* Rating Badge */}
            <div className="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 text-xs font-semibold rounded-full shadow-sm">
              ⭐ {rating}
            </div>
            {/* Stock Badge */}
            {stock <= 5 && stock > 0 && (
              <div
                className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full shadow-sm
             ${
               stock === 0
                 ? "bg-red-100 text-red-600"
                 : "bg-yellow-100 text-yellow-700"
             }`}
              >
                {stock === 0 ? "Out of stock" : `Only ${stock} left`}
              </div>
            )}
            {stock === 0 && (
              <div className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full shadow-sm bg-red-100 text-red-600">
                Out of stock
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="lg:w-1/2 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
              <p className="text-gray-600 text-base">{description}</p>
            </div>

            <p className="text-2xl font-semibold text-indigo-600">₹{price}</p>

            {/* Highlights */}
            <div>
              <h3 className="text-sm font-semibold text-gray-800 mb-1">
                Highlights:
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {features.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            {/* Shipping & Return Info */}
            <div className="border-t pt-4 text-sm text-gray-600 space-y-1">
              <p>
                <strong>Brand:</strong> {brand}
              </p>
              <p>
                <strong>Shipping:</strong> {shipping}
              </p>
              <p>
                <strong>Return Policy:</strong> {returnPolicy}
              </p>
              <p>
                <strong>Delivery by:</strong>{" "}
                {new Date(Date.now() + 5 * 86400000).toDateString()}
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              onClick={handleAddToCart}
              disabled={stock === 0}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-md text-sm font-medium transition disabled:opacity-50"
            >
              Add to Cart
            </button>
            {showGoToCart && (
              <button
                onClick={() => navigate("/cart")}
                className="bg-white text-indigo-600 border border-indigo-300 hover:bg-indigo-50 px-6 py-3 rounded-md text-sm font-medium transition"
              >
                Go to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
