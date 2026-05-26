import { Link } from 'react-router-dom';
import './VendorCat.css';
import { useState } from 'react';

interface Category {
  name: string;
  icon: string;
}

const categories: Category[] = [
  { name: 'Photography', icon: '📷' },
  { name: 'Catering', icon: '🍽️' },
  { name: 'Venue', icon: '🏰' },
  { name: 'Decoration', icon: '💐' },
  { name: 'Fashion', icon: '👗' },
  { name: 'Music & DJ', icon: '🎵' },
  { name: 'Makeup artist', icon: '💄' },
  { name: 'Invitation', icon: '📬' },
];

const VendorCat = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="vendor-cat-container">
      <div className="vendor-cat-header">
        <h1 className="vendor-cat-title">Vendor Categories</h1>
        <p className="vendor-cat-subtitle">Find the perfect vendors for your event</p>
      </div>

      <div className="vendor-search-box">
        <span className="vendor-search-icon">🔍</span>
        <input 
          className="vendor-search-input"
          placeholder="Search vendor category"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="vendor-category-grid">
        {filteredCategories.map((category) => (
          <Link className="vendor-category-card" to="/vendors/list" key={category.name}>
            <span className="vendor-category-icon">{category.icon}</span>
            <span className="vendor-category-name">{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default VendorCat;
