import React, { useState } from 'react';
import Filters from './components/Filters.jsx';
import DishList from './components/DishList.jsx';
import IngredientModal from './components/IngredientModal.jsx';
import { dishes } from './data/mockDishes';

export default function App() {
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [modalDish, setModalDish] = useState(null);

  const filteredDishes = dishes.filter(dish => {
    if (activeCategory && dish.mealType !== activeCategory) return false;
    if (vegOnly && dish.type !== 'VEG') return false;
    if (searchTerm && !dish.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const handleAddDish = (id) => {
    setSelectedDishes(prev => [...prev, id]);
  };

  const handleRemoveDish = (id) => {
    setSelectedDishes(prev => prev.filter(d => d !== id));
  };

  const handleViewIngredients = (dish) => {
    setModalDish(dish);
  };

  const selectedDishObjects = dishes.filter(d => selectedDishes.includes(d.id));

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
      <h1>Party Menu Planner</h1>
      <Filters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        onVegOnlyChange={setVegOnly}
      />
      <DishList
        dishes={filteredDishes}
        onAddDish={handleAddDish}
        onRemoveDish={handleRemoveDish}
        selectedDishes={selectedDishes}
        onViewIngredients={handleViewIngredients}
      />
      <h2>Selected Dishes ({selectedDishes.length})</h2>
      {selectedDishObjects.length > 0 ? (
        <ul>
          {selectedDishObjects.map(d => <li key={d.id}>{d.name}</li>)}
        </ul>
      ) : (
        <p>No dishes selected yet.</p>
      )}
      <IngredientModal dish={modalDish} onClose={() => setModalDish(null)} />
    </div>
  );
}
