// src/pages/client/Login/Login.tsx

import './Login.css';
import logo from '../../../assets/logo.svg';
import Input from '../../../components/Input/Input';
import Button from '../../../components/Button/Button';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <section className="wp-login">
      <img
        src={logo}
        alt="Wedding Plug"
        className="wp-login-logo"
      />

      <h1>Welcome Back</h1>

      <p>
        Login to continue planning your perfect event.
      </p>

      <div className="wp-login-form">
        <Input
          placeholder="Email or Phone"
          icon="✉️"
          type="email"
        />

        <Input
          placeholder="Password"
          type="password"
          icon="🔐"
        />

        <Link
          to="/forgot-password"
          className="wp-login-forgot"
        >
          Forgot password?
        </Link>

        <Button text="Log In" type="submit" />

        <Link
          to="/signup"
          className="wp-login-register"
        >
          Don't have an account? <strong>Sign Up</strong>
        </Link>
      </div>
    </section>
  );
};

export default Login;