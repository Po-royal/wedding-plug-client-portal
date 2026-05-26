import { useState } from 'react';
import './VendorList.css';
import { Link } from 'react-router-dom';

interface Vendor {
  id: number;
  name: string;
  category: string;
  price: string;
  icon: string;
  rating: number;
  reviews: number;
}

const vendors: Vendor[] = [
  { id: 1, name: 'Pixel Photography', category: 'Photography', price: '₦50K', icon: '📷', rating: 4.8, reviews: 124 },
  { id: 2, name: 'Elegante Attires', category: 'Fashion', price: '₦15K', icon: '👗', rating: 4.6, reviews: 89 },
  { id: 3, name: 'Blossom Florals', category: 'Decoration', price: '₦25K', icon: '💐', rating: 4.7, reviews: 156 },
  { id: 4, name: 'Delish Catering', category: 'Food & Drinks', price: '₦10K/pp', icon: '🍽️', rating: 4.9, reviews: 203 },
  { id: 5, name: 'Grand Venue', category: 'Venue', price: '₦100K', icon: '🏰', rating: 4.5, reviews: 67 },
  { id: 6, name: 'Melody Minds DJ', category: 'Music & DJ', price: '₦30K', icon: '🎵', rating: 4.8, reviews: 92 },
];

const categories = ['All', 'Photography', 'Fashion', 'Catering', 'Venue'];

const VendorList = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredVendors = activeFilter === 'All' 
    ? vendors 
    : vendors.filter(v => v.category === activeFilter);

  return (
    <section className="vendor-list-container">
      <div className="vendor-list-header">
        <h1 className="vendor-list-title">Available Vendors</h1>
      </div>

      <div className="vendor-filter-bar">
        {categories.map(cat => (
          <button
            key={cat}
            className={`vendor-filter-btn ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="vendor-list">
        {filteredVendors.map(vendor => (
          <Link to="/vendors/profile" key={vendor.id} className="vendor-card">
            <div className="vendor-card-image">{vendor.icon}</div>
            <div className="vendor-card-content">
              <div className="vendor-card-name">{vendor.name}</div>
              <div className="vendor-card-category">{vendor.category}</div>
              
              <div className="vendor-card-rating">
                <span className="vendor-card-stars">{'⭐'.repeat(Math.floor(vendor.rating))}</span>
                <span>{vendor.rating} ({vendor.reviews})</span>
              </div>

              <div className="vendor-card-footer">
                <div className="vendor-card-price">From {vendor.price}</div>
                <button className="vendor-card-btn">View</button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default VendorList;
