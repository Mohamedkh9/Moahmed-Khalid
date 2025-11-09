
export interface Entry {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number; // in kg
  waterLiters: number;
  walkMinutes: number;
  notes?: string;
}

export interface Settings {
  startWeight: number;
  goalWeight: number;
  startDate: string; // YYYY-MM-DD
  walkReminderTime: string; // HH:MM
  waterReminderTime: string; // HH:MM
}

export interface Stats {
  currentWeight: number;
  weightChange: number;
  averageWeeklyLoss: number;
  fourWeekProjection: number;
}

export interface CompletedMeals {
  [mealId: string]: boolean;
}
