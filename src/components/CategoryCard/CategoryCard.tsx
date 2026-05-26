// src/components/common/CategoryCard/CategoryCard.tsx

import './CategoryCard.css';

interface Props {
  icon: string;
  title: string;
}

const CategoryCard = ({
  icon,
  title,
}: Props) => {
  return (
    <div className="wp-category-card">
      <span>{icon}</span>

      <p>{title}</p>
    </div>
  );
};

export default CategoryCard;