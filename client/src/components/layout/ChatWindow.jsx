import { useChat } from "../../hooks/useChat";
import { useAuth } from "../../hooks/useAuth";
import MessageList from "../chat/MessageList";
import MessageInput from "../chat/MessageInput";
import TypingIndicator from "../chat/TypingIndicator";

export default function ChatWindow() {
  const { selected } = useChat();
  const { user } = useAuth();

  if (!selected) {
    return (
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", background: "#f8f9fa", color: "#666" }}>
        Select a chat to start messaging
      </div>
    );
  }

  // Safely find the other user's name in a 1-on-1 chat
  const otherMember = selected.isGroup 
    ? { name: selected.groupName } 
    : selected.members.find(m => m._id !== user?._id);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "white" }}>
      <div style={{ padding: "15px", borderBottom: "1px solid #ccc", fontWeight: "bold", fontSize: "18px" }}>
        {otherMember?.name || "Chat"}
      </div>
      
      <MessageList />
      <TypingIndicator />
      <MessageInput />
    </div>
  );
}