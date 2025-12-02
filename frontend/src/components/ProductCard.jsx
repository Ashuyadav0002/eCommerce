import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);

  // Toggle like/wishlist
  const toggleLike = () => {
    setLiked(!liked);
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const updatedWishlist = liked
      ? wishlist.filter((item) => item._id !== product._id)
      : [...wishlist, product];

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  // On mount: check if product is already in wishlist
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const isLiked = wishlist.find((item) => item._id === product._id);
    if (isLiked) setLiked(true);
  }, [product._id]);

  return (
    <div className="relative flex flex-col justify-center items-center w-full bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all group overflow-hidden">
      {/* Wishlist Button */}
      <button
        onClick={toggleLike}
        className="absolute top-3 right-3 h-9 w-9 z-20 rounded-full p-1 bg-white/30 backdrop-blur-[3px] hover:scale-105 transition-all"
      >
        {liked ? (
          <FavoriteIcon className="text-red-500" fontSize="small" />
        ) : (
          <FavoriteBorderIcon className="text-gray-700" fontSize="small" />
        )}
      </button>

      {/* Product Image */}
      <Link to={`/product/${product?._id}`} className="w-full">
        <img
          src={`http://localhost:5000${product?.thumbnail}`}
          alt={product?.title}
          className="w-full h-32 sm:h-48 object-cover rounded-t-xl transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Product Info */}
      <div className="w-full p-4 space-y-2">
        <h3 className="text-sm sm:text-lg font-semibold text-gray-800 line-clamp-1">
          {product?.title}
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-green-600 font-semibold text-sm">
            ₹{product?.price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
