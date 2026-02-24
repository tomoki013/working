import { STORAGE_KEYS } from "../constants";
import { isString } from "../lib/guards";
import { useLocalStorageState } from "./useLocalStorageState";

export const useMemoNote = () => {
  const [memo, setMemo] = useLocalStorageState<string>(
    STORAGE_KEYS.memo,
    "",
    isString,
  );

  return { memo, setMemo };
};
