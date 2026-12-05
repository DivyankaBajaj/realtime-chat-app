# Real-time Chat App 💬

A full-stack Real-time Chat Application built as part of the Sapphire IQ Internship.

### 🖇️ Live Demo
- Frontend: [https://realtime-chat-app-rihc.vercel.app](https://realtime-chat-app-rihc.vercel.app)
- Backend API: [https://realtime-chat-app-o96l.onrender.com](https://realtime-chat-app-o96l.onrender.com)

### 🚀 Tech Stack
- Frontend: React, Vite, Socket.io-client, Axios, CSS3
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, Socket.io
- Deployment: Vercel (Frontend), Render (Backend), MongoDB Atlas
- Storage: Cloudinary (Image Sharing)

### ✨ Core Features
- User Authentication (Register, Login, JWT)
- Real-time Messaging using WebSockets (Socket.io)
- Private and Group Chats
- Online Status and Typing Indicators
- Image Sharing via Cloudinary
- Message History and Unread Counts

### ⚙️ Local Setup
To run this project locally:
1. Clone the repository.
2. Add a `.env` file in the `server` folder with your `MONGO_URI`, `JWT_SECRET`, and `CLOUDINARY` keys.
3. Add a `.env` file in the `client` folder with `VITE_API_URL` and `VITE_SOCKET_URL`.
4. Run `npm install` and `npm run dev` in both the `server` and `client` folders.
