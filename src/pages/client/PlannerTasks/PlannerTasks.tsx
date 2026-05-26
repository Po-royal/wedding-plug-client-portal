import { Link } from 'react-router-dom';
import { Header } from '../shared/ScreenHeader';
import { plannerTasks } from '../shared/screenData';

const PlannerTasks = () => {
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
        <div className="wp-segments">
          <button className="wp-chip active">All</button>
          <button className="wp-chip">Pending</button>
          <button className="wp-chip">Done</button>
        </div>
        {plannerTasks.map((task) => (
          <div className="wp-task-card" key={task.name}>
            <b>{task.name}</b>
            <span className="wp-status">{task.status}</span>
            <div className="wp-list-meta">{task.category}</div>
            <p style={{ margin: '10px 0' }}>Budget {task.budget}</p>
            <button className="wp-button small ghost" type="button">Send Offer</button>{' '}
            <button className="wp-button small ghost" type="button">Get Suggestions</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PlannerTasks;
