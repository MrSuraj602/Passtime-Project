function Dashboard() {
  const containerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "3rem 2rem",
  };

  const headerStyle = {
    marginBottom: "3rem",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "2rem",
    marginTop: "2rem",
  };

  const cardStyle = {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "2rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const cardIconStyle = {
    fontSize: "3rem",
    marginBottom: "1rem",
  };

  const cardTitleStyle = {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "0.5rem",
  };

  const cardDescStyle = {
    color: "#64748b",
    fontSize: "0.95rem",
    lineHeight: "1.6",
  };

  const dashboardItems = [
    {
      icon: "🏷️",
      title: "Categories",
      description: "Create and manage food categories for your menu",
      path: "/categories",
    },
    {
      icon: "🍽️",
      title: "Food Items",
      description: "Add, edit, and remove food items from your inventory",
      path: "/food-items",
    },
    {
      icon: "📊",
      title: "Overview",
      description: "Monitor your cafe management system statistics",
      path: "#",
    },
  ];

  const handleCardClick = (path) => {
    if (path !== "#") {
      window.location.href = path;
    }
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1>☕ Cafe Admin Dashboard</h1>
        <p style={{ fontSize: "1.1rem", color: "#64748b", marginTop: "0.5rem" }}>
          Welcome to your cafe management system. Manage your menu and inventory efficiently.
        </p>
      </div>

      <div style={gridStyle}>
        {dashboardItems.map((item, index) => (
          <div
            key={index}
            style={cardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 1px 3px 0 rgba(0, 0, 0, 0.1)";
            }}
            onClick={() => handleCardClick(item.path)}
          >
            <div style={cardIconStyle}>{item.icon}</div>
            <div style={cardTitleStyle}>{item.title}</div>
            <div style={cardDescStyle}>{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
