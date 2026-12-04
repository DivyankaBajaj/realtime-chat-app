import { createContext, useEffect, useState, useContext } from "react";
import { connectSocket, disconnectSocket } from "../socket/socket";
import { AuthContext } from "./AuthContext";

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    if (user) {
      const newSocket = connectSocket();
      setSocket(newSocket);
      newSocket.on("getOnlineUsers", (users) => setOnlineUsers(users));
      return () => disconnectSocket();
    }
  }, [user]);

  return <SocketContext.Provider value={{ socket, onlineUsers }}>{children}</SocketContext.Provider>;
};