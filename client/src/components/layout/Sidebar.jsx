import { useState } from "react";
import UserSearch from "../users/UserSearch";
import ConversationList from "../chat/ConversationList";
import CreateGroupModal from "../groups/CreateGroupModal";
import Avatar from "../common/Avatar";
import { useAuth } from "../../hooks/useAuth";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const [showGroupModal, setShowGroupModal] = useState(false);

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="profile-info">
          <Avatar name={user?.name} size={35} />
          <div>
            <div className="profile-name">{user?.name}</div>
            <div className="profile-email">{user?.email}</div>
          </div>
        </div>
        <div className="header-actions">
          <button onClick={() => setShowGroupModal(true)} className="group-btn">+ Group</button>
          <button onClick={logout} className="logout-btn">Log out</button>
        </div>
      </div>

      <UserSearch />
      <ConversationList />

      {showGroupModal && <CreateGroupModal onClose={() => setShowGroupModal(false)} />}
    </div>
  );
}