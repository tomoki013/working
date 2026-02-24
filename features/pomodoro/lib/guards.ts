import type { Durations, Priority, Task, TimerPosition } from "../types";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

export const isBoolean = (value: unknown): value is boolean =>
  typeof value === "boolean";

export const isString = (value: unknown): value is string =>
  typeof value === "string";

export const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

export const isNumberOrNull = (value: unknown): value is number | null =>
  value === null || isNumber(value);

export const isPriority = (value: unknown): value is Priority =>
  value === "low" || value === "medium" || value === "high";

export const isTimerPosition = (value: unknown): value is TimerPosition =>
  value === "left" || value === "right";

export const isDurations = (value: unknown): value is Durations => {
  if (!isRecord(value)) return false;
  return (
    isNumber(value.focus) &&
    isNumber(value.short) &&
    isNumber(value.long) &&
    value.focus >= 1 &&
    value.short >= 1 &&
    value.long >= 1
  );
};

export const isTask = (value: unknown): value is Task => {
  if (!isRecord(value)) return false;
  return (
    isNumber(value.id) &&
    isString(value.text) &&
    isPriority(value.priority) &&
    isBoolean(value.completed)
  );
};

export const isTaskList = (value: unknown): value is Task[] =>
  Array.isArray(value) && value.every(isTask);
