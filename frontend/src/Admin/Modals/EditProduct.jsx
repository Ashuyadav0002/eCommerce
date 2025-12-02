import React, { useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";

const EditProduct = ({
  closeEditModal,
  handleSaveEdit,
  editProduct,
  setEditProduct,
}) => {
  // Fix: If title is undefined but name is present (from backend), map it.
  useEffect(() => {
    if (!editProduct?.title && editProduct?.name) {
      setEditProduct((prev) => ({
        ...prev,
        title: prev.name,
      }));
    }
  }, [editProduct, setEditProduct]);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl p-6 w-[90%] h-[80vh] max-w-md relative overflow-x-auto">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
          onClick={closeEditModal}
        >
          <CloseIcon />
        </button>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          ✏️ Edit Product
        </h2>

        <form className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">
              Title
            </label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editProduct.title || ""}
              onChange={(e) =>
                setEditProduct({ ...editProduct, title: e.target.value })
              }
              placeholder="Product Title"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">
              Category
            </label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editProduct.category || ""}
              onChange={(e) =>
                setEditProduct({ ...editProduct, category: e.target.value })
              }
              placeholder="Category"
            />
          </div>

          {/* Brand */}
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">
              Brand
            </label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editProduct.brand || ""}
              onChange={(e) =>
                setEditProduct({ ...editProduct, brand: e.target.value })
              }
              placeholder="Brand"
            />
          </div>

          {/* Price */}
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">
              Price
            </label>
            <input
              type="number"
              className="w-full border px-3 py-2 rounded"
              value={editProduct.price || ""}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  price: Number(e.target.value),
                })
              }
              placeholder="Price"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">
              Stock
            </label>
            <input
              type="number"
              className="w-full border px-3 py-2 rounded"
              value={editProduct.stock || ""}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  stock: Number(e.target.value),
                })
              }
              placeholder="Stock Quantity"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-semibold text-gray-600 mb-1 block">
              Description
            </label>
            <textarea
              className="w-full border px-3 py-2 rounded"
              rows={3}
              value={editProduct.description || ""}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  description: e.target.value,
                })
              }
              placeholder="Description"
            />
          </div>

          {/* Thumbnail */}
          <div className="mt-4">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Thumbnail
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  thumbnail: e.target.files[0],
                })
              }
            />
            <div className="mt-3">
              {editProduct.thumbnail instanceof File ? (
                <img
                  src={URL.createObjectURL(editProduct.thumbnail)}
                  alt="Preview"
                  className="h-32 w-auto object-contain border rounded"
                />
              ) : (
                <img
                  src={`http://localhost:5000${editProduct.thumbnail}`}
                  alt="Current"
                  className="h-32 w-auto object-contain border rounded"
                />
              )}
            </div>
          </div>

          {/* Save Button */}
          <button
            type="button"
            onClick={() =>
              handleSaveEdit({
                ...editProduct,
                name: editProduct.title, // ✅ Send "name" to backend if needed
              })
            }
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded transition w-full"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
