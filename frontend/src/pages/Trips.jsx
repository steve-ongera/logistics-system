import { useEffect, useState } from "react";
import { api } from "../api";
import Table from "../components/Table.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import PageHeader from "../components/PageHeader.jsx";

const emptyForm = {
  client_id: "",
  truck_id: "",
  driver_id: "",
  origin: "",
  destination: "",
  cargo: "",
  rate: "",
  start_date: "",
};

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [clients, setClients] = useState([]);
  const [trucks, setTrucks] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  // Load everything this page needs
  const loadAll = async () => {
    try {
      const [t, c, tr, d] = await Promise.all([
        api.get("/trips"),
        api.get("/clients"),
        api.get("/trucks"),
        api.get("/drivers"),
      ]);
      setTrips(t);
      setClients(c);
      setTrucks(tr);
      setDrivers(d);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/trips", form);
      setForm(emptyForm);
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const changeStatus = async (id, status) => {
    setError("");
    try {
      await api.patch(`/trips/${id}/status`, { status });
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this trip?")) return;
    setError("");
    try {
      await api.delete(`/trips/${id}`);
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "client_name", label: "Client" },
    { key: "plate_number", label: "Truck" },
    { key: "driver_name", label: "Driver" },
    {
      key: "route",
      label: "Route",
      render: (row) => `${row.origin || "-"} → ${row.destination || "-"}`,
    },
    { key: "cargo", label: "Cargo" },
    {
      key: "rate",
      label: "Rate (KES)",
      render: (row) => (row.rate ? Number(row.rate).toLocaleString() : "-"),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];

  // Only trucks and drivers that are free can be picked for a new trip
  const availableTrucks = trucks.filter((t) => t.status === "available");
  const availableDrivers = drivers.filter((d) => d.status === "available");

  return (
    <div>
      <PageHeader
        icon="bi-signpost-split"
        title="Trips"
        subtitle="Assign trucks and drivers to client jobs"
      />

      {error && (
        <div className="error">
          <i className="bi bi-exclamation-triangle"></i> {error}
        </div>
      )}

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-plus-circle"></i> Create New Trip
        </h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Client *
            <select name="client_id" value={form.client_id} onChange={handleChange} required>
              <option value="">Select client</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </label>
          <label>
            Truck *
            <select name="truck_id" value={form.truck_id} onChange={handleChange} required>
              <option value="">Select truck</option>
              {availableTrucks.map((t) => (
                <option key={t.id} value={t.id}>{t.plate_number} ({t.type})</option>
              ))}
            </select>
          </label>
          <label>
            Driver *
            <select name="driver_id" value={form.driver_id} onChange={handleChange} required>
              <option value="">Select driver</option>
              {availableDrivers.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </label>
          <label>
            Origin
            <input name="origin" value={form.origin} onChange={handleChange} />
          </label>
          <label>
            Destination
            <input name="destination" value={form.destination} onChange={handleChange} />
          </label>
          <label>
            Cargo
            <input name="cargo" value={form.cargo} onChange={handleChange} />
          </label>
          <label>
            Rate (KES)
            <input type="number" name="rate" value={form.rate} onChange={handleChange} />
          </label>
          <label>
            Start Date
            <input type="date" name="start_date" value={form.start_date} onChange={handleChange} />
          </label>
          <button type="submit">
            <i className="bi bi-plus-lg"></i> Create Trip
          </button>
        </form>
      </div>

      <div className="card">
        <h3 className="card-title">
          <i className="bi bi-list-ul"></i> All Trips
        </h3>
        <Table
          columns={columns}
          rows={trips}
          renderActions={(row) => (
            <>
              {row.status === "pending" && (
                <button className="small" onClick={() => changeStatus(row.id, "in_progress")}>
                  <i className="bi bi-play-fill"></i> Start
                </button>
              )}
              {row.status === "in_progress" && (
                <button className="success small" onClick={() => changeStatus(row.id, "completed")}>
                  <i className="bi bi-check-lg"></i> Complete
                </button>
              )}
              <button className="danger small" onClick={() => handleDelete(row.id)}>
                <i className="bi bi-trash"></i> Delete
              </button>
            </>
          )}
        />
      </div>
    </div>
  );
}
