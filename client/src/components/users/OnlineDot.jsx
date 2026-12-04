export default function OnlineDot({ isOnline }) {
  return <div style={{ width: 10, height: 10, borderRadius: "50%", background: isOnline ? "#28a745" : "#ccc" }} />;
}