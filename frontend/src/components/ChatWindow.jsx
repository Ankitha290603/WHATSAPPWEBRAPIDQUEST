import React, { useEffect, useState, useRef } from "react";
import MessageInput from "./MessageInput";
import axios from "axios";

const ChatWindow = ({ waId, onMessageSent }) => {
  const [messages, setMessages] = useState([]);
  const messagesRef = useRef(null);

  const fetchChat = async (id) => {
    if (!id) return setMessages([]);
    try {
      const res = await fetch(`http://localhost:8000/chat/${id}`);
      const data = await res.json();
      setMessages(data);
      setTimeout(() => messagesRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (e) {
      console.error("Failed to fetch chat", e);
    }
  };

  useEffect(() => {
    fetchChat(waId);
  }, [waId]);

  const handleSend = async (text) => {
    if (!waId) {
      alert("Please select or set a wa_id (contact) to send messages.");
      return;
    }
    const message = {
      id: Date.now().toString(),
      wa_id: waId,
      timestamp: new Date().toISOString(),
      text,
      status: "sent",
      sender: "you",
    };
    try {
      await axios.post("http://localhost:8000/send-message/", message);
      setMessages((p) => [...p, message]);
      if (typeof onMessageSent === "function") onMessageSent();
      setTimeout(() => messagesRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (err) {
      console.error("Failed to send", err);
      alert("Failed to send message");
    }
  };

  return (
    <>
      <div className="chatHeader">
        <strong>{waId ? `+91 ${waId}` : "Select a chat"}</strong>
      </div>
      <div className="messages">
        {messages.map((m, i) => (
          <div
            key={i}
            style={{ display: "flex", justifyContent: m.sender === "you" ? "flex-end" : "flex-start" }}
          >
            <div className={`message ${m.sender === "you" ? "you" : "other"}`}>
              {m.text}
              <div style={{ fontSize: 11, color: "#6b7280", marginTop: 6 }}>
                {m.status} · {new Date(m.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesRef} />
      </div>
      <div className="inputBar">
        <MessageInput onSend={handleSend} />
      </div>
    </>
  );
};

export default ChatWindow;
