// src/pages/client/Welcome/Welcome.tsx

import { useNavigate } from 'react-router-dom';
import './WelcomePage.css';
import logo from '../../../assets/17 (2).svg';
import backimg from '../../../assets/Wedding bliss in the golden hour.png';
import Background from '../../../components/Background/Background';
import Button from '../../../components/Button/Button';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <Background image={backimg}>
      <div className="welcomeContent">
        
        {/* Logo + Wordmark */}
        <div className="logoword">
          <div className="logoleft">
            <img src={logo} alt="Wedding Plug Logo" className="logo" />
          </div>
          <div className="logoright">
            <p className="title">elcome to</p>
            <p className="tittleShort">edding Plug Tz</p>
          </div>
        </div>

        {/* Subtitle */}
        <p className="subtitle">
          Streamline your bookings and connect with premium clients all in one place. 
          Let’s turn your talent into a powerhouse brand.
        </p>

        {/* Button */}
        <div className="buttonContainer">
          <Button 
            text="Get Started" 
            variant="primary" 
            onClick={() => navigate('/signup')}  
          />
        </div>
      </div>
    </Background>
  );
};

export default Welcome;
