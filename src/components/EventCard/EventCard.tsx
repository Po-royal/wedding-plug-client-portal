import React from "react";
import './EventCard.css'

interface EventCardProps {
  title: string;       // mfano: "Chloe's wedding"
  completed: number;   // mfano: 3
  total: number;       // mfano: 10
}

const EventCard: React.FC<EventCardProps> = ({ title, completed, total }) => {
  const progress = (completed / total) * 100;

  return (
    <div className="progress-card">
      <h2 className="progress-title">{title}</h2>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <p className="progress-text">
        {completed}/{total} completed Tasks
      </p>
    </div>
  );
};

export default EventCard;
