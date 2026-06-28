import React, { useEffect, useState } from "react";
import { Plus, Trash2, ShoppingCart, ChevronDown, ChevronUp } from "lucide-react";
import toast from "react-hot-toast";
import { orderApi, customerApi, productApi } from "../services/api";
import {
  Button,
  Modal,
  Input,
  Select,
  Spinner,
  EmptyState,
  ConfirmDialog,
  Badge,
} from "../components/UI";

function OrderForm({ customers = [], products = [], onSubmit, loading }) {
  const [customerId, setCustomerId] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: 1 }]);

  const addItem = () => setItems([...items, { product_id: "", quantity: 1 }]);

  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i));

  const updateItem = (i, key, val) => {
    const updated = [...items];
    updated[i] = { ...updated[i], [key]: val };
    setItems(updated);
  };

  const getProductPrice = (pid) => {
    const p = products.find(p => String(p.id) === String(pid));
    return p ? p.price : 0;
  };

  const getProductStock = (pid) => {
    const p = products.find(p => String(p.id) === String(pid));
    return p ? p.quantity : 0;
  };

  const totalAmount = items.reduce((sum, item) => {
    if (item.product_id && item.quantity) {
      return sum + getProductPrice(item.product_id) * Number(item.quantity);
    }
    return sum;
  }, 0);

  const handleSubmit = () => {
    if (!customerId) { toast.error("Select a customer"); return; }
    const filledItems = items.filter(i => i.product_id && i.quantity > 0);
    if (filledItems.length === 0) { toast.error("Add at least one product"); return; }

    for (const item of filledItems) {
      const stock = getProductStock(item.product_id);
      if (Number(item.quantity) > stock) {
        const p = products.find(p => String(p.id) === String(item.product_id));
        toast.error(`Insufficient stock for "${p?.name}". Available: ${stock}`);
        return;
      }
    }

    onSubmit({
      customer_id: Number(customerId),
      items: filledItems.map(i => ({ product_id: Number(i.product_id), quantity: Number(i.quantity) })),
      notes: notes || undefined,
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Select
        label="Customer *"
        value={customerId}
        onChange={e => setCustomerId(e.target.value)}
      >
        <option value="">Select a customer</option>
        {customers.map(c => (
          <option key={c.id} value={c.id}>{c.full_name} — {c.email}</option>
        ))}
      </Select>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)" }}>Order Items *</label>
          <Button size="sm" variant="ghost" icon={<Plus size={13} />} onClick={addItem}>Add Item</Button>
        </div>

        {items.map((item, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr auto auto auto", gap: 8, marginBottom: 8, alignItems: "flex-end" }}>
            <Select
              value={item.product_id}
              onChange={e => updateItem(i, "product_id", e.target.value)}
            >
              <option value="">Select product</option>
              {products.map(p => (
                <option key={p.id} value={p.id} disabled={p.quantity === 0}>
                  {p.name} — ${p.price.toFixed(2)} (Stock: {p.quantity})
                </option>
              ))}
            </Select>
            <Input
              type="number"
              min="1"
              max={item.product_id ? getProductStock(item.product_id) : 9999}
              value={item.quantity}
              onChange={e => updateItem(i, "quantity", e.target.value)}
              style={{ width: 80 }}
            />
            <span style={{ fontSize: "0.85rem", fontWeight: 600, whiteSpace: "nowrap", alignSelf: "center" }}>
              ${(getProductPrice(item.product_id) * Number(item.quantity || 0)).toFixed(2)}
            </span>
            {items.length > 1 && (
              <Button size="sm" variant="danger" onClick={() => removeItem(i)}><Trash2 size={13} /></Button>
            )}
          </div>
        ))}
      </div>

      <Input
        label="Notes (optional)"
        value={notes}
        onChange={e => setNotes(e.target.value)}
        placeholder="Any special instructions..."
      />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "var(--bg-elevated, #f9fafb)", borderRadius: 8, fontWeight: 600 }}>
        <span>Total</span>
        <span style={{ fontSize: "1.1rem" }}>${totalAmount.toFixed(2)}</span>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
        <Button variant="primary" onClick={handleSubmit} loading={loading}>
          Place Order
        </Button>
      </div>
    </div>
  );
}

function OrderRow({ order }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <tr style={{ borderTop: "1px solid var(--border-light, #f3f4f6)" }}>
        <td style={{ padding: "13px 16px", fontWeight: 600 }}>#{order.id}</td>
        <td style={{ padding: "13px 16px" }}>{order.customer?.full_name || `Customer #${order.customer_id}`}</td>
        <td style={{ padding: "13px 16px", fontWeight: 600 }}>${order.total_amount.toFixed(2)}</td>
        <td style={{ padding: "13px 16px" }}>
          <Badge color={order.status === "pending" ? "warning" : order.status === "cancelled" ? "danger" : "success"}>
            {order.status}
          </Badge>
        </td>
        <td style={{ padding: "13px 16px", color: "var(--text-muted)", fontSize: "0.82rem" }}>{order.notes || "—"}</td>
        <td style={{ padding: "13px 16px", fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {order.items?.length || 0} item(s)
          <button onClick={() => setExpanded(v => !v)} style={{ background: "none", border: "none", cursor: "pointer", marginLeft: 4, verticalAlign: "middle" }}>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </td>
        <td style={{ padding: "13px 16px" }}>
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            {order.created_at ? new Date(order.created_at).toLocaleDateString() : "—"}
          </span>
        </td>
      </tr>
      {expanded && order.items?.length > 0 && (
        <tr>
          <td colSpan={7} style={{ padding: "0 16px 12px 32px", background: "var(--bg-elevated, #f9fafb)" }}>
            <table style={{ width: "100%", fontSize: "0.82rem", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Product", "Qty", "Unit Price", "Subtotal"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "6px 8px", color: "var(--text-muted)", fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {order.items.map(item => (
                  <tr key={item.id}>
                    <td style={{ padding: "5px 8px" }}>{item.product?.name || `Product #${item.product_id}`}</td>
                    <td style={{ padding: "5px 8px" }}>{item.quantity}</td>
                    <td style={{ padding: "5px 8px" }}>${item.unit_price.toFixed(2)}</td>
                    <td style={{ padding: "5px 8px", fontWeight: 600 }}>${item.subtotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </td>
        </tr>
      )}
    </>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const [ordersData, customersData, productsData] = await Promise.all([
        orderApi.getAll(),
        customerApi.getAll(),
        productApi.getAll(),
      ]);
      setOrders(ordersData);
      setCustomers(customersData);
      setProducts(productsData);
    } catch (err) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (orderPayload) => {
    try {
      setSubmitting(true);
      await orderApi.create(orderPayload);
      toast.success("Order placed successfully!");
      setShowCreate(false);
      load();
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Failed to create order");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await orderApi.delete(deleteTarget.id);
      toast.success("Order cancelled and stock restored");
      setDeleteTarget(null);
      load();
    } catch (err) {
      toast.error("Failed to cancel order");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Button variant="primary" icon={<Plus size={15} />} onClick={() => setShowCreate(true)}>
          New Order
        </Button>
      </div>

      <div style={{ background: "var(--bg-surface, #fff)", border: "1px solid var(--border, #e5e7eb)", borderRadius: 10, overflow: "hidden" }}>
        {loading ? (
          <Spinner />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={ShoppingCart}
            title="No orders yet"
            description="Place your first order to get started"
            action={<Button variant="primary" icon={<Plus size={14} />} onClick={() => setShowCreate(true)}>New Order</Button>}
          />
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "var(--bg-elevated, #f9fafb)", borderBottom: "1px solid var(--border, #e5e7eb)" }}>
                  {["Order", "Customer", "Total", "Status", "Notes", "Items", "Date", ""].map(h => (
                    <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: "0.72rem", fontWeight: 600, color: "var(--text-muted, #9ca3af)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <React.Fragment key={order.id}>
                    <OrderRow order={order} />
                    <tr style={{ borderTop: "1px solid var(--border-light, #f3f4f6)" }}>
                      <td colSpan={7} />
                      <td style={{ padding: "8px 16px" }}>
                        <Button size="sm" variant="danger" icon={<Trash2 size={13} />} onClick={() => setDeleteTarget(order)}>
                          Cancel
                        </Button>
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="New Order" maxWidth="600px">
        <OrderForm
          customers={customers}
          products={products}
          onSubmit={handleCreate}
          loading={submitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Cancel Order"
        message={`Cancel Order #${deleteTarget?.id}? Stock will be restored automatically.`}
      />
    </div>
  );
}
