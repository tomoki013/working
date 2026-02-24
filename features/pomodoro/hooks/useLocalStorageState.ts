import { useEffect, useState } from "react";

type Validator<T> = (value: unknown) => value is T;

export const useLocalStorageState = <T>(
  key: string,
  initialValue: T,
  validate: Validator<T>,
) => {
  const getInitialState = (): T => {
    if (typeof window === "undefined") return initialValue;

    const raw = window.localStorage.getItem(key);
    if (raw !== null) {
      try {
        const parsed: unknown = JSON.parse(raw) as unknown;
        if (validate(parsed)) {
          return parsed;
        }
      } catch {
        // Ignore parse errors and fall back to the provided initial value.
      }
    }

    if (raw !== null) {
      window.localStorage.removeItem(key);
    }

    return initialValue;
  };

  const [state, setState] = useState<T>(getInitialState);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState] as const;
};
