// /src/features/bookings/BookingScheduler.tsx
import React, { useState } from 'react';

interface BookingSchedulerProps {
  vendorId: string;
  vendorName: string;
  onSuccess: () => void;
}

export const BookingScheduler: React.FC<BookingSchedulerProps> = ({ vendorId, vendorName, onSuccess }) => {
  void vendorId;
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventDate) {
      setStatus('Please select an implementation date.');
      return;
    }

    setStatus('Processing reservation payload...');
    setTimeout(() => {
      onSuccess();
      setEventDate('');
      setNotes('');
      setStatus('Reservation finalized successfully!');
    }, 1200);
  };

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Request Booking with {vendorName}</h3>
      <form onSubmit={handleBooking}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem' }}>Target Event Date</label>
          <input type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.875rem' }}>Special Logistics Instructions / Notes</label>
          <textarea rows={4} value={notes} placeholder="Mention specific coordination requirements here..." onChange={e => setNotes(e.target.value)} style={{ width: '100%', padding: '10px', boxSizing: 'border-box', fontFamily: 'inherit' }} />
        </div>
        <button className="btn" style={{ width: '100%' }}>Submit Reservation Pipeline Request</button>
      </form>
      {status && <p style={{ marginTop: '12px', fontSize: '0.875rem', fontWeight: 500, color: '#2563eb' }}>{status}</p>}
    </div>
  );
};
