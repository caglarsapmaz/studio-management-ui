// Her sayfanın başlığı aynı biçimde görünsün diye ortak parça.
export default function PageHeader({ title, description, children }) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children && <div className="page-actions">{children}</div>}
    </div>
  );
}
