import Sidebar from "../components/layout/Sidebar";
import ChatWindow from "../components/layout/ChatWindow";

export default function Chat() {
  return (
    <div className="app-container">
      <Sidebar />
      <ChatWindow />
    </div>
  );
}