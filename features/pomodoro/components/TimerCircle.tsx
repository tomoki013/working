import { TIMER_CIRCUMFERENCE, TIMER_RADIUS } from "../constants";
import { formatTime } from "../lib/formatters";
import { getProgressStrokeClass } from "../lib/theme";
import type { Mode } from "../types";

interface TimerCircleProps {
  mode: Mode;
  timeLeft: number;
  progress: number;
  isActive: boolean;
  isDarkMode: boolean;
}

export const TimerCircle = ({
  mode,
  timeLeft,
  progress,
  isActive,
  isDarkMode,
}: TimerCircleProps) => {
  const strokeDashoffset =
    TIMER_CIRCUMFERENCE - (Math.min(100, Math.max(0, progress)) / 100) * TIMER_CIRCUMFERENCE;

  return (
    <div className="relative mb-12 group">
      <div className="relative w-70 h-70">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="140"
            cy="140"
            r={TIMER_RADIUS}
            className="stroke-slate-200 dark:stroke-white/5 fill-none transition-colors duration-500"
            strokeWidth="6"
          />
          <circle
            cx="140"
            cy="140"
            r={TIMER_RADIUS}
            className={`fill-none transition-all duration-1000 ease-out ${getProgressStrokeClass(
              mode,
            )} drop-shadow-2xl`}
            strokeWidth="6"
            strokeDasharray={TIMER_CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 8px rgba(148,163,184,0.18))",
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div
            className={`text-6xl sm:text-7xl font-light tracking-wider font-mono tabular-nums transition-colors duration-300 drop-shadow-sm ${
              isActive ? "opacity-100" : "opacity-90"
            } ${isDarkMode ? "text-white" : "text-slate-700"}`}
          >
            {formatTime(timeLeft)}
          </div>
          <p className="mt-4 uppercase tracking-[0.2em] text-xs font-bold text-slate-400">
            {isActive ? "Running" : "Paused"}
          </p>
        </div>
      </div>
    </div>
  );
};
