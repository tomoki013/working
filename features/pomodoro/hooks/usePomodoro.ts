import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_DURATIONS, STORAGE_KEYS } from "../constants";
import { playAlarm } from "../lib/audio";
import { isDurations } from "../lib/guards";
import type { Durations, Mode } from "../types";
import { useLocalStorageState } from "./useLocalStorageState";

export const usePomodoro = () => {
  const [mode, setModeState] = useState<Mode>("focus");
  const [durations, setDurations] = useLocalStorageState<Durations>(
    STORAGE_KEYS.durations,
    DEFAULT_DURATIONS,
    isDurations,
  );
  const [timeLeft, setTimeLeft] = useState(DEFAULT_DURATIONS.focus * 60);
  const [isActive, setIsActive] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const resetTimer = useCallback(() => {
    clearTimer();
    setIsActive(false);
    setTimeLeft(durations[mode] * 60);
  }, [clearTimer, durations, mode]);

  const setMode = useCallback(
    (nextMode: Mode) => {
      clearTimer();
      setIsActive(false);
      setModeState(nextMode);
      setTimeLeft(durations[nextMode] * 60);
    },
    [clearTimer, durations],
  );

  const toggleTimer = useCallback(() => {
    setIsActive((prev) => !prev);
  }, []);

  const setDuration = useCallback(
    (key: keyof Durations, value: number) => {
      const safe = Number.isFinite(value)
        ? Math.min(60, Math.max(1, Math.trunc(value)))
        : 1;
      const nextDurations = { ...durations, [key]: safe };
      setDurations(nextDurations);
      clearTimer();
      setIsActive(false);
      setTimeLeft(nextDurations[mode] * 60);
    },
    [clearTimer, durations, mode, setDurations],
  );

  useEffect(() => {
    if (!isActive) {
      clearTimer();
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setIsActive(false);
          playAlarm();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [clearTimer, isActive]);

  const progress = useMemo(() => {
    const total = durations[mode] * 60;
    if (total <= 0) return 0;
    return ((total - timeLeft) / total) * 100;
  }, [durations, mode, timeLeft]);

  return {
    mode,
    setMode,
    durations,
    setDuration,
    timeLeft,
    isActive,
    toggleTimer,
    resetTimer,
    progress,
  };
};
