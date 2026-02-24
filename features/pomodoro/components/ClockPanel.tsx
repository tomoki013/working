import { formatClockTime, formatDate } from "../lib/formatters";

interface ClockPanelProps {
  currentTime: Date | null;
}

export const ClockPanel = ({ currentTime }: ClockPanelProps) => {
  return (
    <>
      <div className="fixed top-6 left-6 z-40 hidden md:flex flex-col items-start select-none">
        <div className="text-4xl font-light tracking-tighter text-slate-800 dark:text-slate-100 opacity-90 font-mono min-h-10">
          {currentTime ? formatClockTime(currentTime) : ""}
        </div>
        <div className="text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400 uppercase pl-1 min-h-5">
          {currentTime ? formatDate(currentTime) : ""}
        </div>
      </div>

      <div className="md:hidden flex flex-col items-center mb-6 z-10 opacity-80">
        <div className="text-3xl font-light font-mono text-slate-800 dark:text-slate-100 min-h-9">
          {currentTime ? formatClockTime(currentTime) : ""}
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 uppercase min-h-4">
          {currentTime ? formatDate(currentTime) : ""}
        </div>
      </div>
    </>
  );
};
