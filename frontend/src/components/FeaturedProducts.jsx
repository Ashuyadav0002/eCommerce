import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import axios from "axios";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const featured = products.slice(0, 8);
  useEffect(() => {
    const getAllProductsData = async () => {
      await axios
        .get("http://localhost:5000/api/products")
        .then((res) => {
          setProducts(res?.data);
        })
        .catch((err) => {
          console.log(err);
        });
    };

    getAllProductsData();
  }, []);

  return (
    <section className="bg-white py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Featured Products
          </h2>
          <div className="flex justify-end">
            <Link
              to="/products"
              className="inline-block text-sm border rounded p-1 font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition duration-200"
            >
              View All
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featured.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
