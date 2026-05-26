import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Otp.css';
import logo from '../../../assets/logo.svg';
import Button from '../../../components/Button/Button';

const Otp = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    if (value && index < 5) {
      const nextInput = document.querySelector(`input[data-index="${index + 1}"]`) as HTMLInputElement;
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.querySelector(`input[data-index="${index - 1}"]`) as HTMLInputElement;
      prevInput?.focus();
    }
  };

  return (
    <section className="wp-otp">
      <img src={logo} alt="Wedding Plug" className="wp-otp-logo" />
      <h1 className="wp-otp-title">Enter OTP</h1>
      <p className="wp-otp-subtitle">Enter verification code sent to your phone</p>
      
      <div className="wp-otp-form">
        <div className="wp-otp-inputs">
          {otp.map((digit, index) => (
            <input
              key={index}
              data-index={index}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="wp-otp-input"
              inputMode="numeric"
            />
          ))}
        </div>
        
        <Button text="Verify OTP" onClick={() => setOtp(otp)} />
        
        <div className="wp-otp-resend">
          Didn't receive the code? <Link to="/otp">Resend OTP</Link>
        </div>
        
        <div className="wp-otp-timer">
          Code expires in: <strong>2:00</strong>
        </div>
      </div>
    </section>
  );
};

export default Otp;
