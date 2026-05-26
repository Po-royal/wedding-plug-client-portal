import React from 'react';
import { Header, LogoHeader } from '../../pages/client/shared/ScreenHeader';

type ScreenLayoutProps = {
  variant?: 'logo' | 'header';
  title?: string;
  back?: boolean;
  children: React.ReactNode;
  className?: string;
};

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  variant = 'header',
  title = '',
  back = false,
  children,
  className = '',
}) => {
  return (
    <section className={`wp-screen ${className}`.trim()}>
      {variant === 'logo' ? <LogoHeader /> : <Header title={title} back={back} />}

      <div className="wp-page">{children}</div>
    </section>
  );
};
