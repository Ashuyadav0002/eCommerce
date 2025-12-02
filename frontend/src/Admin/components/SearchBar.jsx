// components/SearchBar.jsx
import React from "react";
import { Link } from "react-router-dom";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 flex-wrap">
      <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto relative">
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 rounded-lg px-4 py-2 pr-10 w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
              title="Clear"
            >
              ❌
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
