import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SelectedProduct from "../Modals/SelectedProduct";
import EditProduct from "../Modals/EditProduct"; // ✅ fixed import
import SearchBar from "../components/SearchBar";
import axios from "axios";
import { toast } from "react-toastify";

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editProduct, setEditProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Get all products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    (product.title + product.category + product.price)
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  const handleView = (product) => setSelectedProduct(product);
  const closeViewModal = () => setSelectedProduct(null);

  const handleEdit = (product) => {
    // If backend uses `name`, map it to `title`
    const productWithTitle = {
      ...product,
      title: product.title || product.name || "",
    };
    setEditProduct(productWithTitle);
  };

  const closeEditModal = () => setEditProduct(null);

  const handleSaveEdit = async () => {
    try {
      const formData = new FormData();
      formData.append("name", editProduct.title); // ✅ send title as name
      formData.append("price", editProduct.price);
      formData.append("category", editProduct.category);
      formData.append("brand", editProduct.brand);
      formData.append("stock", editProduct.stock);
      formData.append("description", editProduct.description);

      if (editProduct.thumbnail instanceof File) {
        formData.append("thumbnail", editProduct.thumbnail);
      }

      const res = await axios.put(
        `http://localhost:5000/api/products/${editProduct._id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const updated = res.data;
      setProducts((prev) =>
        prev.map((p) => (p._id === updated._id ? updated : p))
      );

      toast.success("Product updated successfully");
      closeEditModal();
    } catch (err) {
      toast.error("Failed to update product");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      toast.success("Product deleted successfully");
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      toast.error("Failed to delete product");
      console.error(err);
    }
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition"
      >
        ← Back
      </button>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">🛒 Products</h1>
        <Link
          to="/admin/products/new"
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-4 py-2 rounded-lg transition"
        >
          + Add Product
        </Link>
      </div>

      {/* 🔍 Search */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* 📋 Product Table */}
      <div className="bg-white shadow overflow-x-auto">
        <table className="min-w-full text-sm border border-gray-200">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
            <tr>
              <th className="py-3 px-4 border">S.NO</th>
              <th className="py-3 px-4 border">Title</th>
              <th className="py-3 px-4 border hidden sm:table-cell">
                Category
              </th>
              <th className="py-3 px-4 border hidden sm:table-cell">Price</th>
              <th className="py-3 px-4 border hidden sm:table-cell">Stock</th>
              <th className="py-3 px-4 border text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product, index) => (
              <tr
                key={product._id}
                className="hover:bg-gray-50 transition duration-200"
              >
                <td className="py-3 px-4 border text-gray-700 font-medium text-center">
                  {index + 1}
                </td>
                <td className="py-3 px-4 border text-gray-800">
                  {product.title || product.name}
                </td>
                <td className="py-3 px-4 border hidden sm:table-cell text-gray-600">
                  {product.category}
                </td>
                <td className="py-3 px-4 border hidden sm:table-cell text-gray-600">
                  ₹{product.price}
                </td>
                <td className="py-3 px-4 border hidden sm:table-cell text-gray-600">
                  {product.stock}
                </td>
                <td className="py-3 px-4 border text-center">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => handleView(product)}
                      className="text-yellow-600 hover:text-yellow-800"
                      title="View"
                    >
                      <VisibilityIcon fontSize="small" />
                    </button>
                    <button
                      onClick={() => handleEdit(product)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <EditIcon fontSize="small" />
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <DeleteIcon fontSize="small" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 👁️ View Modal */}
      {selectedProduct && (
        <SelectedProduct
          selectedProduct={selectedProduct}
          closeViewModal={closeViewModal}
        />
      )}

      {/* ✏️ Edit Modal */}
      {editProduct && (
        <EditProduct
          editProduct={editProduct}
          setEditProduct={setEditProduct}
          handleSaveEdit={handleSaveEdit}
          closeEditModal={closeEditModal}
        />
      )}
    </div>
  );
};

export default Products;
