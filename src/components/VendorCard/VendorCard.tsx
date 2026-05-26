// src/components/common/VendorCard/VendorCard.tsx

import './VendorCard.css';
import Button from '../Button/Button';

interface Props {
  name: string;
  category: string;
  rating: string;
  price: string;
}

const VendorCard = ({
  name,
  category,
  rating,
  price,
}: Props) => {
  return (
    <div className="wp-vendor-card">
      <div className="wp-vendor-avatar" />

      <div className="wp-vendor-info">
        <h3>{name}</h3>

        <p>
          ★ {rating} • {category}
        </p>

        <span>
          Start from {price}
        </span>

        <div className="wp-vendor-actions">
          <Button
            text="Chat"
            variant="ghost"
            full={false}
          />

          <Button
            text="View Profile"
            full={false}
          />
        </div>
      </div>
    </div>
  );
};

export default VendorCard;