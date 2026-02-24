import {
  ArrowDown,
  ArrowUp,
  Check,
  Minus,
  Plus,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { getPriorityConfig, getUiTone } from "../lib/theme";
import type { Priority, Task } from "../types";

interface TaskPanelProps {
  tasks: Task[];
  activeTaskId: number | null;
  newTaskText: string;
  newTaskPriority: Priority;
  onNewTaskTextChange: (value: string) => void;
  onNewTaskPriorityChange: (priority: Priority) => void;
  onAddTask: () => void;
  onToggleTaskCompletion: (id: number) => void;
  onDeleteTask: (id: number) => void;
  onSelectActiveTask: (id: number) => void;
}

const PRIORITY_OPTIONS: ReadonlyArray<{
  value: Priority;
  label: string;
  icon: LucideIcon;
  selectedClass: string;
}> = [
  {
    value: "low",
    label: "Low",
    icon: ArrowDown,
    selectedClass:
      "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/30 dark:text-blue-100 dark:border-blue-400/40",
  },
  {
    value: "medium",
    label: "Medium",
    icon: Minus,
    selectedClass:
      "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-500/30 dark:text-amber-100 dark:border-amber-400/40",
  },
  {
    value: "high",
    label: "High",
    icon: ArrowUp,
    selectedClass:
      "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-500/30 dark:text-rose-100 dark:border-rose-400/40",
  },
];

export const TaskPanel = ({
  tasks,
  activeTaskId,
  newTaskText,
  newTaskPriority,
  onNewTaskTextChange,
  onNewTaskPriorityChange,
  onAddTask,
  onToggleTaskCompletion,
  onDeleteTask,
  onSelectActiveTask,
}: TaskPanelProps) => {
  const tone = getUiTone();

  return (
    <div
      className={`w-full ${tone.card} backdrop-blur-3xl border ${tone.border} rounded-3xl p-6 shadow-xl transition-colors duration-500`}
    >
      <h3
        className={`text-sm font-medium ${tone.textMuted} uppercase tracking-widest mb-4 flex items-center gap-2`}
      >
        Tasks{" "}
        <span
          className={`bg-slate-200 px-2 py-0.5 rounded-full text-xs text-slate-700 font-bold dark:bg-white/15 dark:text-slate-200`}
        >
          {tasks.length}
        </span>
      </h3>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          onAddTask();
        }}
        className="relative mb-6 space-y-2.5"
      >
        <div className="relative">
          <input
            type="text"
            value={newTaskText}
            onChange={(event) => onNewTaskTextChange(event.target.value)}
            placeholder="New task..."
            className={`w-full ${tone.inputBg} ${tone.textPrimary} ${tone.inputPlaceholder} rounded-xl py-3 pl-4 pr-14 focus:outline-none focus:ring-2 ${tone.focusRing} transition-all border border-white/30 dark:border-white/10`}
          />

          <button
            type="submit"
            disabled={!newTaskText.trim()}
            className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-slate-200 dark:bg-white/15 hover:bg-slate-300 dark:hover:bg-white/25 text-slate-700 dark:text-slate-100 disabled:opacity-30 disabled:hover:bg-slate-200 dark:disabled:hover:bg-white/15 transition-all"
            aria-label="Add task"
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="flex gap-1.5 rounded-xl bg-slate-200/70 dark:bg-black/35 p-1 border border-white/40 dark:border-white/10">
          {PRIORITY_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = newTaskPriority === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onNewTaskPriorityChange(option.value)}
                aria-pressed={isSelected}
                aria-label={`Set priority: ${option.label}`}
                className={`flex-1 h-9 px-2 rounded-lg border text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 ${
                  isSelected
                    ? option.selectedClass
                    : "border-transparent text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-white/10"
                }`}
              >
                <Icon size={12} className={option.value === "medium" ? "rotate-90" : ""} />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </form>

      <div className="space-y-2 max-h-50 overflow-y-auto pr-2 custom-scrollbar">
        {tasks.length === 0 && (
          <div className="text-center py-6 text-slate-500 dark:text-slate-400 text-sm">
            No tasks yet.
          </div>
        )}

        {tasks.map((task) => {
          const priorityConfig = getPriorityConfig(task.priority);
          const isActive = activeTaskId === task.id;

          return (
            <div
              key={task.id}
              onClick={() => onSelectActiveTask(task.id)}
              className={`group flex items-center justify-between p-3 rounded-xl border transition-all duration-200 cursor-pointer relative overflow-hidden ${
                isActive
                  ? `${tone.cardSoft} ${tone.borderStrong} shadow-md`
                  : `bg-transparent border-transparent ${tone.hoverSoft} hover:border-white/25 dark:hover:border-white/15`
              } ${task.completed ? "opacity-65" : "opacity-100"}`}
            >
              {isActive && (
                <div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${priorityConfig.bgClass}`}
                />
              )}

              <div className="flex items-center gap-3 overflow-hidden pl-2">
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleTaskCompletion(task.id);
                  }}
                  className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                    task.completed
                      ? `${priorityConfig.bgClass} border-transparent`
                      : priorityConfig.uncheckedBorderClass
                  }`}
                  aria-label={`Mark complete: ${task.text}`}
                >
                  {task.completed && <Check size={12} className="text-white" />}
                </button>

                <div className="flex flex-col min-w-0">
                  <span
                    className={`truncate text-sm font-medium ${
                      task.completed
                        ? "line-through text-slate-500 dark:text-slate-400"
                        : `${tone.textPrimary}`
                    }`}
                  >
                    {task.text}
                  </span>
                  <div
                    className={`flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider ${priorityConfig.colorClass} opacity-95`}
                  >
                    {task.priority}
                  </div>
                </div>
              </div>

              <button
                onClick={(event) => {
                  event.stopPropagation();
                  onDeleteTask(task.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-500 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-300 transition-all"
                aria-label={`Delete task: ${task.text}`}
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
