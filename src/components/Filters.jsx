import React from 'react';

const categories = ['STARTER', 'MAIN COURSE', 'SIDES', 'DESSERT'];

export default function Filters({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange
}) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            style={{
              padding: '8px 12px',
              borderRadius: 6,
              border: activeCategory === cat ? '2px solid #2563eb' : '1px solid #ddd',
              background: activeCategory === cat ? '#e6f0ff' : '#fff',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
        <button
          onClick={() => onCategoryChange(null)}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #ddd', cursor: 'pointer' }}
        >
          ALL
        </button>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={e => onSearchChange(e.target.value)}
          style={{ padding: 8, flex: 1, borderRadius: 6, border: '1px solid #ccc' }}
        />

        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="checkbox" checked={vegOnly} onChange={e => onVegOnlyChange(e.target.checked)} />
          Veg only
        </label>
      </div>
    </div>
  );
}