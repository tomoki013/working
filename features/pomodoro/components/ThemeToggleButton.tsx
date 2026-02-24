import { Moon, Sun } from "lucide-react";

interface ThemeToggleButtonProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

export const ThemeToggleButton = ({
  isDarkMode,
  onToggle,
}: ThemeToggleButtonProps) => {
  return (
    <button
      onClick={onToggle}
      className="fixed top-6 right-6 p-3 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-white/15 shadow-lg hover:scale-110 transition-all z-40 text-slate-700 dark:text-slate-100"
      aria-label="Toggle theme"
    >
      {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};
