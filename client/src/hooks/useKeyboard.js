import { useEffect } from "react";

export function useKeyboard(keyMap) {
  useEffect(() => {
    const handler = (e) => {
      const fn = keyMap[e.key] ?? keyMap[e.key.toLowerCase()];
      fn?.(e);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [keyMap]);
}
