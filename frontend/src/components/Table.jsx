// Reusable table.
// columns: [{ key: "name", label: "Name", render: (row) => ... (optional) }]
// renderActions: optional function that returns buttons for each row
export default function Table({ columns, rows, renderActions }) {
  if (rows.length === 0) {
    return (
      <div className="empty">
        <i className="bi bi-inbox"></i>
        No records yet.
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {renderActions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              {renderActions && <td>{renderActions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
