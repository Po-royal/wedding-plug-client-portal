// src/components/common/AuthBackground/AuthBackground.tsx

import './Background.css';

interface Props {
  image: string;
  children: React.ReactNode;
}

const Background = ({
  image,
  children,
}: Props) => {
  return (
    <section className="wp-auth-bg">
      {/* REAL IMAGE */}
      <img
        src={image}
        alt=""
        className="wp-auth-bg-image"
      />

      {/* GRADIENT OVERLAY */}

      {/* CONTENT */}
      <div className="wp-auth-content">
        {children}
      </div>
    </section>
  );
};

export default Background;