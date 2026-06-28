import React from "react";
import {
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import OrderItems from "./pages/OrderItems";

function App() {
  return (
    <>
      <Toaster position="top-right" />

      <div
        style={{
          minHeight: "100vh",
          background: "#52acf6",
        }}
      >
        {/* Navbar */}

        <nav
          style={{
            background: "#d0da9a",
            borderBottom: "1px solid #8789e3",
            padding: "15px 30px",
            display: "flex",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <h2
            style={{
              color: "white",
              marginRight: "30px",
            }}
          >
            Inventory System
          </h2>

          <NavLink
            to="/"
            style={({ isActive }) => ({
              color: isActive ? "#60a5fa" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            })}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/products"
            style={({ isActive }) => ({
              color: isActive ? "#60a5fa" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            })}
          >
            Products
          </NavLink>

          <NavLink
            to="/customers"
            style={({ isActive }) => ({
              color: isActive ? "#60a5fa" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            })}
          >
            Customers
          </NavLink>

          <NavLink
            to="/orders"
            style={({ isActive }) => ({
              color: isActive ? "#60a5fa" : "white",
              textDecoration: "none",
              fontWeight: "bold",
            })}
          >
            Orders
          </NavLink>
          <NavLink to="/order-items">
          Order Items
          </NavLink>
        </nav>

        {/* Pages */}

        <div
          style={{
            padding: "30px",
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route
              path="/products"
              element={<Products />}
            />

            <Route
              path="/customers"
              element={<Customers />}
            />

            <Route
              path="/orders"
              element={<Orders />}
            /><Route path="/order-items" element={<OrderItems />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;