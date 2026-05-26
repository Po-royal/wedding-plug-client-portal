// src/components/common/Button/Button.tsx

import './Button.css';

interface Props {
  text: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  full?: boolean;
  icon?: string;
  onClick?: () => void; // Ongeza hii
  type?: 'button' | 'submit'; // Na hii
}

const Button = ({
  text,
  variant = 'primary',
  full = true,
  icon,
  onClick,
  type = 'button',
}: Props) => {
  return (
    <button
      className={`wp-btn ${variant} ${full ? 'full' : ''}`}
      onClick={onClick}
      type={type}
    >
      {icon && <span>{icon}</span>}

      {text}
    </button>
  );
};

export default Button;