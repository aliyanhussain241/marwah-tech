import { useSyncExternalStore } from "react";

const desktop = window.matchMedia(
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (not (any-pointer: coarse)) and (prefers-reduced-motion: no-preference)"
);

function subscribe(update) {
  desktop.addEventListener("change", update);
  return () => desktop.removeEventListener("change", update);
}

export default function useDesktopMotion() {
  return useSyncExternalStore(subscribe, () => desktop.matches);
}
