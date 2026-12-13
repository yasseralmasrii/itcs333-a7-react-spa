export default function ItemList({ items, onSelect }) {
  if (!items || items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <section aria-label="Items list">
      <h2>All Items</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              padding: '0.75rem',
              marginBottom: '0.5rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
            }}
          >
            <button
              type="button"
              onClick={() => onSelect(item)}
              style={{
                background: 'none',
                border: 'none',
                color: '#0066cc',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
