"use client";

import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

type Theme = "light" | "dark";

const themeEvent = "theme";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(themeEvent, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(themeEvent, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    return;
  } finally {
    window.dispatchEvent(new Event(themeEvent));
  }
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light");
  const isDark = theme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      aria-pressed={isDark}
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      className="tap"
    >
      <span className="inline dark:hidden">다크 모드</span>
      <span className="hidden dark:inline">라이트 모드</span>
    </Button>
  );
}
