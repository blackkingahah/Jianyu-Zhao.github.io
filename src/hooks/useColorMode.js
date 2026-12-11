import { useEffect, useState } from "react";

const storageKey = "anleeno-color-mode";
const syncEvent = "anleeno-color-mode-sync";
const systemTheme = typeof window !== "undefined" && window.matchMedia
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : { matches: false, addEventListener() {}, removeEventListener() {} };

function readPreference() {
  try {
    const value = localStorage.getItem(storageKey);
    if (value === "dark" || value === "light") return value;
  } catch { /* The toggle also works when storage is unavailable. */ }
  return null;
}

export default function useColorMode() {
  const [preference, setPreference] = useState(readPreference);
  const [systemDark, setSystemDark] = useState(() => systemTheme.matches);
  const mode = preference ?? (systemDark ? "dark" : "light");

  useEffect(() => {
    const onSystemChange = (event) => setSystemDark(event.matches);
    const onStorage = (event) => {
      if (event.key === null || event.key === storageKey) setPreference(readPreference());
    };
    const onSync = () => setPreference(readPreference());
    systemTheme.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    window.addEventListener(syncEvent, onSync);
    return () => {
      systemTheme.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(syncEvent, onSync);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  function setColorPreference(nextPref) {
    const normalized = nextPref === "dark" || nextPref === "light" ? nextPref : null;
    setPreference(normalized);
    try {
      if (normalized) localStorage.setItem(storageKey, normalized);
      else localStorage.removeItem(storageKey);
    } catch { /* Keep the in-memory preference for this visit. */ }
    window.dispatchEvent(new Event(syncEvent));
  }

  function toggleMode() {
    setColorPreference(mode === "dark" ? "light" : "dark");
  }

  return [mode, toggleMode, preference ?? "system", setColorPreference];
}
