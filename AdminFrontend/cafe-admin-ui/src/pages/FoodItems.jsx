import FoodItemForm from "../components/FoodItemForm";
import FoodItemList from "../components/FoodItemList";

function FoodItems() {
  const containerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "3rem 2rem",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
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

  return (
    <div style={containerStyle}>
      <div>
        <h1>🍽️ Manage Food Items</h1>
        <p style={{ fontSize: "1.1rem", color: "#64748b", marginTop: "0.5rem" }}>
          Create and manage your cafe menu items
        </p>
      </div>

      <div style={gridStyle}>
        <div style={formContainerStyle}>
          <FoodItemForm />
        </div>
        <div style={listContainerStyle}>
          <FoodItemList />
        </div>
      </div>
    </div>
  );
}

export default FoodItems;
