import { Header } from '../shared/ScreenHeader';

const NotificationEmpty = () => {
  return (
    <section className="wp-screen">
      <Header title="Notifications" />
      <div className="wp-empty">
        <div>
          <div className="wp-empty-icon">!</div>
          <b>No Notification yet</b>
          <p>Your notifications will appear here once you have received them.</p>
        </div>
      </div>
    </section>
  );
};

export default NotificationEmpty;
