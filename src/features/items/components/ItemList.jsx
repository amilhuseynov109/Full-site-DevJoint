import { useItems } from '../context/ItemContext';

export const ItemList = () => {
  const { items, deleteItem, error } = useItems();

  return (
    <div className="item-list-container">
      {error && <div className="alert-error">{error}</div>}
      <h3>Siyahı ({items.length})</h3>
      {items.length === 0 ? (
        <p>Siyahı boşdur.</p>
      ) : (
        <div className="item-grid">
          {items.map((item) => (
            <div key={item.id} className="item-card">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <button
                onClick={() => deleteItem(item.id)}
                className="btn-danger"
              >
                Sil
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};