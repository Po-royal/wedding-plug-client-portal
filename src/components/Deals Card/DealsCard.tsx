import React from "react";
import './DealsCard.css';

interface DealCardProps {
  icon: string;          // mfano: "fa-camera"
  vendorName: string;    // mfano: "Pixel Photography"
  category: string;      // mfano: "Photography"
  discount: string;      // mfano: "20%"
}

const DealCard: React.FC<DealCardProps> = ({ icon, vendorName, category, discount }) => {
  return (
    <div className="deal-card">
      <div className="deal-left">
        <i className={`fas ${icon} deal-icon`}></i>
        <div className="deal-text">
          <div className="vendor-name">{vendorName}</div>
          <div className="vendor-category">{category}</div>
        </div>
      </div>
      <div className="deal-tag">{discount} OFF</div>
    </div>
  );
};

export default DealCard;
