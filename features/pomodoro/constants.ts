import type { Durations, Priority } from "./types";

export const DEFAULT_DURATIONS: Durations = {
  focus: 25,
  short: 5,
  long: 15,
};

export const STORAGE_KEYS = {
  durations: "pomodoro:durations",
  tasks: "pomodoro:tasks",
  activeTaskId: "pomodoro:activeTaskId",
  memo: "pomodoro:memo",
  theme: "pomodoro:theme",
  timerPosition: "pomodoro:timerPosition",
} as const;

export const PRIORITY_ORDER: ReadonlyArray<Priority> = [
  "low",
  "medium",
  "high",
];

export const TIMER_RADIUS = 120;
export const TIMER_CIRCUMFERENCE = 2 * Math.PI * TIMER_RADIUS;
