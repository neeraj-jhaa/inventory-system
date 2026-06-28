import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Users, Search } from "lucide-react";
import toast from "react-hot-toast";
import { customerApi } from "../services/api";
import {
  Button,
  Modal,
  Input,
  Spinner,
  EmptyState,
  ConfirmDialog
} from "../components/UI";

function CustomerForm({ initial, onSubmit, loading }) {
  const [form, setForm] = useState(
    initial || { full_name: "", email: "", phone: "" }
  );
  const [errors, setErrors] = useState({});

  const set = (key, value) => {
    setForm(f => ({ ...f, [key]: value }));
    setErrors(e => ({ ...e, [key]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <Input
        label="Full Name *"
        value={form.full_name}
        onChange={e => set("full_name", e.target.value)}
        placeholder="e.g. John Doe"
        error={errors.full_name}
      />
      <Input
        label="Email *"
        type="email"
        value={form.email}
        onChange={e => set("email", e.target.value)}
        placeholder="e.g. john@example.com"
        error={errors.email}
      />
      <Input
        label="Phone"
        value={form.phone}
        onChange={e => set("phone", e.target.value)}
        placeholder="e.g. +91 9876543210"
        error={errors.phone}
      />
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
        <Button variant="primary" onClick={handleSubmit} loading={loading}>
          {initial ? "Save Changes" : "Create Customer"}
        </Button>
      </div>
    </div>
  );
}

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);
    customerApi.getAll()
      .then(setCustomers)
      .catch(() => toast.error("Failed to load customers"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (data) => {
    setSubmitting(true);
    try {
      await customerApi.create(data);
      toast.success("Customer created!");
      setShowCreate(false);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.detail || e.message);
    } finally { setSubmitting(false); }
  };

  const handleUpdate = async (data) => {
    setSubmitting(true);
    try {
      await customerApi.update(editCustomer.id, data);
      toast.success("Customer updated!");
      setEditCustomer(null);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.detail || e.message);
    } finally { setSubmitting(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await customerApi.delete(deleteTarget.id);
      toast.success("Customer deleted");
      setDeleteTarget(null);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Delete failed");
    } finally { setDeleting(false); }
  };

  const filtered = customers.filter(c =>
    c.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search)
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
          <Search size={15} style={{ position: "absolute", left: "11px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            style={{
              width: "100%", background: "var(--bg-surface)", border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)", color: "var(--text-primary)", padding: "8px 12px 8px 34px",
              fontSize: "0.875rem", fontFamily: "inherit", outline: "none"
            }}
          />
        </div>
        <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowCreate(true)}>
          Add Customer
        </Button>
      </div>

      {/* Table */}
      <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
        {loading ? <Spinner /> : !filtered.length ? (
          <EmptyState
            icon={Users}
            title="No customers found"
            description={search ? "Try a different search term" : "Add your first customer to get started"}
            action={!search && <Button variant="primary" icon={<Plus size={14} />} onClick={() => setShowCreate(true)}>Add Customer</Button>}
          />
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--bg-elevated)", borderBottom: "1px solid var(--border)" }}>
                  {["Name", "Email", "Phone", "Joined", "Actions"].map(h => (
                    <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: "0.72rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, i) => (
                  <tr key={c.id}
                    style={{ borderTop: i > 0 ? "1px solid var(--border-light)" : "none" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--bg-elevated)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "13px 16px", fontWeight: 500 }}>{c.full_name}</td>
                    <td style={{ padding: "13px 16px", color: "var(--text-secondary)", fontSize: "0.875rem" }}>{c.email}</td>
                    <td style={{ padding: "13px 16px", color: "var(--text-secondary)", fontSize: "0.875rem" }}>{c.phone || "—"}</td>
                    <td style={{ padding: "13px 16px", color: "var(--text-muted)", fontSize: "0.8rem" }}>
                      {c.created_at ? new Date(c.created_at).toLocaleDateString() : "—"}
                    </td>
                    <td style={{ padding: "13px 16px" }}>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <Button size="sm" variant="ghost" icon={<Pencil size={13} />} onClick={() => setEditCustomer(c)}>Edit</Button>
                        <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={() => setDeleteTarget(c)}>Delete</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Add Customer">
        <CustomerForm onSubmit={handleCreate} loading={submitting} />
      </Modal>

      <Modal isOpen={!!editCustomer} onClose={() => setEditCustomer(null)} title="Edit Customer">
        {editCustomer && <CustomerForm initial={editCustomer} onSubmit={handleUpdate} loading={submitting} />}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete} loading={deleting}
        title="Delete Customer"
        message={`Are you sure you want to delete "${deleteTarget?.full_name}"? This cannot be undone.`}
      />
    </div>
  );
}
