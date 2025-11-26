import { useEffect, useState } from "react";
import "./SavingsWidget.css";
import { getToken } from "../services/authService";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

function SavingsWidget() {
  const [savingsData, setSavingsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("daily");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSavings() {
      try {
        const token = getToken();
        const response = await fetch(`${API_BASE_URL}/optimisation/savings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error("Failed to load savings data");
        const data = await response.json();
        setSavingsData(data);
      } catch (err) { setError(err.message); }
      finally { setLoading(false); }
    }
    fetchSavings();
  }, []);

  if (loading) return <div className="savings-widget">Loading savings...</div>;
  if (error) return <div className="savings-widget error">Error: {error}</div>;

  const getValue = () =>
    period === "daily" ? savingsData.daily_savings :
    period === "weekly" ? savingsData.weekly_savings :
    savingsData.monthly_savings;

  return (
    <div className="savings-widget">
      <h3>Potential Savings</h3>

      <div className="toggle-buttons">
        {["daily","weekly","monthly"].map(p=>(
          <button key={p}
            className={period===p?"active":""}
            onClick={()=>setPeriod(p)}>
            {p.charAt(0).toUpperCase()+p.slice(1)}
          </button>
        ))}
      </div>

      <p className="savings-value">£{getValue()?.toFixed(2)}</p>

      {savingsData.tip && <p className="savings-tip">{savingsData.tip}</p>}
    </div>
  );
}

export default SavingsWidget;
