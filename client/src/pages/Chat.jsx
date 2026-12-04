import Sidebar from "../components/layout/Sidebar";
import ChatWindow from "../components/layout/ChatWindow";

export default function Chat() {
  return (
    <div style={{ display: "flex", height: "100vh", width: "100%", maxWidth: "1200px", margin: "0 auto", background: "#f0f2f5", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
      <Sidebar />
      <ChatWindow />
    </div>
  );
}