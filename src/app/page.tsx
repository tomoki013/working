"use client";

import { useState } from "react";
import { AppFooter } from "../../features/pomodoro/components/AppFooter";
import { BackgroundDecorations } from "../../features/pomodoro/components/BackgroundDecorations";
import { ClockPanel } from "../../features/pomodoro/components/ClockPanel";
import { FocusCard } from "../../features/pomodoro/components/FocusCard";
import { MemoPanel } from "../../features/pomodoro/components/MemoPanel";
import { ModeTabs } from "../../features/pomodoro/components/ModeTabs";
import { SettingsModal } from "../../features/pomodoro/components/SettingsModal";
import { TaskPanel } from "../../features/pomodoro/components/TaskPanel";
import { ThemeToggleButton } from "../../features/pomodoro/components/ThemeToggleButton";
import { TimerCircle } from "../../features/pomodoro/components/TimerCircle";
import { TimerControls } from "../../features/pomodoro/components/TimerControls";
import { STORAGE_KEYS } from "../../features/pomodoro/constants";
import { useClock } from "../../features/pomodoro/hooks/useClock";
import { useLocalStorageState } from "../../features/pomodoro/hooks/useLocalStorageState";
import { useMemoNote } from "../../features/pomodoro/hooks/useMemoNote";
import { usePomodoro } from "../../features/pomodoro/hooks/usePomodoro";
import { useSettingsModalLock } from "../../features/pomodoro/hooks/useSettingsModalLock";
import { useTasks } from "../../features/pomodoro/hooks/useTasks";
import { useTheme } from "../../features/pomodoro/hooks/useTheme";
import { isTimerPosition } from "../../features/pomodoro/lib/guards";
import { getBgGradient, getUiTone } from "../../features/pomodoro/lib/theme";
import type { TimerPosition } from "../../features/pomodoro/types";

export default function Home() {
  const [showSettings, setShowSettings] = useState(false);
  const [timerPosition, setTimerPosition] = useLocalStorageState<TimerPosition>(
    STORAGE_KEYS.timerPosition,
    "left",
    isTimerPosition,
  );

  const tone = getUiTone();
  const { isDarkMode, toggleTheme } = useTheme();
  const { currentTime } = useClock();
  const { memo, setMemo } = useMemoNote();
  const {
    mode,
    setMode,
    durations,
    setDuration,
    timeLeft,
    isActive,
    toggleTimer,
    resetTimer,
    progress,
  } = usePomodoro();
  const {
    tasks,
    newTaskText,
    setNewTaskText,
    newTaskPriority,
    setNewTaskPriority,
    activeTaskId,
    activeTask,
    addTask,
    toggleTaskCompletion,
    deleteTask,
    selectActiveTask,
  } = useTasks();

  useSettingsModalLock(showSettings);

  const timerPaneOrder = timerPosition === "left" ? "md:order-1" : "md:order-2";
  const sidePaneOrder = timerPosition === "left" ? "md:order-2" : "md:order-1";

  return (
    <div className={`${isDarkMode ? "dark" : ""} w-full`}>
      <div
        className={`min-h-screen w-full bg-gradient-to-br ${getBgGradient(
          mode,
          isDarkMode,
        )} text-slate-800 dark:text-slate-100 flex flex-col items-center justify-center p-4 transition-all duration-1000 ease-in-out font-sans overflow-y-auto relative`}
      >
        <BackgroundDecorations mode={mode} isDarkMode={isDarkMode} />
        <ClockPanel currentTime={currentTime} />
        <ThemeToggleButton isDarkMode={isDarkMode} onToggle={toggleTheme} />

        <div className="w-full max-w-6xl z-10 py-4 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className={`${timerPaneOrder} md:sticky md:top-6 self-start`}>
            <div
              className={`w-full ${tone.card} backdrop-blur-3xl border ${tone.border} rounded-3xl shadow-2xl overflow-hidden p-8 flex flex-col items-center transition-colors duration-500 relative`}
            >
              <ModeTabs mode={mode} onChangeMode={setMode} />
              <FocusCard activeTask={activeTask} />
              <TimerCircle
                mode={mode}
                timeLeft={timeLeft}
                progress={progress}
                isActive={isActive}
                isDarkMode={isDarkMode}
              />
              <TimerControls
                mode={mode}
                isActive={isActive}
                isDarkMode={isDarkMode}
                onReset={resetTimer}
                onToggle={toggleTimer}
                onOpenSettings={() => setShowSettings(true)}
              />
            </div>
          </div>

          <div className={`${sidePaneOrder} flex flex-col gap-6`}>
            <TaskPanel
              tasks={tasks}
              activeTaskId={activeTaskId}
              newTaskText={newTaskText}
              newTaskPriority={newTaskPriority}
              onNewTaskTextChange={setNewTaskText}
              onNewTaskPriorityChange={setNewTaskPriority}
              onAddTask={addTask}
              onToggleTaskCompletion={toggleTaskCompletion}
              onDeleteTask={deleteTask}
              onSelectActiveTask={selectActiveTask}
            />

            <MemoPanel memo={memo} onMemoChange={setMemo} />
          </div>
        </div>

        <SettingsModal
          show={showSettings}
          mode={mode}
          durations={durations}
          timerPosition={timerPosition}
          onTimerPositionChange={setTimerPosition}
          onDurationChange={setDuration}
          onClose={() => setShowSettings(false)}
        />

        <AppFooter />
      </div>
    </div>
  );
}
