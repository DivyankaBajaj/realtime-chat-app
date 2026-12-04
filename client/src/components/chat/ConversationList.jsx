import { useChat } from "../../hooks/useChat";
import ConversationItem from "./ConversationItem";

export default function ConversationList() {
  const { conversations, selected, setSelected } = useChat();

  return (
    <div style={{ flex: 1, overflowY: "auto" }}>
      {conversations.map((c) => (
        <ConversationItem key={c._id} conv={c} isSelected={selected?._id === c._id} onClick={() => setSelected(c)} />
      ))}
    </div>
  );
}