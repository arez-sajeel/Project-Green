import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "", role: "HO" });

  const submit = (e) => {
    e.preventDefault();
    console.log("Registration sent:", form);
    alert("Registration submitted. Backend connection pending.");
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Create Account</h2>

      <label>Email</label>
      <input
        type="email"
        required
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <label>Password</label>
      <input
        type="password"
        required
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <label>Role</label>
      <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
        <option value="HO">Homeowner</option>
        <option value="PM">Property Manager</option>
      </select>

      <button style={{ marginTop: "1rem", width: "100%" }}>Create Account</button>
    </form>
  );
}