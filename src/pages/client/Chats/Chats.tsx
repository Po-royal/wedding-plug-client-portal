import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Chats.css';

interface Chat {
  id: number;
  name: string;
  message: string;
  avatar: string;
  unread: number;
  time: string;
}

const chatsList: Chat[] = [
  { id: 1, name: 'MC Sara B.', message: 'Hello! I\'m ready to confirm our booking...', avatar: '👰', unread: 1, time: '2:30 PM' },
  { id: 2, name: 'Beauty Accummadations', message: 'The package is available for your date', avatar: '💇', unread: 0, time: 'Yesterday' },
  { id: 3, name: 'Marcia Decor', message: 'Check out our new floral designs! 👇', avatar: '💐', unread: 0, time: 'Yesterday' },
  { id: 4, name: 'Pixel Photography', message: 'Thanks for booking us for your event!', avatar: '📷', unread: 0, time: '2 days ago' },
  { id: 5, name: 'Delish Catering', message: 'Do you have any dietary preferences?', avatar: '🍽️', unread: 0, time: '1 week ago' },
];

const Chats = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChats = chatsList.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="chats-container">
      <div className="chats-header">
        <h1 className="chats-title">Messages</h1>
      </div>

      <div className="chats-search-box">
        <span className="chats-search-icon">🔍</span>
        <input
          className="chats-search-input"
          placeholder="Search conversations"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="chats-list">
        {filteredChats.length > 0 ? (
          filteredChats.map(chat => (
            <Link
              key={chat.id}
              to="/chats/thread"
              className={`chat-item ${chat.unread > 0 ? 'unread' : ''}`}
            >
              <div className="chat-avatar">{chat.avatar}</div>
              <div className="chat-content">
                <div className="chat-header">
                  <div className="chat-name">{chat.name}</div>
                  <div className="chat-time">{chat.time}</div>
                </div>
                <div className={`chat-message ${chat.unread > 0 ? 'unread' : ''}`}>
                  {chat.message}
                </div>
              </div>
              {chat.unread > 0 && (
                <div className="chat-badge">{chat.unread}</div>
              )}
            </Link>
          ))
        ) : (
          <div className="chats-empty">
            <div className="chats-empty-icon">💬</div>
            <div className="chats-empty-title">No conversations yet</div>
            <div className="chats-empty-text">Start messaging vendors to get more information</div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Chats;
