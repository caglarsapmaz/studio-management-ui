import PageHeader from '../components/PageHeader.jsx';
import NavLink from '../components/NavLink.jsx';

export default function NotFoundPage() {
  return (
    <>
      <PageHeader
        title="Sayfa bulunamadı"
        description="Aradığınız adres panelde yok. Menüden bir sayfa seçebilirsiniz."
      />
      <section className="panel">
        <NavLink to="/" className="btn btn-primary">
          Genel Bakış'a dön
        </NavLink>
      </section>
    </>
  );
}
