import { useEffect, useState } from "react";
import api from "../services/api";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formData, setFormData] = useState({
    name: ""
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await api.get("/Category");
      setCategories(response.data);
      setError("");
    } catch (err) {
      console.error("Category load error:", err);
      setError("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const openAddModal = () => {
    setEditingCategory(null);
    setFormData({ name: "" });
    setError("");
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setFormData({ name: category.name || "" });
    setError("");
    setShowModal(true);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (editingCategory) {
        await api.put(`/Category/${editingCategory.id}`, formData);
        showSuccess(`Category "${formData.name}" updated successfully`);
      } else {
        await api.post("/Category", formData);
        showSuccess(`Category "${formData.name}" created successfully`);
      }

      await fetchCategories();
      setShowModal(false);
      setEditingCategory(null);
    } catch (err) {
      console.error("Category save error:", err);
      setError(editingCategory ? "Failed to update category" : "Failed to create category");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCategory = async (id, name) => {
    try {
      setDeleting(true);
      await api.delete(`/Category/${id}`);
      setCategories(categories.filter((category) => category.id !== id));
      setDeleteConfirm(null);
      showSuccess(`Category "${name}" deleted successfully`);
    } catch (err) {
      console.error("Category delete error:", err);
      setError("Failed to delete category");
    } finally {
      setDeleting(false);
    }
  };

  const filteredCategories = categories.filter((category) =>
    (category.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        Loading categories...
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
          maxWidth: "1100px",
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
              Category Management
            </p>
            <h1
              style={{
                margin: "12px 0 0",
                fontSize: "2.8rem",
                color: "#111827"
              }}
            >
              Manage Categories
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
              fontSize: "15px"
            }}
            onClick={openAddModal}
          >
            Add Category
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
            placeholder="Search categories..."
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
                <th style={tableHeaderStyle}>ID</th>
                <th style={tableHeaderStyle}>Name</th>
                <th
                  style={{
                    ...tableHeaderStyle,
                    textAlign: "center"
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.map((category, index) => (
                <tr
                  key={category.id}
                  style={{
                    borderBottom: "1px solid #e5e7eb",
                    background: index % 2 === 0 ? "#ffffff" : "#f9fafb"
                  }}
                >
                  <td style={tableCellStyle}>#{category.id}</td>
                  <td
                    style={{
                      ...tableCellStyle,
                      fontWeight: "600"
                    }}
                  >
                    {category.name}
                  </td>
                  <td
                    style={{
                      ...tableCellStyle,
                      textAlign: "center"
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
                        marginRight: "8px"
                      }}
                      onClick={() => openEditModal(category)}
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
                        fontSize: "14px"
                      }}
                      onClick={() => setDeleteConfirm(category)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCategories.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              color: "#6b7280"
            }}
          >
            No categories found.
          </div>
        )}
      </div>

      {showModal && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <h3
              style={{
                margin: "0 0 20px",
                color: "#111827",
                fontSize: "1.5rem"
              }}
            >
              {editingCategory ? "Edit Category" : "Add Category"}
            </h3>

            <form onSubmit={handleSaveCategory}>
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
                  onChange={(e) => setFormData({ name: e.target.value })}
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

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  justifyContent: "flex-end",
                  marginTop: "24px"
                }}
              >
                <button
                  type="button"
                  style={secondaryButtonStyle}
                  onClick={() => setShowModal(false)}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={primaryButtonStyle}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div style={modalOverlayStyle}>
          <div
            style={{
              ...modalStyle,
              maxWidth: "420px",
              textAlign: "center"
            }}
          >
            <h3
              style={{
                margin: "0 0 12px",
                color: "#111827"
              }}
            >
              Delete Category?
            </h3>
            <p
              style={{
                margin: "0 0 20px",
                color: "#6b7280"
              }}
            >
              Are you sure you want to delete "{deleteConfirm.name}"?
            </p>
            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "center"
              }}
            >
              <button
                style={secondaryButtonStyle}
                onClick={() => setDeleteConfirm(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                style={{
                  ...primaryButtonStyle,
                  background: "#ef4444"
                }}
                onClick={() => handleDeleteCategory(deleteConfirm.id, deleteConfirm.name)}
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

const tableHeaderStyle = {
  padding: "16px",
  textAlign: "left",
  fontWeight: "bold",
  color: "#1f2937"
};

const tableCellStyle = {
  padding: "16px",
  color: "#1f2937"
};

const modalOverlayStyle = {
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
};

const modalStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
  width: "480px",
  maxWidth: "100%"
};

const primaryButtonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

const secondaryButtonStyle = {
  background: "#e5e7eb",
  color: "#1f2937",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default AdminCategories;
