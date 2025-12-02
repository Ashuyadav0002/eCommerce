import React from "react";
import CloseIcon from "@mui/icons-material/Close";

const SelectedProduct = ({ closeViewModal, selectedProduct }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl p-6 w-[90%] max-w-md relative h-[80vh] overflow-x-auto">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
          onClick={closeViewModal}
        >
          <CloseIcon />
        </button>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          🧐 Product Details
        </h2>
        <div className="space-y-2 text-gray-700">
          <p>
            <strong>ID:</strong> {selectedProduct._id}
          </p>
          <p>
            <strong>Title:</strong> {selectedProduct.title}
          </p>
          <p>
            <strong>Category:</strong> {selectedProduct.category}
          </p>
          <p>
            <strong>Price:</strong> ₹{selectedProduct.price}
          </p>
          <p>
            <strong>Stock:</strong> {selectedProduct.stock}
          </p>
          <p>
            <strong>Brand:</strong> {selectedProduct.brand}
          </p>
          <p>
            <strong>Rating:</strong> {selectedProduct.rating}
          </p>
          <p>
            <strong>Description:</strong> {selectedProduct.description}
          </p>
          <div>
            <img
              src={`http://localhost:5000${selectedProduct?.thumbnail}`}
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectedProduct;
