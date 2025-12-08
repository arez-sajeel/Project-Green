import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, pw);
      window.location.href = "/dashboard";
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <label>Email</label>
      <input type="email" required onChange={(e) => setEmail(e.target.value)} />

      <label>Password</label>
      <input type="password" required onChange={(e) => setPw(e.target.value)} />

      <button style={{ marginTop: "1rem", width: "100%" }}>Login</button>
    </form>
  );
}