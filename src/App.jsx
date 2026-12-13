function ItemDetail({ item, onBack }) {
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
        <p>{`Price: $${Number(item.price).toFixed(2)}`}</p>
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

function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setValidationError('Name is required.');
      return;
    }

    setValidationError('');
    setSubmitting(true);

    try {
      const payload = { name: name.trim() };
      if (description.trim()) payload.description = description.trim();

      await onAdd(payload);
      setName('');
      setDescription('');
    } catch (err) {
      setValidationError(err.message || 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Add item form">
      <h2>Add Item</h2>

      <div style={{ marginBottom: '0.75rem' }}>
        <label htmlFor="item-name" style={{ display: 'block', marginBottom: '0.25rem' }}>
          Name *
        </label>
        <input
          id="item-name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (validationError) setValidationError('');
          }}
          placeholder="Item name"
        />
      </div>

      <div style={{ marginBottom: '0.75rem' }}>
        <label htmlFor="item-description" style={{ display: 'block', marginBottom: '0.25rem' }}>
          Description
        </label>
        <input
          id="item-description"
          name="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
        />
      </div>

      {validationError && (
        <p role="alert" style={{ color: 'crimson', margin: '0.5rem 0' }}>
          {validationError}
        </p>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Item'}
      </button>
    </form>
  );
}
