import React from "react";

const ChatList = ({ chats = [], onSelectChat }) => {
  return (
    <div>
      <h3 style={{ padding: 12, borderBottom: "1px solid #eee" }}>Chats</h3>
      {chats.length === 0 && <p style={{ padding: 12 }}>No chats yet</p>}
      {chats.map((c) => (
        <div
          key={c._id}
          onClick={() => onSelectChat(c._id)}
          style={{ padding: 12, borderBottom: "1px solid #f0f0f0", cursor: "pointer" }}
        >
          <div style={{ fontWeight: 600 }}>+91 {c._id}</div>
          <div style={{ color: "#6b7280", fontSize: 13 }}>{c.last_message}</div>
          <div style={{ color: "#9ca3af", fontSize: 11 }}>{c.last_time}</div>
        </div>
      ))}
    </div>
  );
};

export default ChatList;
