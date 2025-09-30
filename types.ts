export interface SoilData {
  score: number;
  moisture: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

export interface Alert {
  id: string;
  type: 'warning' | 'info' | 'critical';
  title: string;
  message: string;
  originalMessage: string;
}

export interface CropHealthDataPoint {
  id: string;
  health: number; // 0 (poor) to 1 (excellent)
}

export type CropHealthGrid = CropHealthDataPoint[][];

export interface RegionalRisk {
  region: string;
  pestRisk: number; // 0 to 1
  diseaseRisk: number; // 0 to 1
  droughtRisk: number; // 0 to 1
}

export interface PredictiveDataPoint {
  month: string;
  predictedYield: number;
  lastYearYield: number;
}
