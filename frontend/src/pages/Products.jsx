import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";
import TuneIcon from "@mui/icons-material/Tune";
import axios from "axios";

const Products = () => {
  const [productsData, setProductData] = useState([]);
  const [filterToggle, setFilterToggle] = useState(false);

  const [filters, setFilters] = useState({
    category: "",
    price: 100000, // ✅ changed to ₹1 lakh
    brand: [],
    inStock: false,
  });

  useEffect(() => {
    const getAllProductsData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProductData(res?.data);
      } catch (err) {
        console.log(err);
      }
    };

    getAllProductsData();
  }, []);

  // ✅ Filtering logic
  const filteredProducts = productsData.filter((product) => {
    const matchCategory =
      !filters.category || product.category === filters.category;

    const matchPrice = product.price <= filters.price;

    const matchBrand =
      !filters.brand?.length || filters.brand.includes(product.brand);

    const matchStock = !filters.inStock || product.inStock;

    return matchCategory && matchPrice && matchBrand && matchStock;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs & Filters Header */}
      <div className="mb-8">
        <div className="flex justify-between items-start flex-wrap gap-3">
          <div className="text-sm text-gray-600 flex items-center gap-2">
            <Link to="/" className="text-indigo-600 hover:underline">
              Home
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-500">Products</span>
          </div>

          {(filters.category ||
            filters.price < 100000 ||
            filters.brand.length > 0 ||
            filters.inStock) && (
            <button
              onClick={() =>
                setFilters({
                  category: "",
                  price: 100000, // ✅ reset to ₹1 lakh
                  brand: [],
                  inStock: false,
                })
              }
              className="sm:hidden flex items-center gap-1 px-2 py-1 rounded-md shadow-sm text-sm  hover:bg-gray-100 transition h-9 bg-red-200 text-red-600"
            >
              Clear Filters
            </button>
          )}

          <div
            onClick={() => setFilterToggle(!filterToggle)}
            className="sm:hidden flex items-center gap-1 px-4 py-2 rounded-md border border-gray-300 shadow-sm bg-white text-sm text-gray-700 font-medium hover:bg-gray-100 transition cursor-pointer"
          >
            <TuneIcon className="text-indigo-600" fontSize="small" />
            Filter
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-4">
          Browse Our Products ({filteredProducts.length})
        </h1>
        <p className="text-gray-600 mt-2">
          Discover quality items tailored for you. Use filters to narrow your
          search.
        </p>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-64 w-full">
          <FilterSidebar
            filterToggle={filterToggle}
            setFilterToggle={setFilterToggle}
            filters={filters}
            setFilters={setFilters}
          />
        </div>

        {/* Product List */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <p className="text-gray-500 text-center mt-10">
              No products match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
