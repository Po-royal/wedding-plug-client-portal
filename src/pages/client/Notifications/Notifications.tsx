import './Notifications.css';
import { useState } from 'react';

interface Notification {
  id: number;
  title: string;
  message: string;
  icon: string;
  type: 'success' | 'info' | 'warning' | 'error';
  time: string;
  unread: boolean;
}

const notificationsList: Notification[] = [
  { 
    id: 1, 
    title: 'Congratulations!', 
    message: 'MC Sara B has accepted your offer for your event.', 
    icon: '✅', 
    type: 'success', 
    time: '2 hours ago',
    unread: true 
  },
  { 
    id: 2, 
    title: 'New Feature Available', 
    message: 'You can now send offers directly to vendors.', 
    icon: 'ℹ️', 
    type: 'info', 
    time: '1 day ago',
    unread: true 
  },
  { 
    id: 3, 
    title: 'Due Date Reminder', 
    message: 'Your event is coming up in 2 days. Complete your planning!', 
    icon: '⏰', 
    type: 'warning', 
    time: '1 day ago',
    unread: false 
  },
  { 
    id: 4, 
    title: 'Offer Rejected', 
    message: 'Blossom Florals has declined your offer. Try other vendors.', 
    icon: '❌', 
    type: 'error', 
    time: '3 days ago',
    unread: false 
  },
  { 
    id: 5, 
    title: 'Payment Received', 
    message: 'Payment received from Delish Catering for your event.', 
    icon: '💰', 
    type: 'success', 
    time: '1 week ago',
    unread: false 
  },
];

const Notifications = () => {
  const [notifications] = useState(notificationsList);

  if (notifications.length === 0) {
    return (
      <section className="notifications-container">
        <div className="notifications-header">
          <h1 className="notifications-title">Notifications</h1>
        </div>
        <div className="notifications-empty">
          <div className="notifications-empty-icon">🔔</div>
          <div className="notifications-empty-title">You're all caught up!</div>
          <div className="notifications-empty-text">No new notifications at the moment</div>
        </div>
      </section>
    );
  }

  return (
    <section className="notifications-container">
      <div className="notifications-header">
        <h1 className="notifications-title">Notifications</h1>
      </div>

      <div className="notifications-list">
        {notifications.map(notification => (
          <div
            key={notification.id}
            className={`notification-item ${notification.unread ? 'unread' : ''}`}
          >
            <div className="notification-icon">{notification.icon}</div>
            <div className="notification-content">
              <div className="notification-title">{notification.title}</div>
              <div className="notification-message">{notification.message}</div>
              <div className="notification-time">{notification.time}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Notifications;
