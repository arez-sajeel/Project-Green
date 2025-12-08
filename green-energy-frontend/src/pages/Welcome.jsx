export default function Welcome() {
  return (
    <div style={{ padding: "3rem", textAlign: "center" }}>
      <img src="/logo-renewi.png" alt="Renewi logo" style={{ width: 140 }} />
      <h1>Green Energy Optimiser</h1>
      <p>Smarter, cleaner energy for every home.</p>

      <a href="/login">
        <button>Login</button>
      </a>

      <a href="/register" style={{ marginLeft: "1rem" }}>
        <button>Create Account</button>
      </a>
    </div>
  );
}