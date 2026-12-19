import { useState } from "react";
import { calculateMonthlyCost, getCostTier } from "./utils/costCalculator";

const INITIAL_SERVICES = [
  { id: 1, name: "EC2 Web Server", hourlyRate: 0.05, instances: 2 },
  { id: 2, name: "RDS Postgres DB", hourlyRate: 0.12, instances: 1 },
  { id: 3, name: "Redis Cache", hourlyRate: 0.03, instances: 1 },
];

export default function App() {
  const [services, setServices] = useState(INITIAL_SERVICES);

  // Intentional React bug: direct state mutation pattern for testing Code0 debugging
  const handleInstanceChange = (id, delta) => {
    const updated = services.map((service) => {
      if (service.id === id) {
        return { ...service, instances: Math.max(0, service.instances + delta) };
      }
      return service;
    });
    setServices(updated);
  };

  const totalMonthly = services.reduce(
    (sum, s) => sum + calculateMonthlyCost(s.hourlyRate, s.instances),
    0
  );

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 640, margin: "40px auto", padding: 20 }}>
      <h1>CloudCost Lite</h1>
      <p>Track estimated monthly cloud infrastructure spend.</p>

      <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16, marginBottom: 20 }}>
        <h2>
          Total Monthly Spend: ${totalMonthly.toFixed(2)}{" "}
          <span style={{ fontSize: 14, color: "#555" }}>({getCostTier(totalMonthly)} Tier)</span>
        </h2>
      </div>

      {services.map((service) => (
        <div
          key={service.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
            borderBottom: "1px solid #eee",
          }}
        >
          <div>
            <strong>{service.name}</strong>
            <div style={{ fontSize: 13, color: "#666" }}>
              ${service.hourlyRate}/hr × {service.instances} instance(s) = $
              {calculateMonthlyCost(service.hourlyRate, service.instances).toFixed(2)}/mo
            </div>
          </div>
          <div>
            <button onClick={() => handleInstanceChange(service.id, -1)}>-</button>
            <span style={{ margin: "0 10px" }}>{service.instances}</span>
            <button onClick={() => handleInstanceChange(service.id, 1)}>+</button>
          </div>
        </div>
      ))}
    </div>
  );
}