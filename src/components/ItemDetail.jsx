export default function ItemDetail({ item, onBack }) {
  return (
    <section
      aria-label="Item details"
      style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '4px' }}
    >
      <button type="button" onClick={onBack} style={{ marginBottom: '1rem' }}>
        ← Back to list
      </button>

      <h2>{item.name}</h2>

      {item.price !== undefined && (
        <p>
          <strong>Price:</strong> ${Number(item.price).toFixed(2)}
        </p>
      )}

      {item.description && <p>{item.description}</p>}

      <dl>
        {Object.entries(item).map(([key, value]) => {
          if (['id', 'name', 'price', 'description'].includes(key)) return null;
          return (
            <div key={key} style={{ marginBottom: '0.25rem' }}>
              <dt style={{ fontWeight: 'bold', display: 'inline' }}>{key}: </dt>
              <dd style={{ display: 'inline', margin: 0 }}>{String(value)}</dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
