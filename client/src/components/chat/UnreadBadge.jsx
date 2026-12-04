export default function UnreadBadge({ count }) {
  if (!count) return null;
  return <span style={{ background: "#dc3545", color: "white", borderRadius: "10px", padding: "2px 6px", fontSize: "12px" }}>{count}</span>;
}