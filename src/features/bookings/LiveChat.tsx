// /src/features/bookings/LiveChat.tsx
import React, { useState } from 'react';

import { useAuth } from '../../hooks/useAuth';

interface Message {
  id: string;
  sender: 'client' | 'vendor';
  text: string;
  timestamp: string;
}

export const LiveChat: React.FC<{ channelId: string }> = ({ channelId }) => {

  const { user } = useAuth();
  const role = user?.role ?? 'client';
  void channelId;

  const viewerSender: Message['sender'] = role === 'vendor' ? 'vendor' : 'client';
  const otherSender: Message['sender'] = viewerSender === 'client' ? 'vendor' : 'client';

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: otherSender,
      text: 'Hello! Thanks for reaching out. Share your event details and we will suggest the best packages.',
      timestamp: '10:14 AM',
    },
  ]);

  const [typedMessage, setTypedMessage] = useState('');


  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'client',
      text: typedMessage,
      timestamp: 'Just now'
    };

    setMessages([...messages, newMessage]);
    setTypedMessage('');
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '400px', justifyContent: 'space-between' }}>
      <h4 style={{ marginTop: 0, borderBottom: '1px solid #f3f4f6', paddingBottom: '12px', margin: 0 }}>Supplier Chat Channel</h4>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map(msg => (
          <div key={msg.id} style={{
            alignSelf: msg.sender === 'client' ? 'flex-end' : 'flex-start',
            backgroundColor: msg.sender === 'client' ? '#f43f5e' : '#f3f4f6',
            color: msg.sender === 'client' ? '#fff' : '#111827',
            padding: '10px 14px',
            borderRadius: '12px',
            maxWidth: '70%',
            fontSize: '0.925rem'
          }}>
            <p style={{ margin: 0 }}>{msg.text}</p>
            <span style={{ fontSize: '0.7rem', display: 'block', textAlign: 'right', marginTop: '4px', opacity: 0.8 }}>{msg.timestamp}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '8px', borderTop: '1px solid #f3f4f6', paddingTop: '12px' }}>
        <input type="text" placeholder="Type a message to supplier..." value={typedMessage} onChange={e => setTypedMessage(e.target.value)} style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db' }} />
        <button className="btn" style={{ padding: '0 20px' }}>Send</button>
      </form>
    </div>
  );
};
