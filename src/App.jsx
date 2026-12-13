import { useState, useEffect, useCallback } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/items');
      if (!response.ok) {
        throw new Error(`Failed to fetch items (${response.status})`);
      }
      const data = await response.json();
      setItems(data);
    } catch (err) {
      setError(err.message || 'Something went wrong while loading items.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleAddItem = async (newItemData) => {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItemData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create item (${response.status})`);
    }

    const createdItem = await response.json();
    setItems((prevItems) => [...prevItems, createdItem]);
  };

  return (
    <main style={{ maxWidth: '640px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Items</h1>

      <AddItemForm onAdd={handleAddItem} />

      <hr style={{ margin: '1.5rem 0' }} />

      {loading && <p role="status">Loading items...</p>}

      {error && (
        <div role="alert" style={{ color: 'crimson' }}>
          <p>Error: {error}</p>
          <button type="button" onClick={fetchItems}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        selectedItem ? (
          <ItemDetail
            item={selectedItem}
            onBack={() => setSelectedItem(null)}
          />
        ) : (
          <ItemList
            items={items}
            onSelect={(item) => setSelectedItem(item)}
          />
        )
      )}
    </main>
  );
}
