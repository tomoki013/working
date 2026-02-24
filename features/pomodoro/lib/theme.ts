import type { Mode, Priority, PriorityConfig } from "../types";

interface ModeStyle {
  progressStroke: string;
  sliderAccent: string;
  bgLight: string;
  bgDark: string;
  activeButton: string;
  iconColor: string;
  pingColor: string;
  modalButton: string;
  primaryBlob: string;
  secondaryBlob: string;
}

interface UiTone {
  card: string;
  cardSoft: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  inputBg: string;
  inputPlaceholder: string;
  hoverSoft: string;
  focusRing: string;
}

const MODE_STYLES: Record<Mode, ModeStyle> = {
  focus: {
    progressStroke: "stroke-rose-500 dark:stroke-rose-300",
    sliderAccent: "accent-rose-500 dark:accent-rose-300",
    bgLight: "from-rose-50 via-white to-rose-50",
    bgDark: "from-slate-950 via-rose-950/30 to-slate-900",
    activeButton:
      "bg-gradient-to-br from-rose-400 to-rose-600 shadow-[0_0_30px_rgba(244,63,94,0.6)]",
    iconColor: "fill-rose-500 text-rose-500 dark:fill-rose-300 dark:text-rose-300",
    pingColor: "bg-rose-400",
    modalButton: "bg-rose-500 hover:bg-rose-600",
    primaryBlob: "bg-rose-400 dark:bg-rose-500",
    secondaryBlob: "bg-orange-400 dark:bg-orange-500",
  },
  short: {
    progressStroke: "stroke-emerald-500 dark:stroke-emerald-300",
    sliderAccent: "accent-emerald-500 dark:accent-emerald-300",
    bgLight: "from-emerald-50 via-white to-emerald-50",
    bgDark: "from-slate-950 via-emerald-950/30 to-slate-900",
    activeButton:
      "bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-[0_0_30px_rgba(16,185,129,0.6)]",
    iconColor:
      "fill-emerald-500 text-emerald-500 dark:fill-emerald-300 dark:text-emerald-300",
    pingColor: "bg-emerald-400",
    modalButton: "bg-emerald-500 hover:bg-emerald-600",
    primaryBlob: "bg-emerald-400 dark:bg-emerald-500",
    secondaryBlob: "bg-teal-400 dark:bg-teal-500",
  },
  long: {
    progressStroke: "stroke-sky-500 dark:stroke-sky-300",
    sliderAccent: "accent-sky-500 dark:accent-sky-300",
    bgLight: "from-sky-50 via-white to-sky-50",
    bgDark: "from-slate-950 via-sky-950/30 to-slate-900",
    activeButton:
      "bg-gradient-to-br from-sky-400 to-sky-600 shadow-[0_0_30px_rgba(14,165,233,0.6)]",
    iconColor: "fill-sky-500 text-sky-500 dark:fill-sky-300 dark:text-sky-300",
    pingColor: "bg-sky-400",
    modalButton: "bg-sky-500 hover:bg-sky-600",
    primaryBlob: "bg-sky-400 dark:bg-sky-500",
    secondaryBlob: "bg-blue-400 dark:bg-blue-500",
  },
};

const LIGHT_TONE: UiTone = {
  card: "bg-white/70",
  cardSoft: "bg-white/50",
  border: "border-white/60",
  borderStrong: "border-slate-200/80",
  textPrimary: "text-slate-800",
  textSecondary: "text-slate-600",
  textMuted: "text-slate-500",
  inputBg: "bg-white/70",
  inputPlaceholder: "placeholder-slate-400",
  hoverSoft: "hover:bg-white/50",
  focusRing: "focus:ring-slate-400/60",
};

const DARK_TONE: UiTone = {
  card: "dark:bg-slate-900/55",
  cardSoft: "dark:bg-slate-900/35",
  border: "dark:border-white/15",
  borderStrong: "dark:border-white/25",
  textPrimary: "dark:text-slate-100",
  textSecondary: "dark:text-slate-300",
  textMuted: "dark:text-slate-400",
  inputBg: "dark:bg-black/35",
  inputPlaceholder: "dark:placeholder-slate-500",
  hoverSoft: "dark:hover:bg-white/10",
  focusRing: "dark:focus:ring-white/25",
};

const PRIORITY_STYLES: Record<Priority, PriorityConfig> = {
  high: {
    colorClass: "text-rose-500 dark:text-rose-300",
    bgClass: "bg-rose-500",
    gradientClass: "from-rose-500/20 to-rose-500/5",
    chipBgClass: "bg-rose-100 dark:bg-rose-500/25",
    uncheckedBorderClass:
      "border-slate-300 dark:border-slate-500 hover:border-rose-400 dark:hover:border-rose-300",
  },
  medium: {
    colorClass: "text-amber-500 dark:text-amber-300",
    bgClass: "bg-amber-500",
    gradientClass: "from-amber-500/20 to-amber-500/5",
    chipBgClass: "bg-amber-100 dark:bg-amber-500/25",
    uncheckedBorderClass:
      "border-slate-300 dark:border-slate-500 hover:border-amber-400 dark:hover:border-amber-300",
  },
  low: {
    colorClass: "text-blue-500 dark:text-blue-300",
    bgClass: "bg-blue-500",
    gradientClass: "from-blue-500/20 to-blue-500/5",
    chipBgClass: "bg-blue-100 dark:bg-blue-500/25",
    uncheckedBorderClass:
      "border-slate-300 dark:border-slate-500 hover:border-blue-400 dark:hover:border-blue-300",
  },
};

export const getUiTone = (): UiTone => ({
  card: `${LIGHT_TONE.card} ${DARK_TONE.card}`,
  cardSoft: `${LIGHT_TONE.cardSoft} ${DARK_TONE.cardSoft}`,
  border: `${LIGHT_TONE.border} ${DARK_TONE.border}`,
  borderStrong: `${LIGHT_TONE.borderStrong} ${DARK_TONE.borderStrong}`,
  textPrimary: `${LIGHT_TONE.textPrimary} ${DARK_TONE.textPrimary}`,
  textSecondary: `${LIGHT_TONE.textSecondary} ${DARK_TONE.textSecondary}`,
  textMuted: `${LIGHT_TONE.textMuted} ${DARK_TONE.textMuted}`,
  inputBg: `${LIGHT_TONE.inputBg} ${DARK_TONE.inputBg}`,
  inputPlaceholder: `${LIGHT_TONE.inputPlaceholder} ${DARK_TONE.inputPlaceholder}`,
  hoverSoft: `${LIGHT_TONE.hoverSoft} ${DARK_TONE.hoverSoft}`,
  focusRing: `${LIGHT_TONE.focusRing} ${DARK_TONE.focusRing}`,
});

export const getBgGradient = (mode: Mode, isDarkMode: boolean): string =>
  isDarkMode ? MODE_STYLES[mode].bgDark : MODE_STYLES[mode].bgLight;

export const getSliderColor = (mode: Mode): string =>
  MODE_STYLES[mode].sliderAccent;

export const getProgressStrokeClass = (mode: Mode): string =>
  MODE_STYLES[mode].progressStroke;

export const getRichButtonGradient = (
  mode: Mode,
  isActive: boolean,
  isDarkMode: boolean,
): string => {
  if (isActive) return MODE_STYLES[mode].activeButton;

  return isDarkMode
    ? "bg-gradient-to-br from-white/15 to-white/5 border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_10px_rgba(0,0,0,0.45)]"
    : "bg-gradient-to-br from-white to-slate-100 border border-white shadow-[inset_0_1px_4px_rgba(255,255,255,0.8),0_4px_10px_rgba(0,0,0,0.1)]";
};

export const getRichButtonIconColor = (
  mode: Mode,
  isActive: boolean,
): string => {
  if (isActive) return "fill-white text-white drop-shadow-md";
  return MODE_STYLES[mode].iconColor;
};

export const getPingColorClass = (mode: Mode): string =>
  MODE_STYLES[mode].pingColor;

export const getModalDoneButtonClass = (mode: Mode): string =>
  MODE_STYLES[mode].modalButton;

export const getPrimaryBlobClass = (mode: Mode): string =>
  MODE_STYLES[mode].primaryBlob;

export const getSecondaryBlobClass = (mode: Mode): string =>
  MODE_STYLES[mode].secondaryBlob;

export const getPriorityConfig = (priority: Priority): PriorityConfig =>
  PRIORITY_STYLES[priority];
