import { useState } from "react";
import * as userApi from "../../api/userApi";
import * as convApi from "../../api/conversationApi";
import { useChat } from "../../hooks/useChat";

export default function UserSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const { setSelected, setConversations } = useChat();

  const handleSearch = async (e) => {
    setQuery(e.target.value);
    if (e.target.value.length > 0) {
      const res = await userApi.searchUsers(e.target.value);
      setResults(res.data);
    } else setResults([]);
  };

  const startChat = async (userId) => {
    const res = await convApi.createConversation(userId);
    setSelected(res.data);
    setConversations((prev) => {
      if (!prev.find(c => c._id === res.data._id)) return [res.data, ...prev];
      return prev;
    });
    setQuery(""); setResults([]);
  };

  return (
    <div style={{ padding: "10px", position: "relative" }}>
      <input value={query} onChange={handleSearch} placeholder="Search users..." style={{ width: "100%", padding: "8px" }} />
      {results.length > 0 && (
        <div style={{ position: "absolute", background: "white", width: "90%", border: "1px solid #ccc", zIndex: 10 }}>
          {results.map(u => (
            <div key={u._id} onClick={() => startChat(u._id)} style={{ padding: "8px", cursor: "pointer", borderBottom: "1px solid #eee" }}>
              {u.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}