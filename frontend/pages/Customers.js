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
    initial || {
      full_name: "",
      email: "",
      phone: ""
    }
  );

  const [errors, setErrors] = useState({});

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = () => {
    const e = {};

    if (!form.full_name.trim())
      e.full_name = "Name is required";

    if (!form.email.trim())
      e.email = "Email is required";

    if (!form.phone.trim())
      e.phone = "Phone is required";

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
        label="Full Name"
        value={form.full_name}
        onChange={(e) => set("full_name", e.target.value)}
        error={errors.full_name}
      />

      <Input
        label="Email"
        value={form.email}
        onChange={(e) => set("email", e.target.value)}
        error={errors.email}
      />

      <Input
        label="Phone"
        value={form.phone}
        onChange={(e) => set("phone", e.target.value)}
        error={errors.phone}
      />

      <Button
        variant="primary"
        onClick={handleSubmit}
        loading={loading}
      >
        {initial ? "Save Changes" : "Create Customer"}
      </Button>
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

    customerApi
      .getAll()
      .then(setCustomers)
      .catch(() => toast.error("Failed to load customers"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (data) => {
    setSubmitting(true);

    try {
      await customerApi.create(data);

      toast.success("Customer created");

      setShowCreate(false);

      load();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (data) => {
    setSubmitting(true);

    try {
      await customerApi.update(editCustomer.id, data);

      toast.success("Customer updated");

      setEditCustomer(null);

      load();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await customerApi.delete(deleteTarget.id);

      toast.success("Customer deleted");

      setDeleteTarget(null);

      load();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setDeleting(false);
    }
  };

  const filtered = customers.filter(
    (c) =>
      c.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", gap: "12px" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customers..."
        />

        <Button
          variant="primary"
          icon={<Plus size={15} />}
          onClick={() => setShowCreate(true)}
        >
          Add Customer
        </Button>
      </div>

      <div>
        {loading ? (
          <Spinner />
        ) : !filtered.length ? (
          <EmptyState
            icon={Users}
            title="No customers found"
          />
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td>{c.full_name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>

                  <td>
                    <Button
                      size="sm"
                      onClick={() => setEditCustomer(c)}
                    >
                      <Pencil size={13} />
                    </Button>

                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => setDeleteTarget(c)}
                    >
                      <Trash2 size={13} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        title="Add Customer"
      >
        <CustomerForm
          onSubmit={handleCreate}
          loading={submitting}
        />
      </Modal>

      <Modal
        isOpen={!!editCustomer}
        onClose={() => setEditCustomer(null)}
        title="Edit Customer"
      >
        {editCustomer && (
          <CustomerForm
            initial={editCustomer}
            onSubmit={handleUpdate}
            loading={submitting}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Customer"
        message={`Delete ${deleteTarget?.full_name}?`}
      />
    </div>
  );
}
