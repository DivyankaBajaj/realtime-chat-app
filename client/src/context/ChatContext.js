import { createContext, useState, useEffect, useContext } from "react";
import * as convApi from "../api/conversationApi";
import * as msgApi from "../api/messageApi";
import { AuthContext } from "./AuthContext";
import { SocketContext } from "./SocketContext";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const { socket } = useContext(SocketContext);
  const [conversations, setConversations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (user) convApi.getConversations().then((res) => setConversations(res.data));
  }, [user]);

  useEffect(() => {
    if (selected) {
      msgApi.getMessages(selected._id).then((res) => setMessages(res.data.messages));
      convApi.markAsRead(selected._id);
      socket?.emit("joinConversation", selected._id);
    }
  }, [selected, socket]);

  useEffect(() => {
    if (!socket) return;
    socket.on("newMessage", (msg) => {
      if (selected && msg.conversation === selected._id) {
        setMessages((prev) => [...prev, msg]);
      }
      setConversations((prev) =>
        prev.map((c) => (c._id === msg.conversation ? { ...c, lastMessage: msg } : c))
      );
    });
    return () => socket.off("newMessage");
  }, [socket, selected]);

  return (
    <ChatContext.Provider value={{ conversations, setConversations, selected, setSelected, messages, setMessages }}>
      {children}
    </ChatContext.Provider>
  );
};