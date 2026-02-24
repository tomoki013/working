import { useCallback, useEffect, useMemo, useState } from "react";
import { STORAGE_KEYS } from "../constants";
import { isNumberOrNull, isTaskList } from "../lib/guards";
import type { Priority } from "../types";
import { useLocalStorageState } from "./useLocalStorageState";

export const useTasks = () => {
  const [tasks, setTasks] = useLocalStorageState(
    STORAGE_KEYS.tasks,
    [],
    isTaskList,
  );
  const [activeTaskId, setActiveTaskId] = useLocalStorageState<number | null>(
    STORAGE_KEYS.activeTaskId,
    null,
    isNumberOrNull,
  );

  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>("medium");

  const addTask = useCallback(() => {
    const trimmed = newTaskText.trim();
    if (!trimmed) return;

    const taskId = Date.now();
    const nextTask = {
      id: taskId,
      text: trimmed,
      priority: newTaskPriority,
      completed: false,
    };

    setTasks((prev) => [...prev, nextTask]);
    setNewTaskText("");
    setNewTaskPriority("medium");
    setActiveTaskId((prev) => prev ?? taskId);
  }, [newTaskPriority, newTaskText, setActiveTaskId, setTasks]);

  const toggleTaskCompletion = useCallback(
    (id: number) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task,
        ),
      );
    },
    [setTasks],
  );

  const deleteTask = useCallback(
    (id: number) => {
      setTasks((prev) => prev.filter((task) => task.id !== id));
      setActiveTaskId((prev) => (prev === id ? null : prev));
    },
    [setActiveTaskId, setTasks],
  );

  const selectActiveTask = useCallback((id: number) => {
    setActiveTaskId(id);
  }, [setActiveTaskId]);

  useEffect(() => {
    if (activeTaskId === null) return;
    if (!tasks.some((task) => task.id === activeTaskId)) {
      setActiveTaskId(null);
    }
  }, [activeTaskId, setActiveTaskId, tasks]);

  const activeTask = useMemo(
    () => tasks.find((task) => task.id === activeTaskId) ?? null,
    [activeTaskId, tasks],
  );

  return {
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
  };
};
