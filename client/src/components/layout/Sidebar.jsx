import UserSearch from "../users/UserSearch";
import ConversationList from "../chat/ConversationList";
import { useAuth } from "../../hooks/useAuth";

export default function Sidebar() {
  const { logout } = useAuth();
  return (
    <div style={{ width: "300px", borderRight: "1px solid #ccc", display: "flex", flexDirection: "column", background: "white" }}>
      <div style={{ padding: "15px", borderBottom: "1px solid #ccc", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>Chats</h3>
        <button onClick={logout} style={{ padding: "5px" }}>Logout</button>
      </div>
      <UserSearch />
      <ConversationList />
    </div>
  );
}