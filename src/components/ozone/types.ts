export interface AtmosphericInputs {
    temperature: number; // °C
    uvIndex: number; // 0-15
    humidity: number; // %
    pressure: number; // hPa
    location: string;
  }
  
  export interface HumanInputs {
    acReduced: number; // hours/day
    aerosolsAvoided: number; // per week
    ecoActions: number; // per week
  }
  
  export interface RiskLevel {
    label: "Safe" | "Moderate" | "High" | "Extreme";
    token: "safe" | "moderate" | "high" | "extreme";
    recommendation: string;
  }
  
  export const getRiskLevel = (uv: number): RiskLevel => {
    if (uv < 3) return { label: "Safe", token: "safe", recommendation: "Safe — enjoy outdoor activities." };
    if (uv < 6) return { label: "Moderate", token: "moderate", recommendation: "Use protection — sunscreen recommended." };
    if (uv < 8) return { label: "High", token: "high", recommendation: "Use protection — limit midday exposure." };
    return { label: "Extreme", token: "extreme", recommendation: "Avoid exposure — stay indoors when possible." };
  };
  
  // Simple model: depletion grows with UV & temperature, decreases with humidity & pressure.
  export const computeDepletion = (a: AtmosphericInputs): number => {
    const base =
      a.uvIndex * 4.2 +
      Math.max(0, a.temperature - 15) * 0.9 -
      a.humidity * 0.18 -
      (a.pressure - 1013) * 0.05;
    return Math.max(0, Math.min(100, base + 12));
  };
  
  export const applyHumanImpact = (depletion: number, h: HumanInputs) => {
    const improvement =
      h.acReduced * 1.4 + h.aerosolsAvoided * 0.9 + h.ecoActions * 1.1;
    const adjusted = Math.max(0, depletion - improvement);
    const pct = depletion > 0 ? ((depletion - adjusted) / depletion) * 100 : 0;
    return { adjusted, improvement, pct };
  };
  