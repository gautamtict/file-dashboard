import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/", icon: "📊" },
    { name: "Detail List", path: "/details", icon: "🔍" },
  ];
  return (
    <div style={sidebarStyles.container}>
      <div style={sidebarStyles.logo}>
        <span style={{ fontSize: "1.8em", color: "#a361a3" }}>D</span>
      </div>

      {navItems.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          style={{
            ...sidebarStyles.navItem,
            color:"#fff",
            backgroundColor:
              location.pathname.startsWith(item.path) && item.path !== "/"
                ? "#7458e6"
                : location.pathname === "/" && item.path === "/"
                ? "#7458e6"
                : "transparent",
            borderLeft:
              location.pathname.startsWith(item.path) && item.path !== "/"
                ? "3px solid #a361a3"
                : location.pathname === "/" && item.path === "/"
                ? "3px solid #a361a3"
                : "3px solid transparent",
          }}
        >
          <span style={sidebarStyles.icon}>{item.icon}</span>
          <span style={sidebarStyles.label}>{item.name}</span>
        </Link>
      ))}
    </div>
  );
};

const sidebarStyles = {
  container: {
    width: "70px",
    height: "100vh",
    backgroundColor: "#4b0082",
    borderRight: "1px solid #ddd",
    paddingTop: "10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "2px 0 5px rgba(0,0,0,0.05)",
    position: "fixed",
    left: 0,
    top: 0,
    zIndex: 10,
  },
  logo: {
    padding: "10px",
    marginBottom: "20px",
    fontWeight: "bold",
    fontSize: "1.5em",
  },
  navItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "10px 0",
    width: "100%",
    textDecoration: "none",
    color: "#666",
    cursor: "pointer",
    transition: "background-color 0.2s",
    marginBottom: "10px",
  },
  icon: {
    fontSize: "1.5em",
    marginBottom: "3px",
  },
  label: {
    fontSize: "0.7em",
    textAlign: "center",
  },
};

export default Sidebar;
