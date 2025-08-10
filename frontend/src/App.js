import React, { useState, useEffect } from "react";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import "./index.css";

function App() {
  const [chats, setChats] = useState([]);
  const [selectedWaId, setSelectedWaId] = useState(null);

  const fetchChats = async () => {
    try {
      const res = await fetch("http://localhost:8000/chats/");
      const data = await res.json();
      setChats(data);
    } catch (err) {
      console.error("Failed to load chats", err);
    }
  };

  useEffect(() => {
    fetchChats();
    // optional: poll for new chats every 10s
    const id = setInterval(fetchChats, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="app">
      <div className="sidebar">
        <ChatList chats={chats} onSelectChat={(wa) => setSelectedWaId(wa)} />
      </div>
      <div className="chatWindow">
        <ChatWindow waId={selectedWaId} onMessageSent={fetchChats} />
      </div>
    </div>
  );
}

export default App;
