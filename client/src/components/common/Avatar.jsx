export default function Avatar({ name, size = 40 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: "#007bff", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
      {name?.charAt(0).toUpperCase()}
    </div>
  );
}