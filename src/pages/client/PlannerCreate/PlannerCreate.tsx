import { Link } from 'react-router-dom';
import { Header } from '../shared/ScreenHeader';

const PlannerCreate = () => {
  return (
    <section className="wp-screen">
      <Header title="Create Event" />
      <div className="wp-page">
        <form className="wp-form">
          {['Event Name', 'Category', 'Budget', 'Date', 'Location'].map((label) => (
            <label className="wp-input-row" key={label}>
              <span aria-hidden="true">-</span>
              <input placeholder={label} />
            </label>
          ))}
          <div style={{ height: 120 }} />
          <Link className="wp-button" to="/planner">Create</Link>
        </form>
      </div>
    </section>
  );
};

export default PlannerCreate;
