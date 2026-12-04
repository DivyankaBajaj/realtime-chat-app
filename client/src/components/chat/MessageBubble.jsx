import { useAuth } from "../../hooks/useAuth";

export default function MessageBubble({ msg }) {
  const { user } = useAuth();
  const isMine = msg.sender._id === user._id;

  return (
    <div style={{ display: "flex", justifyContent: isMine ? "flex-end" : "flex-start", marginBottom: "10px" }}>
      <div style={{ background: isMine ? "#007bff" : "#e9ecef", color: isMine ? "white" : "black", padding: "10px", borderRadius: "10px", maxWidth: "60%" }}>
        {msg.image && <img src={msg.image} alt="attachment" style={{ maxWidth: "100%", borderRadius: "5px", marginBottom: "5px" }} />}
        {msg.text && <div>{msg.text}</div>}
      </div>
    </div>
  );
}