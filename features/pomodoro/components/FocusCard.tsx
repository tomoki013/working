import { ArrowDown, ArrowUp, Minus, Target, type LucideIcon } from "lucide-react";
import { getPriorityConfig } from "../lib/theme";
import type { Priority, Task } from "../types";

interface FocusCardProps {
  activeTask: Task | null;
}

const PRIORITY_ICONS: Record<Priority, LucideIcon> = {
  high: ArrowUp,
  medium: Minus,
  low: ArrowDown,
};

export const FocusCard = ({ activeTask }: FocusCardProps) => {
  if (!activeTask) {
    return (
      <div className="mb-10 w-full min-h-18">
        <div className="flex items-center justify-center h-full border-2 border-dashed border-slate-300 dark:border-slate-500 rounded-2xl p-4 bg-white/30 dark:bg-slate-900/35">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            Select a task to focus on
          </p>
        </div>
      </div>
    );
  }

  const priorityConfig = getPriorityConfig(activeTask.priority);
  const PriorityIcon = PRIORITY_ICONS[activeTask.priority];

  return (
    <div className="mb-10 w-full min-h-18">
      <div
        className={`animate-in fade-in slide-in-from-bottom-2 duration-500 w-full relative overflow-hidden group bg-white/75 dark:bg-slate-900/65 backdrop-blur-md border border-white/60 dark:border-white/15 rounded-2xl p-5 shadow-lg ring-1 ring-black/5 dark:ring-white/10 before:absolute before:inset-0 before:bg-gradient-to-r ${priorityConfig.gradientClass} before:opacity-30 dark:before:opacity-45`}
      >
        <div className="relative z-10 flex items-center gap-4">
          <div
            className={`p-2 rounded-full shadow-inner ${priorityConfig.chipBgClass}`}
          >
            <PriorityIcon
              size={16}
              className={`${priorityConfig.colorClass} ${
                activeTask.priority === "medium" ? "rotate-90" : ""
              }`}
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1.5 font-bold">
              <Target size={12} /> Focusing on
            </p>
            <p className="text-xl font-bold text-slate-800 dark:text-slate-100 truncate leading-tight tracking-tight">
              {activeTask.text}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
