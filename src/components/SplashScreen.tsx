// /src/components/SplashScreen.tsx
import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.svg';
interface SplashScreenProps {
  onFadeComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFadeComplete }) => {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2000);

    const removeTimer = setTimeout(() => {
      onFadeComplete();
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [onFadeComplete]);

  return (
    <div className={`splash-container ${isFading ? 'fade-out' : ''}`}>
      <div className="splash-logo-wrapper">
        <img src={logo} alt="Wedding Plug Logo" className="splash-logo" />
      </div>
    </div>
  );
};