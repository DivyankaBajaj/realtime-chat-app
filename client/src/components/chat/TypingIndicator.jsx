import { useState, useEffect } from "react";
import { useSocket } from "../../hooks/useSocket";
import { useChat } from "../../hooks/useChat";

export default function TypingIndicator() {
  const { socket } = useSocket();
  const { selected } = useChat();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!socket) return;
    const handleTyping = (data) => { if (data.conversationId === selected?._id) setTyping(true); };
    const handleStop = (data) => { if (data.conversationId === selected?._id) setTyping(false); };

    socket.on("typing", handleTyping);
    socket.on("stopTyping", handleStop);
    return () => { socket.off("typing"); socket.off("stopTyping"); };
  }, [socket, selected]);

  if (!typing) return null;
  return <div style={{ fontSize: "12px", color: "#666", padding: "0 20px 10px" }}>Typing...</div>;
}