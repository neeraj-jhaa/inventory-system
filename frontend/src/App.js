import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { LayoutDashboard, Package, Users, ShoppingCart } from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/products", label: "Products", icon: Package },
  { to: "/customers", label: "Customers", icon: Users },
  { to: "/orders", label: "Orders", icon: ShoppingCart },
];

function App() {
  return (
    <>
      <div style={{ minHeight: "100vh", background: "#16b0cf" }}>
        {/* Navbar */}
        <nav style={{
          background: "#1e293b",
          borderBottom: "1px solid #334155",
          padding: "0 30px",
          display: "flex",
          gap: "4px",
          alignItems: "center",
          height: 60,
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }}>
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginRight: 24 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Package size={18} color="white" />
            </div>
            <span style={{ color: "white", fontWeight: 700, fontSize: "1.05rem" }}>StockFlow</span>
          </div>

          {NAV_ITEMS.map(({ to, label, icon: Icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              style={({ isActive }) => ({
                color: isActive ? "#60a5fa" : "#94a3b8",
                textDecoration: "none",
                fontWeight: 500,
                fontSize: "0.875rem",
                padding: "6px 12px",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                gap: 7,
                background: isActive ? "rgba(96,165,250,0.1)" : "transparent",
                transition: "all 0.15s",
              })}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Page content */}
        <div style={{ padding: "30px", maxWidth: 1200, margin: "0 auto" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
