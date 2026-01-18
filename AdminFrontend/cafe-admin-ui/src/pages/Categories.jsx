import { useState, useEffect } from "react";
import api from "../api/api";
import CategoryForm from "../components/CategoryForm";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState({ categoryName: "" });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await api.get("/category");
      setCategories(response.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch categories");
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryAdded = (newCategory) => {
    setCategories([...categories, newCategory]);
  };

  const handleDelete = async (categoryId) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await api.delete(`/category/${categoryId}`);
        setCategories(categories.filter((cat) => cat.id !== categoryId));
      } catch (err) {
        alert("Failed to delete category: " + (err.response?.data?.message || err.message));
        console.error("Error deleting category:", err);
      }
    }
  };

  const handleEditStart = (category) => {
    setEditingId(category.id);
    setEditingData({ categoryName: category.categoryName, imageUrl: category.imageUrl || "" });
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditingData({ categoryName: "", imageUrl: "" });
  };

  const handleEditSave = async (categoryId) => {
    if (!editingData.categoryName.trim()) {
      alert("Category name cannot be empty");
      return;
    }

    try {
      const response = await api.put(`/category/${categoryId}`, {
        categoryName: editingData.categoryName,
        imageUrl: editingData.imageUrl,
      });
      setCategories(
        categories.map((cat) =>
          cat.id === categoryId ? response.data : cat
        )
      );
      setEditingId(null);
      setEditingData({ categoryName: "", imageUrl: "" });
    } catch (err) {
      alert("Failed to update category: " + (err.response?.data?.message || err.message));
      console.error("Error updating category:", err);
    }
  };

  const containerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "3rem 2rem",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "3rem",
    marginTop: "2rem",
  };

  const formContainerStyle = {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "2rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
    height: "fit-content",
    position: "sticky",
    top: "120px",
  };

  const listContainerStyle = {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "2rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
  };

  const thStyle = {
    padding: "1rem",
    textAlign: "left",
    fontSize: "0.875rem",
    fontWeight: "600",
    backgroundColor: "#f8fafc",
    borderBottom: "2px solid #e2e8f0",
    color: "#1e293b",
  };

  const tdStyle = {
    padding: "1rem",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "0.95rem",
    color: "#1e293b",
  };

  const buttonStyle = {
    padding: "0.5rem 1rem",
    marginRight: "0.5rem",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.85rem",
    fontWeight: "500",
    transition: "all 0.2s",
  };

  const editButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#3b82f6",
    color: "#fff",
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#ef4444",
    color: "#fff",
  };

  const saveButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#22c55e",
    color: "#fff",
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#6b7280",
    color: "#fff",
  };

  const inputStyle = {
    width: "100%",
    padding: "0.5rem",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    fontSize: "0.95rem",
  };

  const emptyStateStyle = {
    textAlign: "center",
    padding: "3rem 1rem",
    color: "#64748b",
  };

  return (
    <div style={containerStyle}>
      <div>
        <h1>🏷️ Manage Categories</h1>
        <p style={{ fontSize: "1.1rem", color: "#64748b", marginTop: "0.5rem" }}>
          Create and organize your food categories
        </p>
      </div>

      <div style={gridStyle}>
        <div style={formContainerStyle}>
          <CategoryForm onCategoryAdded={handleCategoryAdded} />
        </div>

        <div style={listContainerStyle}>
          <h2>Categories List</h2>
          {loading ? (
            <div style={emptyStateStyle}>
              <p>Loading categories...</p>
            </div>
          ) : error ? (
            <div style={{ ...emptyStateStyle, color: "#dc2626" }}>
              <p>{error}</p>
            </div>
          ) : categories.length === 0 ? (
            <div style={emptyStateStyle}>
              <p>📭 No categories found. Create one to get started!</p>
            </div>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>ID</th>
                  <th style={thStyle}>Category Name</th>
                  <th style={thStyle}>Image URL</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td style={tdStyle}>#{category.id}</td>
                    <td style={tdStyle}>
                      {editingId === category.id ? (
                        <input
                          type="text"
                          style={inputStyle}
                          value={editingData.categoryName}
                          onChange={(e) =>
                            setEditingData({
                              ...editingData,
                              categoryName: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <span
                          style={{
                            display: "inline-block",
                            padding: "0.5rem 1rem",
                            backgroundColor: "#2563eb",
                            color: "#fff",
                            borderRadius: "6px",
                            fontSize: "0.875rem",
                            fontWeight: "500",
                          }}
                        >
                          {category.categoryName}
                        </span>
                      )}
                    </td>
                    <td style={tdStyle}>
                      {editingId === category.id ? (
                        <input
                          type="url"
                          style={inputStyle}
                          placeholder="https://example.com/image.jpg"
                          value={editingData.imageUrl}
                          onChange={(e) =>
                            setEditingData({
                              ...editingData,
                              imageUrl: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <span style={{ fontSize: "0.85rem", color: "#64748b" }}>
                          {category.imageUrl ? (
                            <a href={category.imageUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", textDecoration: "underline" }}>
                              View Image
                            </a>
                          ) : (
                            "No image"
                          )}
                        </span>
                      )}
                    </td>
                    <td style={tdStyle}>
                      {editingId === category.id ? (
                        <>
                          <button
                            style={saveButtonStyle}
                            onClick={() => handleEditSave(category.id)}
                          >
                            ✓ Save
                          </button>
                          <button
                            style={cancelButtonStyle}
                            onClick={handleEditCancel}
                          >
                            ✕ Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            style={editButtonStyle}
                            onClick={() => handleEditStart(category)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            style={deleteButtonStyle}
                            onClick={() => handleDelete(category.id)}
                          >
                            🗑️ Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Categories;
