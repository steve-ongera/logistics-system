import { useEffect, useState } from "react";
import { api } from "../api";
import Table from "../components/Table.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import PageHeader from "../components/PageHeader.jsx";

const emptyForm = { plate_number: "", type: "", capacity_tons: "", status: "available" };

export default function Trucks() {
  const [trucks, setTrucks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const loadTrucks = async () => {
    try {
      setTrucks(await api.get("/trucks"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadTrucks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/trucks", form);
      setForm(emptyForm);
      loadTrucks();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this truck?")) return;
    setError("");
    try {
      await api.delete(`/trucks/${id}`);
      loadTrucks();
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "plate_number", label: "Plate Number" },
    { key: "type", label: "Type" },
    { key: "capacity_tons", label: "Capacity (tons)" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div>
      <PageHeader
        icon="bi-truck"
        title="Trucks"
        subtitle="Your fleet of hire trucks"
      />

      {error && (
        <div className="error">
          <i className="bi bi-exclamation-triangle"></i> {error}
        </div>
      )}

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-plus-circle"></i> Add New Truck
        </h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Plate Number *
            <input name="plate_number" value={form.plate_number} onChange={handleChange} required />
          </label>
          <label>
            Type
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="">Select type</option>
              <option value="Tanker">Tanker</option>
              <option value="Flatbed">Flatbed</option>
              <option value="Box truck">Box truck</option>
              <option value="Tipper">Tipper</option>
            </select>
          </label>
          <label>
            Capacity (tons)
            <input type="number" step="0.1" name="capacity_tons" value={form.capacity_tons} onChange={handleChange} />
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="available">Available</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </label>
          <button type="submit">
            <i className="bi bi-plus-lg"></i> Add Truck
          </button>
        </form>
      </div>

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-list-ul"></i> All Trucks
        </h3>
        <Table
          columns={columns}
          rows={trucks}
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
