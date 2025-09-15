import React from 'react';
import DishCard from './DishCard.jsx';

export default function DishList({ dishes, onAddDish, onRemoveDish, selectedDishes, onViewIngredients }) {
  if (!dishes.length) return <p>No dishes match your filters.</p>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
      {dishes.map(d => (
        <DishCard
          key={d.id}
          dish={d}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          isSelected={selectedDishes.includes(d.id)}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}