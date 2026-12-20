import { useEffect, useState } from "react";
import { api } from "../api";
import Table from "../components/Table.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import PageHeader from "../components/PageHeader.jsx";

const emptyForm = { name: "", phone: "", license_no: "", status: "available" };

export default function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const loadDrivers = async () => {
    try {
      setDrivers(await api.get("/drivers"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadDrivers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/drivers", form);
      setForm(emptyForm);
      loadDrivers();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this driver?")) return;
    setError("");
    try {
      await api.delete(`/drivers/${id}`);
      loadDrivers();
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "phone", label: "Phone" },
    { key: "license_no", label: "Licence No." },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        icon="bi-person-vcard"
        title="Drivers"
        subtitle="Drivers who operate your trucks"
      />

      {error && (
        <div className="error">
          <i className="bi bi-exclamation-triangle"></i> {error}
        </div>
      )}

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-plus-circle"></i> Add New Driver
        </h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Name *
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Licence No.
            <input name="license_no" value={form.license_no} onChange={handleChange} />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="available">Available</option>
              <option value="off_duty">Off duty</option>
            </select>
          </label>
          <button type="submit">
            <i className="bi bi-plus-lg"></i> Add Driver
          </button>
        </form>
      </div>

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-list-ul"></i> All Drivers
        </h3>
        <Table
          columns={columns}
          rows={drivers}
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
