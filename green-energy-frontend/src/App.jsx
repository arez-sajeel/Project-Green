import { Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import HomeownerDashboard from "./pages/HomeownerDashboard.jsx";
import PMDashboard from "./pages/PMDashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="HO">
            <HomeownerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/pm-dashboard"
        element={
          <ProtectedRoute role="PM">
            <PMDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}