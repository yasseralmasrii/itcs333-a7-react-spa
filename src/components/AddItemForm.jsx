import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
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
      if (price !== '') payload.price = Number(price);
      if (description.trim()) payload.description = description.trim();

      await onAdd(payload);
      setName('');
      setPrice('');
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
        <label htmlFor="item-price" style={{ display: 'block', marginBottom: '0.25rem' }}>
          Price
        </label>
        <input
          id="item-price"
          name="price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="0.00"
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
