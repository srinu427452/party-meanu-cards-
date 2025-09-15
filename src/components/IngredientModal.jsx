import React from 'react';

export default function IngredientModal({ dish, onClose }) {
  if (!dish) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: 520, background: '#fff', borderRadius: 8, padding: 20 }}>
        <h2 style={{ marginTop: 0 }}>{dish.name}</h2>
        <p style={{ marginTop: 0 }}>{dish.description}</p>

        <h4>Ingredients</h4>
        <ul>
          {dish.ingredients.map((ing, idx) => (
            <li key={idx}>{ing.name} — {ing.quantity}</li>
          ))}
        </ul>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button onClick={onClose} style={{ padding: '8px 12px', borderRadius: 6 }}>Close</button>
        </div>
      </div>
    </div>
  );
}