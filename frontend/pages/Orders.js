import React, { useEffect, useState } from "react";
import { Plus, Trash2, ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";
import { orderApi, customerApi } from "../services/api";
import {
  Button,
  Modal,
  Spinner,
  EmptyState,
  ConfirmDialog,
} from "../components/UI";

function OrderForm({ customers = [], onSubmit, loading }) {
  const [form, setForm] = useState({
    customer_id: "",
    total_amount: "",
    status: "Approved",
    notes: "",
  });

  const handleSubmit = () => {
    if (!form.customer_id) {
      toast.error("Select a customer");
      return;
    }

    if (!form.total_amount) {
      toast.error("Enter total amount");
      return;
    }

    onSubmit({
      customer_id: Number(form.customer_id),
      total_amount: Number(form.total_amount),
      status: form.status,
      notes: form.notes,
    });
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      <label>Customer</label>

      <select
        value={form.customer_id}
        onChange={(e) =>
          setForm({
            ...form,
            customer_id: e.target.value,
          })
        }
      >
        <option value="">Select Customer</option>

        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>
            {customer.full_name}
          </option>
        ))}
      </select>

      <label>Total Amount</label>

      <input
        type="number"
        value={form.total_amount}
        onChange={(e) =>
          setForm({
            ...form,
            total_amount: e.target.value,
          })
        }
      />

      <label>Status</label>

      <select
        value={form.status}
        onChange={(e) =>
          setForm({
            ...form,
            status: e.target.value,
          })
        }
      >
        <option value="Approved">Approved</option>
        <option value="Pending">Pending</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <label>Notes</label>

      <textarea
        rows={3}
        value={form.notes}
        onChange={(e) =>
          setForm({
            ...form,
            notes: e.target.value,
          })
        }
      />

      <Button
        variant="primary"
        onClick={handleSubmit}
        loading={loading}
      >
        Create Order
      </Button>
    </div>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [showCreate, setShowCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderApi.getAll();
      setOrders(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const loadCustomers = async () => {
    try {
      const data = await customerApi.getAll();
      setCustomers(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load customers");
    }
  };

  useEffect(() => {
    loadOrders();
    loadCustomers();
  }, []);

  const handleCreate = async (order) => {
    try {
      setSubmitting(true);

      await orderApi.create(order);

      toast.success("Order created");

      setShowCreate(false);

      loadOrders();
    } catch (err) {
      console.error(err);

      toast.error(
        err?.response?.data?.detail || "Failed to create order"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);

      await orderApi.delete(deleteTarget.id);

      toast.success("Order deleted");

      setDeleteTarget(null);

      loadOrders();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      <Button
        variant="primary"
        icon={<Plus size={15} />}
        onClick={() => setShowCreate(true)}
      >
        Create Order
      </Button>

      {loading ? (
        <Spinner />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={ShoppingCart}
          title="No Orders Found"
        />
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer ID</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer_id}</td>
                <td>₹{order.total_amount}</td>
                <td>{order.status}</td>
                <td>{order.notes}</td>

                <td>
                  <Button
                    size="sm"
                    variant="danger"
                    icon={<Trash2 size={13} />}
                    onClick={() => setDeleteTarget(order)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        title="Create Order"
      >
        <OrderForm
          customers={customers}
          onSubmit={handleCreate}
          loading={submitting}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Order"
        message={`Delete Order #${deleteTarget?.id}?`}
      />
    </div>
  );
}