import React, { useEffect, useState } from "react";
import { dashboardApi } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_products: 0,
    total_customers: 0,
    total_orders: 0,
    total_stock: 0,
  });

  useEffect(() => {
    dashboardApi
      .getStats()
      .then((data) => setStats(data))
      .catch(console.error);
  }, []);

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <h3>{stats.total_products}</h3>
          <p>Products</p>
        </div>

        <div style={cardStyle}>
          <h3>{stats.total_customers}</h3>
          <p>Customers</p>
        </div>

        <div style={cardStyle}>
          <h3>{stats.total_orders}</h3>
          <p>Orders</p>
        </div>

        <div style={cardStyle}>
          <h3>{stats.total_stock}</h3>
          <p>Total Stock</p>
        </div>
        <div style={cardStyle}>
    <h3>{stats.low_stock}</h3>
    <p>Low Stock Products</p>
</div>

<div style={cardStyle}>
    <h3>{stats.out_of_stock}</h3>
    <p>Out of Stock</p>
</div>
      </div>
    </div>
  );
}