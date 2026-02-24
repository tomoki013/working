import {
  Armchair,
  ArrowLeftRight,
  Brain,
  Coffee,
  Settings,
  X,
  type LucideIcon,
} from "lucide-react";
import { getModalDoneButtonClass, getSliderColor } from "../lib/theme";
import type { Durations, Mode, TimerPosition } from "../types";

interface SettingsModalProps {
  show: boolean;
  mode: Mode;
  durations: Durations;
  timerPosition: TimerPosition;
  onTimerPositionChange: (position: TimerPosition) => void;
  onDurationChange: (key: keyof Durations, value: number) => void;
  onClose: () => void;
}

const SETTING_ITEMS: ReadonlyArray<{
  key: keyof Durations;
  label: string;
  icon: LucideIcon;
}> = [
  { key: "focus", label: "Focus Duration", icon: Brain },
  { key: "short", label: "Short Break", icon: Coffee },
  { key: "long", label: "Long Break", icon: Armchair },
];

const TIMER_POSITION_OPTIONS: ReadonlyArray<{
  key: TimerPosition;
  label: string;
}> = [
  { key: "left", label: "Timer Left" },
  { key: "right", label: "Timer Right" },
];

export const SettingsModal = ({
  show,
  mode,
  durations,
  timerPosition,
  onTimerPositionChange,
  onDurationChange,
  onClose,
}: SettingsModalProps) => {
  if (!show) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-60 bg-slate-900/55 dark:bg-black/70 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-70 flex items-center justify-center p-4 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-sm transform transition-all animate-in slide-in-from-bottom-8 duration-300 fade-in">
          <div className="relative bg-white/85 dark:bg-slate-900/90 backdrop-blur-2xl border border-white/70 dark:border-white/15 rounded-3xl p-6 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 overflow-hidden">
            <div
              className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-15 translate-x-10 -translate-y-10 pointer-events-none ${
                mode === "focus"
                  ? "bg-rose-500"
                  : mode === "short"
                    ? "bg-emerald-500"
                    : "bg-sky-500"
              }`}
            />

            <div className="flex items-center justify-between mb-8 relative z-10">
              <h2 className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Settings size={20} className="text-slate-500 dark:text-slate-300" />
                Settings
              </h2>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close settings"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-7 relative z-10">
              {SETTING_ITEMS.map(({ key, label, icon: Icon }) => (
                <div key={key} className="space-y-3 group">
                  <div className="flex justify-between items-end text-sm">
                    <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                      <Icon size={14} className="opacity-70" />
                      {label}
                    </span>
                    <span className="font-mono font-bold text-lg text-slate-800 dark:text-slate-100">
                      {durations[key]}{" "}
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-sans font-normal">
                        min
                      </span>
                    </span>
                  </div>
                  <div className="relative h-6 flex items-center">
                    <input
                      type="range"
                      min="1"
                      max="60"
                      value={durations[key]}
                      onChange={(event) =>
                        onDurationChange(key, Number.parseInt(event.target.value, 10))
                      }
                      className={`w-full h-1.5 rounded-full appearance-none cursor-pointer bg-slate-200 dark:bg-white/15 ${getSliderColor(
                        mode,
                      )} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 focus:ring-slate-400/60 dark:focus:ring-white/25 transition-all`}
                    />
                  </div>
                </div>
              ))}

              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  <ArrowLeftRight size={14} className="opacity-70" />
                  Desktop Timer Position
                </div>
                <div className="flex gap-2 rounded-xl bg-slate-200/80 dark:bg-black/35 p-1 border border-white/40 dark:border-white/10">
                  {TIMER_POSITION_OPTIONS.map((option) => {
                    const selected = timerPosition === option.key;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => onTimerPositionChange(option.key)}
                        className={`flex-1 h-9 rounded-lg text-xs font-semibold tracking-wide border transition-all ${
                          selected
                            ? "bg-white text-slate-800 border-slate-200 shadow-sm dark:bg-white/20 dark:text-slate-100 dark:border-white/25"
                            : "border-transparent text-slate-600 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-white/10"
                        }`}
                        aria-pressed={selected}
                        aria-label={`Set timer position ${option.label}`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/15 flex justify-end">
              <button
                onClick={onClose}
                className={`px-6 py-2.5 rounded-xl font-semibold text-sm text-white shadow-lg shadow-blue-500/20 active:scale-95 transition-all ${getModalDoneButtonClass(
                  mode,
                )}`}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
