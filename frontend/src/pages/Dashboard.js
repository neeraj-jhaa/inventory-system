import React, { useEffect, useState } from "react";
import { dashboardApi } from "../services/api";
import { Package, Users, ShoppingCart, TrendingUp, AlertTriangle, XCircle, Archive } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi
      .getStats()
      .then((data) => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const cardStyle = {
    background: "var(--bg-surface, #fff)",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    border: "1px solid var(--border, #e5e7eb)",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  };

  const cards = stats ? [
    { icon: Package, label: "Products", value: stats.total_products, color: "#3b82f6" },
    { icon: Users, label: "Customers", value: stats.total_customers, color: "#8b5cf6" },
    { icon: ShoppingCart, label: "Orders", value: stats.total_orders, color: "#10b981" },
    { icon: TrendingUp, label: "Total Revenue", value: `$${stats.total_revenue.toFixed(2)}`, color: "#f59e0b" },
    { icon: Archive, label: "Total Stock", value: `${stats.total_stock} units`, color: "#06b6d4" },
    { icon: AlertTriangle, label: "Low Stock", value: stats.low_stock_count, color: "#f97316" },
    { icon: XCircle, label: "Out of Stock", value: stats.out_of_stock_count, color: "#ef4444" },
  ] : [];

  if (loading) return <div style={{ padding: 40, textAlign: "center" }}>Loading dashboard...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: "24px", fontSize: "1.5rem", fontWeight: 700 }}>Dashboard</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {cards.map(({ icon: Icon, label, value, color }) => (
          <div key={label} style={cardStyle}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: 40, height: 40, borderRadius: "10px",
                background: `${color}1a`, display: "flex",
                alignItems: "center", justifyContent: "center"
              }}>
                <Icon size={20} color={color} />
              </div>
              <span style={{ fontSize: "0.82rem", color: "#6b7280", fontWeight: 500 }}>{label}</span>
            </div>
            <div style={{ fontSize: "1.75rem", fontWeight: 700, color: "#111827", lineHeight: 1 }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Low stock warning table */}
      {stats?.low_stock_products?.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h3 style={{ marginBottom: 16, fontSize: "1rem", fontWeight: 600 }}>
            ⚠️ Low Stock Products
          </h3>
          <div style={{ background: "var(--bg-surface, #fff)", border: "1px solid var(--border, #e5e7eb)", borderRadius: 10, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                  {["Name", "SKU", "Price", "Stock"].map(h => (
                    <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: "0.75rem", fontWeight: 600, color: "#6b7280", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stats.low_stock_products.map((p, i) => (
                  <tr key={p.id} style={{ borderTop: i > 0 ? "1px solid #f3f4f6" : "none" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 500 }}>{p.name}</td>
                    <td style={{ padding: "12px 16px", fontFamily: "monospace", fontSize: "0.82rem" }}>{p.sku}</td>
                    <td style={{ padding: "12px 16px" }}>${p.price.toFixed(2)}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{
                        display: "inline-block", padding: "2px 10px", borderRadius: 20,
                        background: p.quantity === 0 ? "#fef2f2" : "#fff7ed",
                        color: p.quantity === 0 ? "#ef4444" : "#f97316",
                        fontSize: "0.8rem", fontWeight: 600
                      }}>
                        {p.quantity} units
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
