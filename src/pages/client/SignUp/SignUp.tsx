import { Link } from 'react-router-dom';
import './SignUp.css';
import logo from '../../../assets/logo.svg';
import Input from '../../../components/Input/Input';

const SignUp = () => {
  return (
    <section className="wp-auth">
      <img src={logo} alt="Wedding Plug" className="wp-auth-logo" />
      <h1 className="wp-title">Sign up</h1>
      <p className="wp-subtitle">Start planning your perfect event</p>
      <form className="wp-form">
        <Input placeholder="Full Name" icon="👤" type="text" />
        <Input placeholder="Email" icon="✉️" type="email" />
        <Input placeholder="Phone Number" icon="📱" type="tel" />
        <Input placeholder="Password" icon="🔐" type="password" />
        <Input placeholder="Confirm Password" icon="🔐" type="password" />
        
        <label className="wp-checkbox-row">
          <input type="checkbox" required />
          I accept Terms & Conditions
        </label>
        
        <Link className="wp-button" to="/otp">Create Account</Link>
        
        <div className="wp-auth-footer">
          Already have an account? <Link to="/login">Log In</Link>
        </div>
      </form>
    </section>
  );
};

export default SignUp;
