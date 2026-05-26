// src/components/common/Input/Input.tsx

import './Input.css';

interface Props {
  placeholder: string;
  icon?: string;
  type?: string;
}

const Input = ({
  placeholder,
  icon,
  type = 'text',
}: Props) => {
  return (
    <div className="wp-input-container">
      {icon && (
        <div className="wp-input-icon">
          {icon}
        </div>
      )}

      <input
        type={type}
        placeholder={placeholder}
        className="wp-input"
      />
    </div>
  );
};

export default Input;