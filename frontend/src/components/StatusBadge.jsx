// Shows a coloured label for statuses like available, on_trip, pending...
export default function StatusBadge({ status }) {
  return <span className={`badge ${status}`}>{status?.replace("_", " ")}</span>;
}
