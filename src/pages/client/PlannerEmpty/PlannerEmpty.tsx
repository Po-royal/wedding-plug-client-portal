import { Link } from 'react-router-dom';
import { Header } from '../shared/ScreenHeader';

const PlannerEmpty = () => {
  return (
    <section className="wp-screen">
      <Header title="Mary's Wedding" />
      <div className="wp-page">
        <p className="wp-list-meta">Due on 22 May 2026</p>
        <div className="wp-budget-row">
          <div className="wp-budget-pill green">Event Budget<br />27M</div>
          <div className="wp-budget-pill">Planned Budget<br />19M</div>
          <div className="wp-budget-pill brand">Balance<br />10M</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <b>Checklist</b>
          <Link className="wp-button small ghost" to="/planner/task-modal">Add Item</Link>
        </div>
        <div className="wp-empty">
          <div>
            <div className="wp-empty-icon">Plan</div>
            <p>Add your plan and tasks to manage and organize your event effortlessly.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlannerEmpty;
