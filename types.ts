
export interface IoTMetrics {
  heartRateVariability: number;
  sleepHours: number;
  physicalActivity: number;
  roomNoiseLevel: number;
  lightExposure: number;
  occupancyHours: number;
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface WellnessReport {
  score: number;
  riskLevel: RiskLevel;
  insights: string[];
  recommendation: string;
}

export interface HistoricalData {
  time: string;
  hrv: number;
  sleep: number;
  activity: number;
}
