import { Link } from 'react-router-dom';
import './PlannerList.css';

interface Event {
  id: number;
  name: string;
  icon: string;
  completed: number;
  total: number;
  budget: string;
  date: string;
}

const events: Event[] = [
  { id: 1, name: "Chloe's Wedding", icon: '💍', completed: 3, total: 10, budget: '₦500K', date: 'May 22, 2026' },
  { id: 2, name: 'Birthday Party', icon: '🎉', completed: 7, total: 12, budget: '₦100K', date: 'June 15, 2026' },
  { id: 3, name: 'Corporate Event', icon: '🏢', completed: 5, total: 15, budget: '₦750K', date: 'July 10, 2026' },
];

const PlannerList = () => {
  return (
    <section className="planner-container">
      <div className="planner-header">
        <h1 className="planner-title">My Events</h1>
        <p className="planner-subtitle">Plan and organize all your events in one place</p>
      </div>

      <div className="planner-actions">
        <Link to="/planner/create" className="planner-btn planner-btn-primary">
          Create Event
        </Link>
        <Link to="/planner/dashboard" className="planner-btn planner-btn-secondary">
          View All
        </Link>
      </div>

      <div className="planner-events">
        {events.length > 0 ? (
          events.map(event => {
            const progress = (event.completed / event.total) * 100;
            return (
              <Link 
                key={event.id}
                to="/planner/tasks"
                className="planner-event-card"
              >
                <div className="planner-event-icon">{event.icon}</div>
                <div className="planner-event-name">{event.name}</div>
                
                <div className="planner-event-stats">
                  <div className="planner-event-progress">
                    {event.completed}/{event.total} Complete
                  </div>
                  <div className="planner-event-cost">
                    Budget: {event.budget}
                  </div>
                </div>

                <div className="planner-event-bar">
                  <div 
                    className="planner-event-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div style={{ fontSize: '12px', color: 'var(--text-light)', marginTop: '8px' }}>
                  Date: {event.date}
                </div>
              </Link>
            );
          })
        ) : (
          <div className="planner-empty">
            <div className="planner-empty-icon">📋</div>
            <div className="planner-empty-title">No events yet</div>
            <div className="planner-empty-text">Create your first event to get started</div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlannerList;
