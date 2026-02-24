import { Armchair, Brain, Coffee, type LucideIcon } from "lucide-react";
import type { Mode } from "../types";

interface ModeTabsProps {
  mode: Mode;
  onChangeMode: (mode: Mode) => void;
}

const MODES: ReadonlyArray<{
  id: Mode;
  label: string;
  icon: LucideIcon;
}> = [
  { id: "focus", label: "Focus", icon: Brain },
  { id: "short", label: "Short", icon: Coffee },
  { id: "long", label: "Long", icon: Armchair },
];

export const ModeTabs = ({ mode, onChangeMode }: ModeTabsProps) => {
  return (
    <div className="flex items-center justify-between w-full mb-8 bg-slate-200/60 dark:bg-black/35 p-1.5 rounded-full transition-colors duration-500 border border-white/35 dark:border-white/10">
      {MODES.map((item) => (
        <button
          key={item.id}
          onClick={() => onChangeMode(item.id)}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
            mode === item.id
              ? "bg-white dark:bg-white/20 text-slate-800 dark:text-slate-100 shadow-sm"
              : "text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-white/40 dark:hover:bg-white/10"
          }`}
        >
          <item.icon size={14} />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
};
