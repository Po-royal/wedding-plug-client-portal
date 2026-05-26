// /src/features/vendors/VendorFilters.tsx
import React from 'react';

interface VendorFiltersProps {
  currentCategory: string;
  onSelectCategory: (category: string) => void;
  maxPrice: number;
  onChangeMaxPrice: (price: number) => void;
}

export const VendorFilters: React.FC<VendorFiltersProps> = ({
  currentCategory,
  onSelectCategory,
  maxPrice,
  onChangeMaxPrice,
}) => {
  const categories = ['All', 'Venues', 'Photography', 'Catering', 'Floral Design'];

  return (
    <div className="card" style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h4 style={{ margin: '0 0 12px 0' }}>Filter by Specialty</h4>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: '1px solid #d1d5db',
                cursor: 'pointer',
                backgroundColor: currentCategory === cat ? '#f43f5e' : '#fff',
                color: currentCategory === cat ? '#fff' : '#374151',
                fontWeight: 500
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: '300px' }}>
        <h4 style={{ margin: '0 0 8px 0' }}>Budget Cutoff Limit</h4>
        <input 
          type="range" 
          min="1000000" 
          max="50000000" 
          step="1000000" 
          value={maxPrice} 
          onChange={e => onChangeMaxPrice(parseInt(e.target.value))} 
          style={{ width: '100%', accentColor: '#f43f5e' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: '#6b7280', marginTop: '4px' }}>
          <span>1,000,000 TZS</span>
          <span style={{ fontWeight: 'bold', color: '#111827' }}>{maxPrice.toLocaleString()} TZS</span>
        </div>
      </div>
    </div>
  );
};