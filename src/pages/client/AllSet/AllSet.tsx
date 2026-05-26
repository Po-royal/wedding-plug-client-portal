import { Link } from 'react-router-dom';
import '../MobileScreens.css';

const AllSet = () => {
  return (
    <section className="wp-auth">
      <div className="wp-checkmark">&#10003;</div>
      <h1 className="wp-title">You're all set</h1>
      <p className="wp-subtitle">Your big day is set. Let's keep your vendors ready.</p>
      <div className="wp-auth-spacer" />
      <Link className="wp-button" to="/">Done</Link>
    </section>
  );
};

export default AllSet;
