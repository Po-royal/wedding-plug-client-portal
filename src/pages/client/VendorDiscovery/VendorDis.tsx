import { Link } from 'react-router-dom';
import { Header } from '../shared/ScreenHeader';
import { vendors } from '../shared/screenData';

const VendorDis = () => {
  return (
    <section className="wp-screen">
      <Header title="Wedding Plug" />
      <div className="wp-page">
        <input className="wp-search" placeholder="Search MC & Music" />
        <div className="wp-segments">
          <button className="wp-chip active">All</button>
          <button className="wp-chip">Top rated</button>
          <button className="wp-chip">Budget</button>
          <button className="wp-chip">Deals</button>
        </div>
        <div className="wp-list">
          {vendors.map((vendor) => (
            <Link className="wp-list-row" to="/vendors/profile" key={vendor.name}>
              <div className="wp-avatar" />
              <div className="wp-list-main">
                <div className="wp-list-title">{vendor.name}</div>
                <div className="wp-list-meta">Star {vendor.rating} - {vendor.category} - {vendor.location}</div>
              </div>
              <span aria-hidden="true">&#9825;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VendorDis;
