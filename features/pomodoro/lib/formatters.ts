export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remain = seconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${remain
    .toString()
    .padStart(2, "0")}`;
};

export const formatClockTime = (date: Date): string =>
  date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export const formatDate = (date: Date): string =>
  date.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
