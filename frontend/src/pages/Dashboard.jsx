import { useEffect, useState } from "react";
import { api } from "../api";
import PageHeader from "../components/PageHeader.jsx";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/dashboard")
      .then(setStats)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="error">
        <i className="bi bi-exclamation-triangle"></i> {error}
      </div>
    );
  }
  if (!stats) return <p>Loading...</p>;

  const items = [
    { label: "Total Clients", value: stats.total_clients, icon: "bi-building", color: "blue" },
    { label: "Total Trucks", value: stats.total_trucks, icon: "bi-truck", color: "purple" },
    { label: "Available Trucks", value: stats.available_trucks, icon: "bi-check-circle", color: "green" },
    { label: "Available Drivers", value: stats.available_drivers, icon: "bi-person-check", color: "teal" },
    { label: "Pending Trips", value: stats.pending_trips, icon: "bi-hourglass-split", color: "orange" },
    { label: "Active Trips", value: stats.active_trips, icon: "bi-geo-alt", color: "blue" },
    { label: "Completed Trips", value: stats.completed_trips, icon: "bi-flag", color: "green" },
    {
      label: "Revenue (KES)",
      value: Number(stats.total_revenue).toLocaleString(),
      icon: "bi-cash-coin",
      color: "red",
    },
  ];

  return (
    <div>
      <PageHeader
        icon="bi-speedometer2"
        title="Dashboard"
        subtitle="Overview of your fleet and trips"
      />

      <div className="stats">
        {items.map((item) => (
          <div className="stat" key={item.label}>
            <div className={`stat-icon ${item.color}`}>
              <i className={`bi ${item.icon}`}></i>
            </div>
            <div>
              <div className="number">{item.value}</div>
              <div className="label">{item.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
