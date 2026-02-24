import { FileText } from "lucide-react";
import { getUiTone } from "../lib/theme";

interface MemoPanelProps {
  memo: string;
  onMemoChange: (value: string) => void;
}

export const MemoPanel = ({ memo, onMemoChange }: MemoPanelProps) => {
  const tone = getUiTone();

  return (
    <div
      className={`w-full ${tone.card} backdrop-blur-3xl border ${tone.border} rounded-3xl p-6 shadow-xl transition-colors duration-500`}
    >
      <h3
        className={`text-sm font-medium ${tone.textMuted} uppercase tracking-widest mb-4 flex items-center gap-2`}
      >
        <FileText size={14} /> Memo
      </h3>
      <textarea
        value={memo}
        onChange={(event) => onMemoChange(event.target.value)}
        placeholder="Write your thoughts..."
        className={`w-full h-32 ${tone.inputBg} ${tone.textPrimary} ${tone.inputPlaceholder} rounded-xl p-4 focus:outline-none focus:ring-2 ${tone.focusRing} transition-all border border-white/30 dark:border-white/10 resize-none leading-relaxed text-sm`}
      />
    </div>
  );
};
