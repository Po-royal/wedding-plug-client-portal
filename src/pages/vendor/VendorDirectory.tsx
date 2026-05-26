// /src/pages/VendorDirectory.tsx
import React, { useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import VendorCard from '../../features/vendors/VendorCard';
import { formatCurrency } from '../../utils/formatCurrency';

interface VendorData {
  id: string;
  name: string;
  category: string;
  rating: number;
  basePrice: number;
}

const VendorDirectory: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { data: vendors, loading, error } = useFetch<VendorData[]>('/vendors');

  const staticCategories = ['All', 'Venues', 'Photography', 'Catering', 'Floral Design', 'Music & Entertainment'];

  const filteredVendors = vendors?.filter(vendor => 
    selectedCategory === 'All' || vendor.category === selectedCategory
  ) || [];

  return (
    <div>
      <h2 style={{ marginTop: 0, color: '#111827' }}>Marketplace Supplier Directory</h2>
      <p style={{ color: '#4b5563', marginBottom: '24px' }}>Browse through verified and rated event planning professionals.</p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
        {staticCategories.map(category => (
          <button 
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: '1px solid #d1d5db',
              cursor: 'pointer',
              backgroundColor: selectedCategory === category ? '#f43f5e' : '#fff',
              color: selectedCategory === category ? '#fff' : '#374151',
              fontWeight: 500,
              transition: 'all 0.2s'
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {loading && <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>Fetching active marketplace items...</div>}
      
      {error && <div style={{ color: '#ef4444', padding: '16px', backgroundColor: '#fef2f2', borderRadius: '6px' }}>Failed to retrieve directory listings: {error}</div>}

      {!loading && !error && filteredVendors.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>No active suppliers found in this specific domain layout category.</div>
      )}

      <div className="vendor-grid">
        {filteredVendors.map(vendor => (
          <VendorCard 
            key={vendor.id}
            name={vendor.name}
            category={vendor.category}
            rating={vendor.rating}
            price={formatCurrency(vendor.basePrice)}
          />
        ))}
      </div>
    </div>
  );
};

export default VendorDirectory;