import { Link } from 'react-router-dom';
import { Header } from '../shared/ScreenHeader';

const PlannerTaskModal = () => {
  return (
    <section className="wp-screen">
      <Header title="Mary's Wedding" />
      <div className="wp-modal-backdrop">
        <div className="wp-modal">
          <h2 style={{ textAlign: 'center', marginTop: 0 }}>Add your Task</h2>
          <form className="wp-form">
            <label>Task Name<input className="wp-search" /></label>
            <label>Category<select className="wp-search"><option>Default</option></select></label>
            <label>Amount<input className="wp-search" /></label>
            <Link className="wp-button" to="/planner/tasks">Done</Link>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PlannerTaskModal;
