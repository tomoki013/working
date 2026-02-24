import { Pause, Play, RotateCcw, Settings } from "lucide-react";
import {
  getPingColorClass,
  getRichButtonGradient,
  getRichButtonIconColor,
} from "../lib/theme";
import type { Mode } from "../types";

interface TimerControlsProps {
  mode: Mode;
  isActive: boolean;
  isDarkMode: boolean;
  onReset: () => void;
  onToggle: () => void;
  onOpenSettings: () => void;
}

export const TimerControls = ({
  mode,
  isActive,
  isDarkMode,
  onReset,
  onToggle,
  onOpenSettings,
}: TimerControlsProps) => {
  return (
    <div className="flex items-center gap-10">
      <button
        onClick={onReset}
        className={`p-4 rounded-full transition-all duration-300 group ${
          isDarkMode
            ? "hover:bg-white/10 text-slate-400 hover:text-slate-100"
            : "hover:bg-slate-100 text-slate-400 hover:text-slate-700"
        }`}
        aria-label="Reset Timer"
      >
        <RotateCcw
          size={20}
          className="group-hover:-rotate-90 transition-transform duration-500"
        />
      </button>

      <button
        onClick={onToggle}
        className={`relative group flex items-center justify-center w-24 h-24 rounded-full transition-all duration-500 ${getRichButtonGradient(
          mode,
          isActive,
          isDarkMode,
        )} ${isActive ? "scale-105" : "hover:scale-105 active:scale-95"}`}
        aria-label={isActive ? "Pause Timer" : "Start Timer"}
      >
        {!isActive && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 to-transparent opacity-50 pointer-events-none" />
        )}

        {isActive && (
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-30 animate-ping ${getPingColorClass(
              mode,
            )}`}
          />
        )}

        <div
          className={`relative z-10 transition-transform duration-300 group-hover:scale-110 ${getRichButtonIconColor(
            mode,
            isActive,
          )}`}
        >
          {isActive ? (
            <Pause size={36} className="fill-current drop-shadow-sm" />
          ) : (
            <Play size={36} className="fill-current ml-1 drop-shadow-sm" />
          )}
        </div>
      </button>

      <button
        onClick={onOpenSettings}
        className={`p-4 rounded-full transition-all duration-300 group ${
          isDarkMode
            ? "hover:bg-white/10 text-slate-400 hover:text-slate-100"
            : "hover:bg-slate-100 text-slate-400 hover:text-slate-700"
        }`}
        aria-label="Settings"
      >
        <Settings
          size={20}
          className="group-hover:rotate-45 transition-transform duration-500"
        />
      </button>
    </div>
  );
};
