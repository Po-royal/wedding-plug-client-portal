// src/pages/client/Home/Home.tsx
import React from 'react';
import './Home.css';
import DealCard from '../../../components/Deals Card/DealsCard';
import EventCard from '../../../components/EventCard/EventCard';
import Button from '../../../components/Button/Button';
import { Link } from 'react-router-dom';

interface Deal {
  icon: string;
  vendorName: string;
  category: string;
  discount: string;
}

const deals: Deal[] = [
  {
    icon: "📷",
    vendorName: "Pixel Photography",
    category: "Photography",
    discount: "20%",
  },
  {
    icon: "👗",
    vendorName: "Elegante Attires",
    category: "Fashion",
    discount: "15%",
  },
  {
    icon: "🍽️",
    vendorName: "Delish Catering",
    category: "Food & Drinks",
    discount: "10%",
  },
  {
    icon: "💐",
    vendorName: "Blossom Florals",
    category: "Decorations",
    discount: "25%",
  },
];

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <div className="home-header">
        <div className="home-greet">Welcome back! 👋</div>
        <div className="home-subtitle">Ready to plan your event today?</div>
      </div>

      <div className="section-title">Your Events</div>
      <div className="events-container">
        <EventCard title="Chloe's wedding" completed={3} total={10} />
        <EventCard title="Birthday Party" completed={5} total={12} />
        <EventCard title="Corporate Event" completed={7} total={15} />
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        <Link to="/vendors" style={{ flex: 1 }}>
          <Button text="Explore Vendors" />
        </Link>
        <Link to="/planner" style={{ flex: 1 }}>
          <Button text="View Planner" />
        </Link>
      </div>

      <div className="section-title">Today's Hot Deals</div>
      <div className="deals-container">
        {deals.map((deal, index) => (
          <DealCard
            key={index}
            icon={deal.icon}
            vendorName={deal.vendorName}
            category={deal.category}
            discount={deal.discount}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
