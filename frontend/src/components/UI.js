import React from "react";
import { X, Loader2, AlertCircle } from "lucide-react";

/* ── Button ─────────────────────────────────────────────────── */
export function Button({
  children, onClick, type = "button", variant = "primary",
  size = "md", disabled, loading, icon, style
}) {
  const styles = {
    display: "inline-flex", alignItems: "center", gap: "7px",
    fontFamily: "inherit", fontWeight: 500, cursor: disabled || loading ? "not-allowed" : "pointer",
    border: "none", borderRadius: "var(--radius-sm)", transition: "all 0.15s ease",
    opacity: disabled || loading ? 0.6 : 1,
    padding: size === "sm" ? "6px 12px" : size === "lg" ? "11px 22px" : "8px 16px",
    fontSize: size === "sm" ? "0.8rem" : "0.875rem",
    ...(variant === "primary" && {
      background: "var(--accent)", color: "#fff",
    }),
    ...(variant === "danger" && {
      background: "rgba(239,68,68,0.15)", color: "var(--danger)",
      border: "1px solid rgba(239,68,68,0.3)"
    }),
    ...(variant === "ghost" && {
      background: "var(--bg-hover)", color: "var(--text-secondary)",
      border: "1px solid var(--border)"
    }),
    ...(variant === "success" && {
      background: "rgba(34,197,94,0.15)", color: "var(--success)",
      border: "1px solid rgba(34,197,94,0.3)"
    }),
    ...style
  };

  return (
    <button type={type} onClick={onClick} disabled={disabled || loading} style={styles}>
      {loading ? <Loader2 size={14} className="spin" /> : icon}
      {children}
    </button>
  );
}

/* ── Badge ──────────────────────────────────────────────────── */
export function Badge({ children, color = "default" }) {
  const map = {
    default: { bg: "var(--bg-hover)", color: "var(--text-secondary)" },
    success: { bg: "rgba(34,197,94,0.15)", color: "var(--success)" },
    warning: { bg: "rgba(245,158,11,0.15)", color: "var(--warning)" },
    danger:  { bg: "rgba(239,68,68,0.15)", color: "var(--danger)" },
    accent:  { bg: "var(--accent-glow)", color: "var(--accent)" },
  };
  const c = map[color] || map.default;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "2px 8px", borderRadius: "20px",
      fontSize: "0.75rem", fontWeight: 600,
      background: c.bg, color: c.color, whiteSpace: "nowrap"
    }}>
      {children}
    </span>
  );
}

/* ── Modal ──────────────────────────────────────────────────── */
export function Modal({ isOpen, onClose, title, children, maxWidth = "520px" }) {
  if (!isOpen) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.65)", padding: "16px"
    }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: "var(--bg-elevated)", border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)", width: "100%", maxWidth,
        boxShadow: "var(--shadow)", maxHeight: "90vh", overflowY: "auto"
      }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 22px", borderBottom: "1px solid var(--border)"
        }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600 }}>{title}</h2>
          <button onClick={onClose} style={{
            background: "none", border: "none", cursor: "pointer",
            color: "var(--text-muted)", display: "flex", borderRadius: "6px",
            padding: "4px", transition: "all 0.15s"
          }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ padding: "22px" }}>{children}</div>
      </div>
    </div>
  );
}

/* ── Input ──────────────────────────────────────────────────── */
export function Input({ label, error, ...props }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
      {label && (
        <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)" }}>
          {label}
        </label>
      )}
      <input
        {...props}
        style={{
          background: "var(--bg-surface)", border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
          borderRadius: "var(--radius-sm)", color: "var(--text-primary)",
          padding: "9px 12px", fontSize: "0.875rem", fontFamily: "inherit",
          outline: "none", width: "100%", transition: "border-color 0.15s",
          ...props.style
        }}
      />
      {error && (
        <span style={{ fontSize: "0.75rem", color: "var(--danger)", display: "flex", alignItems: "center", gap: "4px" }}>
          <AlertCircle size={12} />{error}
        </span>
      )}
    </div>
  );
}

/* ── Select ─────────────────────────────────────────────────── */
export function Select({ label, error, children, ...props }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
      {label && (
        <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)" }}>
          {label}
        </label>
      )}
      <select
        {...props}
        style={{
          background: "var(--bg-surface)", border: `1px solid ${error ? "var(--danger)" : "var(--border)"}`,
          borderRadius: "var(--radius-sm)", color: "var(--text-primary)",
          padding: "9px 12px", fontSize: "0.875rem", fontFamily: "inherit",
          outline: "none", width: "100%", cursor: "pointer",
          ...props.style
        }}
      >
        {children}
      </select>
      {error && (
        <span style={{ fontSize: "0.75rem", color: "var(--danger)" }}>{error}</span>
      )}
    </div>
  );
}

/* ── Spinner ─────────────────────────────────────────────────── */
export function Spinner({ size = 32 }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "48px" }}>
      <Loader2 size={size} style={{ animation: "spin 1s linear infinite", color: "var(--accent)" }} />
    </div>
  );
}

/* ── EmptyState ─────────────────────────────────────────────── */
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: "64px 24px", gap: "12px", textAlign: "center"
    }}>
      {Icon && (
        <div style={{
          width: 56, height: 56, borderRadius: "50%",
          background: "var(--bg-elevated)", display: "flex",
          alignItems: "center", justifyContent: "center",
          border: "1px solid var(--border)"
        }}>
          <Icon size={24} color="var(--text-muted)" />
        </div>
      )}
      <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)" }}>{title}</h3>
      {description && (
        <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", maxWidth: 360 }}>{description}</p>
      )}
      {action && <div style={{ marginTop: "8px" }}>{action}</div>}
    </div>
  );
}

/* ── Card ────────────────────────────────────────────────────── */
export function Card({ children, style }) {
  return (
    <div style={{
      background: "var(--bg-surface)", border: "1px solid var(--border)",
      borderRadius: "var(--radius)", padding: "20px",
      ...style
    }}>
      {children}
    </div>
  );
}

/* ── Confirm Dialog ─────────────────────────────────────────── */
export function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, loading }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="400px">
      <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginBottom: "20px" }}>
        {message}
      </p>
      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>Delete</Button>
      </div>
    </Modal>
  );
}

/* ── Global spin keyframes ──────────────────────────────────── */
const style = document.createElement("style");
style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } .spin { animation: spin 1s linear infinite; }`;
document.head.appendChild(style);
