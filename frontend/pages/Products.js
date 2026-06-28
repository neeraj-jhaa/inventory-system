import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Package, Search } from "lucide-react";
import toast from "react-hot-toast";
import { productApi } from "../services/api";
import { Button, Modal, Input, Spinner, EmptyState, Badge, ConfirmDialog } from "../components/UI";

function ProductForm({ initial, onSubmit, loading }) {
  const [form, setForm] = useState(
    initial || { name: "", sku: "", price: "", quantity: "", description: "" }
  );
  const [errors, setErrors] = useState({});

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: "" })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.sku.trim()) e.sku = "SKU is required";
    if (!form.price || isNaN(form.price) || Number(form.price) < 0) e.price = "Valid price required";
    if (form.quantity === "" || isNaN(form.quantity) || Number(form.quantity) < 0) e.quantity = "Valid quantity required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit({ ...form, price: parseFloat(form.price), quantity: parseInt(form.quantity) });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <Input label="Product Name *" value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Wireless Keyboard" error={errors.name} />
      <Input label="SKU / Code *" value={form.sku} onChange={e => set("sku", e.target.value)} placeholder="e.g. WK-001" error={errors.sku} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        <Input label="Price ($) *" type="number" min="0" step="0.01" value={form.price} onChange={e => set("price", e.target.value)} placeholder="0.00" error={errors.price} />
        <Input label="Quantity *" type="number" min="0" value={form.quantity} onChange={e => set("quantity", e.target.value)} placeholder="0" error={errors.quantity} />
      </div>
      <Input label="Description" value={form.description} onChange={e => set("description", e.target.value)} placeholder="Optional description" />
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
        <Button variant="primary" onClick={handleSubmit} loading={loading}>
          {initial ? "Save Changes" : "Create Product"}
        </Button>
      </div>
    </div>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = () => {
    setLoading(true);
    productApi.getAll().then(setProducts).catch(() => toast.error("Failed to load products")).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (data) => {
    setSubmitting(true);
    try {
      await productApi.create(data);
      toast.success("Product created!");
      setShowCreate(false);
      load();
    } catch (e) { toast.error(e.message); } finally { setSubmitting(false); }
  };

  const handleUpdate = async (data) => {
    setSubmitting(true);
    try {
      await productApi.update(editProduct.id, data);
      toast.success("Product updated!");
      setEditProduct(null);
      load();
    } catch (e) { toast.error(e.message); } finally { setSubmitting(false); }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await productApi.delete(deleteTarget.id);
      toast.success("Product deleted");
      setDeleteTarget(null);
      load();
    } catch (e) { toast.error(e.message); } finally { setDeleting(false); }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
          <Search size={15} style={{ position: "absolute", left: "11px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search products or SKU..."
            style={{
              width: "100%", background: "var(--bg-surface)", border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)", color: "var(--text-primary)", padding: "8px 12px 8px 34px",
              fontSize: "0.875rem", fontFamily: "inherit", outline: "none"
            }}
          />
        </div>
        <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowCreate(true)}>
          Add Product
        </Button>
      </div>

      {/* Table */}
      <div style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
        {loading ? <Spinner /> : !filtered.length ? (
          <EmptyState icon={Package} title="No products found" description={search ? "Try a different search term" : "Add your first product to get started"} action={!search && <Button variant="primary" icon={<Plus size={14} />} onClick={() => setShowCreate(true)}>Add Product</Button>} />
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--bg-elevated)", borderBottom: "1px solid var(--border)" }}>
                  {["Name", "SKU", "Price", "Stock", "Actions"].map(h => (
                    <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: "0.72rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={p.id} style={{ borderTop: i > 0 ? "1px solid var(--border-light)" : "none", transition: "background 0.1s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "var(--bg-elevated)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "13px 16px" }}>
                      <div style={{ fontWeight: 500, fontSize: "0.875rem" }}>{p.name}</div>
                      {p.description && <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>{p.description}</div>}
                    </td>
                    <td style={{ padding: "13px 16px" }}>
                      <span style={{ fontFamily: "monospace", fontSize: "0.8rem", background: "var(--bg-elevated)", padding: "2px 7px", borderRadius: "4px", border: "1px solid var(--border)" }}>{p.sku}</span>
                    </td>
                    <td style={{ padding: "13px 16px", fontWeight: 600, fontSize: "0.875rem" }}>${p.price.toFixed(2)}</td>
                    <td style={{ padding: "13px 16px" }}>
                      <Badge color={p.quantity === 0 ? "danger" : p.quantity <= 10 ? "warning" : "success"}>
                        {p.quantity} units
                      </Badge>
                    </td>
                    <td style={{ padding: "13px 16px" }}>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <Button size="sm" variant="ghost" icon={<Pencil size={13} />} onClick={() => setEditProduct(p)}>Edit</Button>
                        <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={() => setDeleteTarget(p)}>Delete</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Add New Product">
        <ProductForm onSubmit={handleCreate} loading={submitting} />
      </Modal>

      <Modal isOpen={!!editProduct} onClose={() => setEditProduct(null)} title="Edit Product">
        {editProduct && <ProductForm initial={editProduct} onSubmit={handleUpdate} loading={submitting} />}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete} loading={deleting}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
      />
    </div>
  );
}
