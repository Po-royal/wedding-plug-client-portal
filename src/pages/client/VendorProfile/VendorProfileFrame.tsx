import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../shared/ScreenHeader';

const tabs = [
  { label: 'Services', route: '/vendors/profile' },
  { label: 'Portfolio', route: '/vendors/profile/portfolio' },
  { label: 'Reviews', route: '/vendors/profile/reviews' },
  { label: 'FAQs', route: '/vendors/profile/faqs' },
];

interface VendorProfileFrameProps {
  activeTab: string;
  children: ReactNode;
}

const VendorProfileFrame = ({ activeTab, children }: VendorProfileFrameProps) => {
  return (
    <section className="wp-screen">
      <div className="wp-vendor-photo"><Header back /></div>
      <div className="wp-vendor-profile">
        <div className="wp-profile-card">
          <h2 style={{ margin: 0 }}>Elegant Wedding</h2>
          <p className="wp-list-meta">Dar es salaam</p>
          <div className="wp-actions">
            <Link className="wp-action" to="/chats/thread">Call</Link>
            <Link className="wp-action" to="/chats/thread">Chat</Link>
            <button className="wp-action" type="button">&#9825;</button>
            <button className="wp-action" type="button">Share</button>
          </div>
          <p style={{ fontSize: 12 }}>
            A trusted wedding vendor for photography, decor and event planning support.
          </p>
          <p style={{ color: '#c97857', marginTop: 10 }}>
            Star 4.9 <span className="wp-list-meta">Starting from TZS 350,000</span>
          </p>
        </div>
        <nav className="wp-tabs">
          {tabs.map((tab) => (
            <Link
              className={`wp-tab ${activeTab === tab.label ? 'active' : ''}`}
              to={tab.route}
              key={tab.label}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </section>
  );
};

export default VendorProfileFrame;
