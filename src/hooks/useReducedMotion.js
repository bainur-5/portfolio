import { useSyncExternalStore } from "react";
const query = "(prefers-reduced-motion: reduce)";
function subscribe(callback) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const snapshot = () => window.matchMedia(query).matches;
// Reactively handles preference changes as well as the initial browser setting.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
