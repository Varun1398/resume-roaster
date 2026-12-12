import { useRoastlyStore } from "../../app/roastlyStore";

export const useThemeMode = () => {
  const mode = useRoastlyStore((state) => state.mode);
  const toggleTheme = useRoastlyStore((state) => state.toggleTheme);
  return { mode, toggleTheme };
};
