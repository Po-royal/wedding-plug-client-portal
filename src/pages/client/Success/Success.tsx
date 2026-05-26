import { Link } from 'react-router-dom';
import './Success.css';

const Success = () => {
  return (
    <section className="wp-success">
      <div className="wp-checkmark-icon">✓</div>
      <h1 className="wp-success-title">Congratulations</h1>
      <p className="wp-success-subtitle">Your account has been created successfully. Get ready to plan the perfect event!</p>
      <div className="wp-success-button-group">
        <Link className="wp-success-button wp-success-button-primary" to="/know-you">
          Continue
        </Link>
      </div>
    </section>
  );
};

export default Success;
