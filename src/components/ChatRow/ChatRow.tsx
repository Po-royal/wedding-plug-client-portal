// src/components/common/ChatRow/ChatRow.tsx

import './ChatRow.css';

interface Props {
  name: string;
  message: string;
}

const ChatRow = ({
  name,
  message,
}: Props) => {
  return (
    <div className="wp-chat-row-component">
      <div className="wp-chat-avatar" />

      <div className="wp-chat-info">
        <h4>{name}</h4>

        <p>{message}</p>
      </div>

      <div className="wp-online-dot" />
    </div>
  );
};

export default ChatRow;