import { useState } from "react";
import api from "../api/api";

function CategoryForm({ onCategoryAdded }) {
  const [categoryName, setCategoryName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!categoryName.trim()) {
      setError("Category name cannot be empty");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const response = await api.post("/category", { categoryName, imageUrl });
      setSuccess(true);
      setCategoryName("");
      setImageUrl("");
      setTimeout(() => setSuccess(false), 3000);
      if (onCategoryAdded) {
        onCategoryAdded(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add category");
      console.error("Error adding category:", err);
    } finally {
      setLoading(false);
    }
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  };

  const headingStyle = {
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "0.5rem",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "500",
    color: "#1e293b",
    fontSize: "0.95rem",
  };

  const inputStyle = {
    width: "100%",
    padding: "0.875rem",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "1rem",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    backgroundColor: "#f8fafc",
  };

  const inputFocusStyle = {
    ...inputStyle,
    borderColor: "#2563eb",
    backgroundColor: "#fff",
    boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
  };

  const buttonStyle = {
    padding: "0.875rem 1.5rem",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: loading ? "not-allowed" : "pointer",
    fontSize: "1rem",
    fontWeight: "500",
    transition: "all 0.3s ease",
    opacity: loading ? 0.7 : 1,
    width: "100%",
  };

  const errorStyle = {
    padding: "1rem",
    backgroundColor: "#fee2e2",
    color: "#991b1b",
    borderRadius: "8px",
    fontSize: "0.95rem",
    border: "1px solid #fecaca",
  };

  const successStyle = {
    padding: "1rem",
    backgroundColor: "#dcfce7",
    color: "#166534",
    borderRadius: "8px",
    fontSize: "0.95rem",
    border: "1px solid #bbf7d0",
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2 style={headingStyle}>➕ Add New Category</h2>
      
      <div>
        <label style={labelStyle}>Category Name *</label>
        <input
          type="text"
          placeholder="e.g., Beverages, Desserts, Main Course"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
          onBlur={(e) => Object.assign(e.target.style, inputStyle)}
          style={inputStyle}
          disabled={loading}
        />
      </div>

      <div>
        <label style={labelStyle}>Image URL (Optional)</label>
        <input
          type="url"
          placeholder="https://example.com/image.jpg"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
          onBlur={(e) => Object.assign(e.target.style, inputStyle)}
          style={inputStyle}
          disabled={loading}
        />
      </div>

      {error && <div style={errorStyle}>⚠️ {error}</div>}
      {success && <div style={successStyle}>✅ Category added successfully!</div>}

      <button
        type="submit"
        disabled={loading}
        style={buttonStyle}
        onMouseEnter={(e) => {
          if (!loading) e.target.style.backgroundColor = "#1d4ed8";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "#2563eb";
        }}
      >
        {loading ? "Adding..." : "Add Category"}
      </button>
    </form>
  );
}

export default CategoryForm;
