import { Link } from 'react-router-dom';
import { LogoHeader } from '../shared/ScreenHeader';

const Role = () => {
  return (
    <section className="wp-auth">
      <LogoHeader />
      <div className="wp-stepper"><span className="done" /><span /><span /></div>
      <h1 className="wp-title">What best describes you?</h1>
      <p className="wp-subtitle">Every wedding has a dream. Where do you fit in?</p>
      <div className="wp-options">
        {['Bride', 'Groom', 'Other'].map((item, index) => (
          <label className="wp-option" key={item}>
            <input type="radio" name="role" defaultChecked={index === 0} /> {item}
          </label>
        ))}
      </div>
      <Link className="wp-button" to="/event-setup">Continue</Link>
    </section>
  );
};

export default Role;
