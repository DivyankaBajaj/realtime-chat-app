import { useState, useEffect } from "react";
import { useChat } from "../../hooks/useChat";
import { useAuth } from "../../hooks/useAuth";
import * as userApi from "../../api/userApi";
import * as convApi from "../../api/conversationApi";

export default function CreateGroupModal({ onClose }) {
  const [groupName, setGroupName] = useState("");
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const { setConversations, setSelected } = useChat();
  const { user } = useAuth();

  // Fetch users when searching
  useEffect(() => {
    if (search.length > 0) {
      userApi.searchUsers(search).then((res) => setUsers(res.data));
    } else {
      setUsers([]);
    }
  }, [search]);

  const handleToggleMember = (userId) => {
    if (selectedMembers.includes(userId)) {
      setSelectedMembers(selectedMembers.filter((id) => id !== userId));
    } else {
      setSelectedMembers([...selectedMembers, userId]);
    }
  };

  const handleCreate = async () => {
    if (!groupName.trim() || selectedMembers.length === 0) return;
    try {
      const res = await convApi.createGroup({ name: groupName, members: selectedMembers });
      setConversations((prev) => [res.data, ...prev]);
      setSelected(res.data);
      onClose();
    } catch (err) {
      console.error("Failed to create group", err);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>New group</h3>
          <button onClick={onClose} className="close-btn">✕</button>
        </div>
        
        <input
          type="text"
          placeholder="Group name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          className="modal-input"
        />
        
        <input
          type="text"
          placeholder="Search users"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="modal-input"
        />

        <div className="user-list">
          {users.map((u) => (
            <label key={u._id} className="user-checkbox-row">
              <input
                type="checkbox"
                checked={selectedMembers.includes(u._id)}
                onChange={() => handleToggleMember(u._id)}
              />
              <span>{u.name}</span>
            </label>
          ))}
        </div>

        <button 
          className="create-btn" 
          onClick={handleCreate}
          disabled={!groupName || selectedMembers.length === 0}
        >
          Create group ({selectedMembers.length} people)
        </button>
      </div>
    </div>
  );
}