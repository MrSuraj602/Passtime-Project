import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  const navStyle = {
    background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    padding: "1rem 2rem",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  };

  const containerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    gap: "3rem",
  };

  const logoStyle = {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#fff",
    textDecoration: "none",
    marginRight: "2rem",
    borderRight: "1px solid rgba(255,255,255,0.2)",
    paddingRight: "2rem",
  };

  const navLinkStyle = (path) => ({
    color: "#fff",
    textDecoration: "none",
    fontWeight: 500,
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    transition: "all 0.3s ease",
    backgroundColor: isActive(path) ? "rgba(255,255,255,0.2)" : "transparent",
    borderBottom: isActive(path) ? "2px solid #fff" : "2px solid transparent",
  });

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <Link to="/" style={logoStyle}>
          ☕ Cafe Admin
        </Link>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link to="/" style={navLinkStyle("/")}>
            Dashboard
          </Link>
          <Link to="/categories" style={navLinkStyle("/categories")}>
            Categories
          </Link>
          <Link to="/food-items" style={navLinkStyle("/food-items")}>
            Food Items
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
