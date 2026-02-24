import { getPrimaryBlobClass, getSecondaryBlobClass } from "../lib/theme";
import type { Mode } from "../types";

interface BackgroundDecorationsProps {
  mode: Mode;
  isDarkMode: boolean;
}

export const BackgroundDecorations = ({
  mode,
  isDarkMode,
}: BackgroundDecorationsProps) => {
  return (
    <>
      <div
        className={`fixed top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] transition-colors duration-1000 pointer-events-none ${
          isDarkMode ? "opacity-20" : "opacity-40 mix-blend-multiply"
        } ${getPrimaryBlobClass(mode)}`}
      />
      <div
        className={`fixed bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] transition-colors duration-1000 pointer-events-none ${
          isDarkMode ? "opacity-20" : "opacity-40 mix-blend-multiply"
        } ${getSecondaryBlobClass(mode)}`}
      />
    </>
  );
};
