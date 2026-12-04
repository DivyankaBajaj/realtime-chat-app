import { useChat } from "../../hooks/useChat";
import MessageList from "../chat/MessageList";
import MessageInput from "../chat/MessageInput";
import TypingIndicator from "../chat/TypingIndicator";

export default function ChatWindow() {
  const { selected } = useChat();

  if (!selected) return <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", background: "#f8f9fa" }}>Select a chat to start messaging</div>;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "white" }}>
      <div style={{ padding: "15px", borderBottom: "1px solid #ccc", fontWeight: "bold" }}>
        {selected.isGroup ? selected.groupName : selected.members.find(m => m._id !== JSON.parse(localStorage.getItem("user"))?._id)?.name || "Chat"}
      </div>
      <MessageList />
      <TypingIndicator />
      <MessageInput />
    </div>
  );
}