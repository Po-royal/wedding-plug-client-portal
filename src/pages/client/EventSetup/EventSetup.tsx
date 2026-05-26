import { Link } from 'react-router-dom';
import { LogoHeader } from '../shared/ScreenHeader';

const EventSetup = () => {
  return (
    <section className="wp-auth">
      <LogoHeader />
      <div className="wp-stepper"><span className="done" /><span className="done" /><span /></div>
      <h1 className="wp-title">When is your big day?</h1>
      <p className="wp-subtitle">The countdown starts here.</p>
      <div className="wp-form">
        <label className="wp-input-row"><span aria-hidden="true">D</span><input placeholder="Event Date" /></label>
        <label className="wp-input-row"><span aria-hidden="true">L</span><input placeholder="Event Location" /></label>
        <Link className="wp-button" to="/all-set">Continue</Link>
        <Link className="wp-tiny-link" to="/all-set">Not decided yet?</Link>
      </div>
    </section>
  );
};

export default EventSetup;
