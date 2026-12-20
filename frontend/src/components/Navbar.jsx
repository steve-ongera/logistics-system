import { useLocation } from "react-router-dom";

// The page title shown in the navbar depends on the current URL.
const titles = {
  "/": "Dashboard",
  "/clients": "Clients",
  "/trucks": "Trucks",
  "/drivers": "Drivers",
  "/trips": "Trips",
};

export default function Navbar({ onToggleSidebar }) {
  const location = useLocation();
  const title = titles[location.pathname] || "Logistics";

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn menu-toggle" onClick={onToggleSidebar}>
          <i className="bi bi-list"></i>
        </button>
        <h2 className="topbar-title">{title}</h2>
      </div>

      <div className="topbar-right">
        <span className="topbar-date">
          <i className="bi bi-calendar3"></i> {today}
        </span>
        <button className="icon-btn">
          <i className="bi bi-bell"></i>
          <span className="dot"></span>
        </button>
        <div className="user-box">
          <i className="bi bi-person-circle"></i>
          <div className="text">
            <div className="name">Admin</div>
            <div className="role">Fleet Manager</div>
          </div>
        </div>
      </div>
    </header>
  );
}
