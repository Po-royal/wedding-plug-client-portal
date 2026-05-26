import { Link } from 'react-router-dom';
import { LogoHeader } from '../shared/ScreenHeader';

const KnowYou = () => {
  return (
    <section className="wp-auth">
      <LogoHeader />
      <div className="wp-auth-spacer" />
      <div style={{ fontSize: 72, color: '#c97857' }}>Idea</div>
      <h1 className="wp-title">Help us to know you better</h1>
      <p className="wp-subtitle">Tell us a bit about you, we'll handle the rest.</p>
      <Link className="wp-button small" to="/role">Get Started -&gt;</Link>
    </section>
  );
};

export default KnowYou;
