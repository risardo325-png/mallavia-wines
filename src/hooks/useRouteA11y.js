import { useEffect } from "react";

export function useRouteA11y(title, ready = true) {
  useEffect(() => {
    document.title = title;
    if (!ready) return undefined;

    const frame = window.requestAnimationFrame(() => {
      const target =
        document.querySelector("#main-content h1") ??
        document.getElementById("main-content");
      target?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [ready, title]);
}
