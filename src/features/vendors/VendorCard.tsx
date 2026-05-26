// /src/features/vendors/VendorCard.tsx
import React from 'react';

interface VendorCardProps {
  name: string;
  category: string;
  rating: number;
  price: string;
}

const VendorCard: React.FC<VendorCardProps> = ({ name, category, rating, price }) => {
  return (
    <div className="card">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
        <div>
          <h4 style={{ margin: '0 0 6px 0', fontSize: '1.125rem', color: '#111827' }}>
            {name}
          </h4>
          <span style={{ 
            display: 'inline-block', 
            backgroundColor: '#f3f4f6', 
            color: '#4b5563', 
            fontSize: '0.75rem', 
            fontWeight: 500, 
            padding: '4px 8px', 
            borderRadius: '12px',
            marginBottom: '16px'
          }}>
            {category}
          </span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          borderTop: '1px solid #f3f4f6', 
          paddingTop: '12px',
          marginTop: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: '#fbbf24' }}>★</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>
              {rating.toFixed(1)}
            </span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{  fontSize: '0.75rem', color: '#6b7280' }}>Base Price</span>
            <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#10b981' }}>
              {price}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorCard;