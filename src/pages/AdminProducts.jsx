import { useEffect, useState } from "react";
import api from "../services/api";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [imageUploadError, setImageUploadError] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [previewObjectUrl, setPreviewObjectUrl] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
    imageUrl: ""
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    return () => {
      if (previewObjectUrl) {
        URL.revokeObjectURL(previewObjectUrl);
      }
    };
  }, [previewObjectUrl]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get(
  `/Product/page/${currentPage}/size/8`
);

console.log("ADMIN PRODUCTS:", response.data);

setProducts(
  response.data.items || []
);

setTotalPages(
  response.data.totalPages || 1
);
      setError("");
    } catch (err) {
      console.error("PRODUCT ERROR:", err);
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage]);

  const fetchCategories = async () => {
    try {
      const response = await api.get("/Category");
      setCategories(response.data);
    } catch (err) {
      console.error("CATEGORY ERROR:", err);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) {
      return "https://via.placeholder.com/50";
    }

    return `https://localhost:7008${imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`}`;
  };

  const resetImageState = (imageUrl = "") => {
    setImageUploadError("");
    setImageUploading(false);
    setPreviewObjectUrl("");
    setImagePreview(imageUrl ? getImageUrl(imageUrl) : "");
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      description: "",
      price: "",
      stock: "",
      categoryId: "",
      imageUrl: ""
    });
    resetImageState("");
    setError("");
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      categoryId: product.categoryId ?? "",
      imageUrl: product.imageUrl || ""
    });
    resetImageState(product.imageUrl || "");
    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    if (!saving && !imageUploading) {
      setShowModal(false);
      setEditingProduct(null);
      setImageUploadError("");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      return;
    }

    const localPreviewUrl = URL.createObjectURL(file);
    setPreviewObjectUrl(localPreviewUrl);
    setImagePreview(localPreviewUrl);
    setImageUploadError("");

    const uploadData = new FormData();
    uploadData.append("file", file);

    try {
      setImageUploading(true);
      const response = await api.post("/Product/upload-image", uploadData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      const uploadedImageUrl = response.data.imageUrl;

      setFormData((current) => ({
        ...current,
        imageUrl: uploadedImageUrl
      }));
      setImagePreview(getImageUrl(uploadedImageUrl));
      setPreviewObjectUrl("");
    } catch (err) {
      console.error("Image upload failed:", err);
      setImageUploadError("Image upload failed. Please try again.");
    } finally {
      setImageUploading(false);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();

    if (imageUploading) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      const payload = {
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        stock: Number(formData.stock),
        categoryId: formData.categoryId === "" ? null : Number(formData.categoryId),
        imageUrl: formData.imageUrl
      };

      if (editingProduct) {
        await api.put(`/Product/${editingProduct.id}`, payload);
        showSuccess(`Product "${formData.name}" updated successfully`);
      } else {
        await api.post("/Product", payload);
        showSuccess(`Product "${formData.name}" created successfully`);
      }

      await fetchProducts();
      setShowModal(false);
      setEditingProduct(null);
      setImageUploadError("");
    } catch (err) {
      console.error("Error saving product:", err);
      setError(editingProduct ? "Failed to update product" : "Failed to create product");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    try {
      setDeleting(true);
      await api.delete(`/Product/${id}`);
      setProducts(products.filter((p) => p.id !== id));
      showSuccess(`Product "${name}" deleted successfully`);
      setDeleteConfirm(null);
    } catch (err) {
      console.error("Error deleting product:", err);
      setError("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  const filteredProducts =
  Array.isArray(products)
    ? products.filter((product) => {
        const searchValue =
          searchTerm.toLowerCase();

        const productName =
          product.name?.toLowerCase() || "";

        const categoryName =
          product.categoryName?.toLowerCase() || "";

        return (
          productName.includes(searchValue) ||
          categoryName.includes(searchValue)
        );
      })
    : [];
  if (loading) {
    return (
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#1f2937"
        }}
      >
        Loading products...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "80vh",
        padding: "30px",
        background: "#f8fafc"
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px"
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                color: "#2563eb",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.14em"
              }}
            >
              Products Management
            </p>
            <h1
              style={{
                margin: "12px 0 0",
                fontSize: "2.8rem",
                color: "#111827"
              }}
            >
              Manage Products
            </h1>
          </div>
          <button
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "15px",
              transition: "background 0.3s"
            }}
            onMouseOver={(e) => (e.target.style.background = "#1d4ed8")}
            onMouseOut={(e) => (e.target.style.background = "#2563eb")}
            onClick={openAddModal}
          >
            Add Product
          </button>
        </div>

        {successMessage && (
          <div
            style={{
              background: "#dcfce7",
              color: "#166534",
              padding: "12px 16px",
              borderRadius: "6px",
              marginBottom: "20px",
              border: "1px solid #86efac"
            }}
          >
            {successMessage}
          </div>
        )}

        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#991b1b",
              padding: "12px 16px",
              borderRadius: "6px",
              marginBottom: "20px",
              border: "1px solid #fca5a5"
            }}
          >
            {error}
          </div>
        )}

        <div
          style={{
            marginBottom: "20px"
          }}
        >
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products by name or category..."
            style={{
              width: "100%",
              maxWidth: "420px",
              padding: "12px 14px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "15px",
              color: "#111827",
              boxSizing: "border-box",
              background: "white"
            }}
          />
        </div>

        <div
          style={{
            overflowX: "auto",
            background: "white",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f3f4f6",
                  borderBottom: "2px solid #e5e7eb"
                }}
              >
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: "bold",
                    color: "#1f2937"
                  }}
                >
                  Image
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: "bold",
                    color: "#1f2937"
                  }}
                >
                  Name
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "left",
                    fontWeight: "bold",
                    color: "#1f2937"
                  }}
                >
                  Category
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "right",
                    fontWeight: "bold",
                    color: "#1f2937"
                  }}
                >
                  Price
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "right",
                    fontWeight: "bold",
                    color: "#1f2937"
                  }}
                >
                  Stock
                </th>
                <th
                  style={{
                    padding: "16px",
                    textAlign: "center",
                    fontWeight: "bold",
                    color: "#1f2937"
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <tr
                  key={product.id}
                  style={{
                    borderBottom: "1px solid #e5e7eb",
                    background: index % 2 === 0 ? "#ffffff" : "#f9fafb"
                  }}
                >
                  <td
                    style={{
                      padding: "16px"
                    }}
                  >
                    <img
                      src={getImageUrl(product.imageUrl)}
                      alt={product.name}
                      style={{
                        width: "50px",
                        height: "50px",
                        objectFit: "cover",
                        borderRadius: "4px"
                      }}
                    />
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#1f2937",
                      fontWeight: "500"
                    }}
                  >
                    {product.name}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      color: "#6b7280"
                    }}
                  >
                    {product.categoryName || "N/A"}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "right",
                      color: "#1f2937",
                      fontWeight: "600"
                    }}
                  >
                    Rs. {product.price?.toLocaleString()}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "right",
                      color: product.stock > 10 ? "#166534" : "#991b1b",
                      fontWeight: "600"
                    }}
                  >
                    {product.stock}
                  </td>
                  <td
                    style={{
                      padding: "16px",
                      textAlign: "center",
                      whiteSpace: "nowrap"
                    }}
                  >
                    <button
                      style={{
                        background: "#f59e0b",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px",
                        marginRight: "8px",
                        transition: "background 0.3s"
                      }}
                      onMouseOver={(e) => (e.target.style.background = "#d97706")}
                      onMouseOut={(e) => (e.target.style.background = "#f59e0b")}
                      onClick={() => openEditModal(product)}
                    >
                      Edit
                    </button>
                    <button
                      style={{
                        background: "#ef4444",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "14px",
                        transition: "background 0.3s"
                      }}
                      onMouseOver={(e) => (e.target.style.background = "#dc2626")}
                      onMouseOut={(e) => (e.target.style.background = "#ef4444")}
                      onClick={() =>
                        setDeleteConfirm({
                          id: product.id,
                          name: product.name
                        })
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && !loading && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              color: "#6b7280"
            }}
          >
            No products found.
          </div>
        )}

        {totalPages > 1 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              marginTop: "24px"
            }}
          >
            <button
              style={{
                background: currentPage === 1 ? "#e5e7eb" : "#2563eb",
                color: currentPage === 1 ? "#6b7280" : "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "6px",
                cursor: currentPage === 1 ? "not-allowed" : "pointer",
                fontWeight: "600"
              }}
              onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                style={{
                  background: currentPage === page ? "#111827" : "white",
                  color: currentPage === page ? "white" : "#111827",
                  border: "1px solid #d1d5db",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "700"
                }}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            <button
              style={{
                background: currentPage === totalPages ? "#e5e7eb" : "#2563eb",
                color: currentPage === totalPages ? "#6b7280" : "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "6px",
                cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                fontWeight: "600"
              }}
              onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "20px"
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
              width: "700px",
              maxWidth: "100%",
              maxHeight: "90vh",
              overflowY: "auto"
            }}
          >
            <h3
              style={{
                margin: "0 0 20px 0",
                color: "#111827",
                fontSize: "1.5rem"
              }}
            >
              {editingProduct ? "Edit Product" : "Add Product"}
            </h3>

            <form onSubmit={handleSaveProduct}>
              <div
                style={{
                  display: "grid",
                  gap: "14px"
                }}
              >
                <label
                  style={{
                    display: "grid",
                    gap: "6px",
                    color: "#374151",
                    fontWeight: "600"
                  }}
                >
                  Name
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={{
                      border: "1px solid #d1d5db",
                      borderRadius: "6px",
                      padding: "10px 12px",
                      fontSize: "15px",
                      color: "#111827"
                    }}
                  />
                </label>

                <label
                  style={{
                    display: "grid",
                    gap: "6px",
                    color: "#374151",
                    fontWeight: "600"
                  }}
                >
                  Description
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    style={{
                      border: "1px solid #d1d5db",
                      borderRadius: "6px",
                      padding: "10px 12px",
                      fontSize: "15px",
                      color: "#111827",
                      resize: "vertical"
                    }}
                  />
                </label>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "15px"
                  }}
                >
                  <label
                    style={{
                      display: "grid",
                      gap: "6px",
                      color: "#374151",
                      fontWeight: "600"
                    }}
                  >
                    Price
                    <input
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      style={{
                        border: "1px solid #d1d5db",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "15px",
                        color: "#111827"
                      }}
                    />
                  </label>

                  <label
                    style={{
                      display: "grid",
                      gap: "6px",
                      color: "#374151",
                      fontWeight: "600"
                    }}
                  >
                    Stock
                    <input
                      name="stock"
                      type="number"
                      min="0"
                      step="1"
                      value={formData.stock}
                      onChange={handleInputChange}
                      required
                      style={{
                        border: "1px solid #d1d5db",
                        borderRadius: "6px",
                        padding: "10px 12px",
                        fontSize: "15px",
                        color: "#111827"
                      }}
                    />
                  </label>
                </div>

                <label
                  style={{
                    display: "grid",
                    gap: "6px",
                    color: "#374151",
                    fontWeight: "600"
                  }}
                >
                  Category ID
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleInputChange}
                    style={{
                      border: "1px solid #d1d5db",
                      borderRadius: "6px",
                      padding: "10px 12px",
                      fontSize: "15px",
                      color: "#111827"
                    }}
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div
                  style={{
                    display: "grid",
                    gap: "8px"
                  }}
                >
                  <span
                    style={{
                      color: "#374151",
                      fontWeight: "600"
                    }}
                  >
                    Product Image
                  </span>

                  <div
                    style={{
                      display: "flex",
                      gap: "20px",
                      alignItems: "center"
                    }}
                  >
                    {imagePreview && (
                      <img
                        src={imagePreview}
                        alt="Product preview"
                        style={{
                          width: "120px",
                          height: "120px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          border: "1px solid #ddd"
                        }}
                      />
                    )}

                    <div
                      style={{
                        display: "grid",
                        gap: "8px",
                        flex: 1
                      }}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={imageUploading || saving}
                        style={{
                          border: "1px solid #d1d5db",
                          borderRadius: "6px",
                          padding: "10px 12px",
                          fontSize: "15px",
                          color: "#111827",
                          background: "white"
                        }}
                      />
                      {imageUploading && (
                        <span
                          style={{
                            color: "#2563eb",
                            fontWeight: "600",
                            fontSize: "14px"
                          }}
                        >
                          Uploading image...
                        </span>
                      )}
                      {imageUploadError && (
                        <span
                          style={{
                            color: "#991b1b",
                            fontWeight: "600",
                            fontSize: "14px"
                          }}
                        >
                          {imageUploadError}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  position: "sticky",
                  bottom: 0,
                  display: "flex",
                  gap: "12px",
                  justifyContent: "flex-end",
                  marginTop: "24px",
                  paddingTop: "16px",
                  background: "white"
                }}
              >
                <button
                  type="button"
                  style={{
                    background: "#e5e7eb",
                    color: "#1f2937",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    cursor: saving || imageUploading ? "not-allowed" : "pointer",
                    fontWeight: "bold",
                    transition: "background 0.3s"
                  }}
                  onMouseOver={(e) => (e.target.style.background = "#d1d5db")}
                  onMouseOut={(e) => (e.target.style.background = "#e5e7eb")}
                  onClick={closeModal}
                  disabled={saving || imageUploading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    cursor: saving || imageUploading ? "not-allowed" : "pointer",
                    fontWeight: "bold",
                    transition: "background 0.3s"
                  }}
                  onMouseOver={(e) => (e.target.style.background = "#1d4ed8")}
                  onMouseOut={(e) => (e.target.style.background = "#2563eb")}
                  disabled={saving || imageUploading}
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
          }}
        >
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "8px",
              boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
              maxWidth: "400px",
              textAlign: "center"
            }}
          >
            <h3
              style={{
                margin: "0 0 12px 0",
                color: "#111827"
              }}
            >
              Delete Product?
            </h3>
            <p
              style={{
                margin: "0 0 20px 0",
                color: "#6b7280"
              }}
            >
              Are you sure you want to delete "{deleteConfirm.name}"? This action cannot be undone.
            </p>
            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "center"
              }}
            >
              <button
                style={{
                  background: "#e5e7eb",
                  color: "#1f2937",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "background 0.3s"
                }}
                onMouseOver={(e) => (e.target.style.background = "#d1d5db")}
                onMouseOut={(e) => (e.target.style.background = "#e5e7eb")}
                onClick={() => setDeleteConfirm(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  transition: "background 0.3s"
                }}
                onMouseOver={(e) => (e.target.style.background = "#dc2626")}
                onMouseOut={(e) => (e.target.style.background = "#ef4444")}
                onClick={() =>
                  handleDelete(deleteConfirm.id, deleteConfirm.name)
                }
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
