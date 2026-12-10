import Icon from './Icon.jsx';

// useApi sonucunun dört hâlini tek yerde çizer: yükleniyor, hata, boş, veri.
// children bir fonksiyondur ve yalnızca veri geldiğinde çağrılır.
export default function AsyncState({
  state,
  isEmpty,
  emptyText,
  lines = 3,
  children
}) {
  if (state.error) {
    return (
      <div className="state state-error" role="alert">
        <Icon name="alert" />
        <div>
          <strong>Veri alınamadı</strong>
          <p>{state.error.message}</p>
        </div>
        <button type="button" className="btn btn-soft" onClick={state.reload}>
          Tekrar dene
        </button>
      </div>
    );
  }

  if (state.data == null) {
    return (
      <div className="state state-loading" aria-busy="true">
        <span className="visually-hidden">Yükleniyor</span>
        {Array.from({ length: lines }, (_, index) => (
          <span key={index} className="skeleton" />
        ))}
      </div>
    );
  }

  if (isEmpty?.(state.data)) {
    return <p className="state state-empty">{emptyText}</p>;
  }

  return children(state.data);
}
