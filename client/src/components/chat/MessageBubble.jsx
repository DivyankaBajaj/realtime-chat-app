import { useAuth } from "../../hooks/useAuth";

export default function MessageBubble({ msg }) {
  const { user } = useAuth();
  const isMine = msg.sender._id === user._id;

  return (
    <div className={`message-bubble ${isMine ? "mine" : "theirs"}`}>
      {msg.image && <img src={msg.image} alt="attachment" style={{ maxWidth: "100%", borderRadius: "5px", marginBottom: "5px" }} />}
      {msg.text && <div>{msg.text}</div>}
    </div>
  );
}