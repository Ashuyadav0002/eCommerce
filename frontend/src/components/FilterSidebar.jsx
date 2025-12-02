import axios from "axios";
import React, { useEffect, useState } from "react";

const FilterSidebar = ({
  setFilters,
  filters,
  filterToggle,
  setFilterToggle,
}) => {
  const [products, setProducts] = useState([]);

  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const toggleBrand = (brand) => {
    const selected = Array.isArray(filters.brand) ? filters.brand : [];
    const updated = selected.includes(brand)
      ? selected.filter((b) => b !== brand)
      : [...selected, brand];
    handleChange("brand", updated);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to fetch products", err);
      }
    };

    fetchProducts();
  }, []);

  const uniqueCategories = [
    ...new Set(
      products
        .filter((product) => product.stock > 0)
        .map((product) => product.category)
    ),
  ];

  const uniqueBrands = [
    ...new Set(
      products
        .filter((product) => product.stock > 0)
        .map((product) => product.brand)
        .filter(Boolean)
    ),
  ];

  // Reusable render function
  const renderFilters = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <label className="block font-medium text-sm text-gray-700 mb-1">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => handleChange("category", e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm"
        >
          <option value="">All</option>
          {uniqueCategories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Max Price */}
      <div>
        <label className="block font-medium text-sm text-gray-700 mb-1">
          Max Price
        </label>
        <input
          type="range"
          min="0"
          max="100000"
          step="1000"
          value={filters.price}
          onChange={(e) => handleChange("price", Number(e.target.value))}
          className="w-full"
        />
        <p className="text-sm text-gray-600 mt-1">
          Up to ₹{filters.price.toLocaleString("en-IN")}
        </p>
      </div>

      {/* Brand */}
      <div>
        <label className="block font-medium text-sm text-gray-700 mb-2">
          Brand
        </label>
        <div className="space-y-2">
          {uniqueBrands.length > 0 ? (
            uniqueBrands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={
                    Array.isArray(filters.brand) &&
                    filters.brand.includes(brand)
                  }
                  onChange={() => toggleBrand(brand)}
                  className="accent-indigo-600"
                />
                <span>{brand}</span>
              </label>
            ))
          ) : (
            <p className="text-gray-500 text-sm">No brands available</p>
          )}
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() =>
          setFilters({
            category: "",
            price: 100000, // ₹1 lakh
            brand: [],
            inStock: false,
          })
        }
        className="w-full bg-red-100 text-red-600 text-sm py-2 mt-4 rounded hover:bg-red-200 transition"
      >
        Clear Filters
      </button>
    </div>
  );

  return (
    <div>
      {/* Desktop View */}
      <aside className="sticky top-24 w-full md:w-[250px] bg-white p-4 rounded-md shadow-sm border flex-shrink-0 hidden sm:block">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Filters</h2>
        {renderFilters()}
      </aside>

      {/* Mobile View */}
      {filterToggle && (
        <>
          <div
            className="fixed inset-0 h-full bg-black/30 backdrop-blur-sm z-50"
            onClick={() => setFilterToggle(false)}
          ></div>

          <aside className="fixed top-0 left-0 z-50 w-72 h-full p-5 bg-white border-r border-gray-200 shadow-lg transition-transform duration-300 ease-in-out">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              Filters
            </h2>
            {renderFilters()}
            <button
              onClick={() => setFilterToggle(false)}
              className="w-full bg-green-100 text-green-600 text-sm py-2 mt-4 rounded hover:bg-green-200 transition"
            >
              Search
            </button>
          </aside>
        </>
      )}
    </div>
  );
};

export default FilterSidebar;
