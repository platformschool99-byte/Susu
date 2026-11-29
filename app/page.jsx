export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f3f4f6", padding: "1rem" }}>
      <div style={{ background: "white", padding: "2rem", borderRadius: "0.75rem", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", textAlign: "center", maxWidth: "28rem", width: "100%" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#2563eb", marginBottom: "1.5rem" }}>Susu Platform</h1>
        <p style={{ color: "#4b5563", marginBottom: "1.5rem" }}>Welcome! Choose an option to get started.</p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <a href="/login" style={{ background: "#2563eb", color: "white", padding: "0.75rem 1.5rem", borderRadius: "0.5rem", fontWeight: "600", textDecoration: "none" }}>Login</a>
          <a href="/register" style={{ background: "#10b981", color: "white", padding: "0.75rem 1.5rem", borderRadius: "0.5rem", fontWeight: "600", textDecoration: "none" }}>Register</a>
        </div>
      </div>
    </div>
  );
}
