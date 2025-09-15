import React from 'react';

export default function DishCard({ dish, onAddDish, onRemoveDish, isSelected, onViewIngredients }) {
  return (
    <div style={{ display: 'flex', gap: 12, border: '1px solid #eee', padding: 12, borderRadius: 8, alignItems: 'center' }}>
      <img src={dish.image} alt={dish.name} style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 6 }} />

      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '0 0 6px 0' }}>{dish.name}</h3>
        <p style={{ margin: 0, fontSize: 14, color: '#444' }}>{dish.description}</p>
        <div style={{ marginTop: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, padding: '4px 8px', borderRadius: 999, border: '1px solid #ddd' }}>{dish.type}</span>
          <span style={{ fontSize: 12, padding: '4px 8px', borderRadius: 999, border: '1px solid #ddd' }}>{dish.mealType}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
        <button
          onClick={() => (isSelected ? onRemoveDish(dish.id) : onAddDish(dish.id))}
          style={{ padding: '8px 12px', borderRadius: 6, cursor: 'pointer' }}
        >
          {isSelected ? 'Remove' : 'Add'}
        </button>

        <button onClick={() => onViewIngredients(dish)} style={{ padding: '6px 10px', borderRadius: 6, cursor: 'pointer' }}>
          Ingredients
        </button>
      </div>
    </div>
  );
}





// Optional: basic styles (you can move this to src/index.css)
// body { background: #fafafa; }