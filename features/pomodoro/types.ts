export type Mode = "focus" | "short" | "long";
export type Priority = "low" | "medium" | "high";
export type TimerPosition = "left" | "right";

export interface Durations {
  focus: number;
  short: number;
  long: number;
}

export interface Task {
  id: number;
  text: string;
  priority: Priority;
  completed: boolean;
}

export interface PriorityConfig {
  colorClass: string;
  bgClass: string;
  gradientClass: string;
  chipBgClass: string;
  uncheckedBorderClass: string;
}
