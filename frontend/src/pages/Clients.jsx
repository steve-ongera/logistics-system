import { useEffect, useState } from "react";
import { api } from "../api";
import Table from "../components/Table.jsx";
import PageHeader from "../components/PageHeader.jsx";

const emptyForm = { name: "", contact_person: "", phone: "", email: "" };

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const loadClients = async () => {
    try {
      setClients(await api.get("/clients"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/clients", form);
      setForm(emptyForm);
      loadClients();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this client?")) return;
    setError("");
    try {
      await api.delete(`/clients/${id}`);
      loadClients();
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "contact_person", label: "Contact Person" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
  ];

  return (
    <div>
      <PageHeader
        icon="bi-building"
        title="Clients"
        subtitle="Companies that hire your trucks"
      />

      {error && (
        <div className="error">
          <i className="bi bi-exclamation-triangle"></i> {error}
        </div>
      )}

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-plus-circle"></i> Add New Client
        </h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Company Name *
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Contact Person
            <input name="contact_person" value={form.contact_person} onChange={handleChange} />
          </label>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </label>
          <button type="submit">
            <i className="bi bi-plus-lg"></i> Add Client
          </button>
        </form>
      </div>

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-list-ul"></i> All Clients
        </h3>
        <Table
          columns={columns}
          rows={clients}
          renderActions={(row) => (
            <button className="danger small" onClick={() => handleDelete(row.id)}>
              <i className="bi bi-trash"></i> Delete
            </button>
          )}
        />
      </div>
    </div>
  );
}
