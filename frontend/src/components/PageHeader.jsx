// Title block shown at the top of each page.
export default function PageHeader({ icon, title, subtitle }) {
  return (
    <div className="page-header">
      <div className="icon-circle">
        <i className={`bi ${icon}`}></i>
      </div>
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}
