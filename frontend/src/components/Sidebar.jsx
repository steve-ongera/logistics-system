import { NavLink } from "react-router-dom";

// Menu items grouped into sections. Icons come from Bootstrap Icons.
const menu = [
  {
    section: "Main",
    items: [{ to: "/", label: "Dashboard", icon: "bi-speedometer2" }],
  },
  {
    section: "Management",
    items: [
      { to: "/clients", label: "Clients", icon: "bi-building" },
      { to: "/trucks", label: "Trucks", icon: "bi-truck" },
      { to: "/drivers", label: "Drivers", icon: "bi-person-vcard" },
    ],
  },
  {
    section: "Operations",
    items: [{ to: "/trips", label: "Trips", icon: "bi-signpost-split" }],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-brand">
        <i className="bi bi-truck-front-fill"></i>
        <span>Truck Hire</span>
      </div>

      <nav className="sidebar-nav">
        {menu.map((group) => (
          <div key={group.section}>
            <div className="sidebar-section">{group.section}</div>
            {group.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <i className={`bi ${item.icon}`}></i>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">Logistics System v1.0</div>
    </aside>
  );
}
