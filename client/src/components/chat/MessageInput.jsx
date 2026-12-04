import { useState } from "react";
import { useChat } from "../../hooks/useChat";
import { useSocket } from "../../hooks/useSocket";
import * as msgApi from "../../api/messageApi";

export default function MessageInput() {
  const [text, setText] = useState("");
  const { selected, messages, setMessages } = useChat();
  const { socket } = useSocket();

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    socket.emit("sendMessage", { conversationId: selected._id, text });
    setText("");
  };

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    const res = await msgApi.uploadImage(formData);
    socket.emit("sendMessage", { conversationId: selected._id, text: "", image: res.data.url });
  };

  return (
    <form onSubmit={send} style={{ display: "flex", padding: "10px", borderTop: "1px solid #ccc" }}>
      <input type="file" onChange={upload} style={{ display: "none" }} id="file-upload" />
      <label htmlFor="file-upload" style={{ cursor: "pointer", padding: "8px" }}>📎</label>
      <input value={text} onChange={(e) => { setText(e.target.value); socket.emit("typing", { conversationId: selected._id }); }} placeholder="Type a message..." style={{ flex: 1, padding: "8px", marginRight: "10px" }} />
      <button type="submit" style={{ padding: "8px 16px" }}>Send</button>
    </form>
  );
}