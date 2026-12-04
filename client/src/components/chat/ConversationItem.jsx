import Avatar from "../common/Avatar";
import OnlineDot from "../users/OnlineDot";
import { useSocket } from "../../hooks/useSocket";
import { useAuth } from "../../hooks/useAuth";

export default function ConversationItem({ conv, isSelected, onClick }) {
  const { onlineUsers } = useSocket();
  const { user } = useAuth();
  
  const otherMember = conv.isGroup ? { name: conv.groupName } : conv.members.find(m => m._id !== user._id);
  const isOnline = !conv.isGroup && onlineUsers.includes(otherMember?._id);

  return (
    <div onClick={onClick} style={{ padding: "10px", display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", background: isSelected ? "#e9ecef" : "transparent" }}>
      <div style={{ position: "relative" }}>
        <Avatar name={otherMember?.name} />
        {isOnline && <div style={{ position: "absolute", bottom: 0, right: 0 }}><OnlineDot isOnline={true} /></div>}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: "bold" }}>{otherMember?.name}</div>
        <div style={{ fontSize: "12px", color: "#666", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "150px" }}>
          {conv.lastMessage?.text || "No messages yet"}
        </div>
      </div>
    </div>
  );
}