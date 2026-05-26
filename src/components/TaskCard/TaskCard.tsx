// src/components/common/TaskCard/TaskCard.tsx

import './TaskCard.css';

interface Props {
  title: string;
  budget: string;
  status: string;
}

const TaskCard = ({
  title,
  budget,
  status,
}: Props) => {
  return (
    <div className="wp-task-card-component">
      <div className="wp-task-top">
        <h3>{title}</h3>

        <span>{status}</span>
      </div>

      <p>Budget {budget}</p>
    </div>
  );
};

export default TaskCard;