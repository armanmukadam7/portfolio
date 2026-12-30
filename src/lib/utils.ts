export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/$/,
  ""
);

export function scheduleIdle(
  cb: () => void,
  timeout = 1200,
  fallbackMs = 250
): () => void {
  const win = window as Window & {
    requestIdleCallback?: (
      fn: () => void,
      opts?: { timeout: number }
    ) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (typeof win.requestIdleCallback === "function") {
    const id = win.requestIdleCallback(cb, { timeout });
    return () => {
      win.cancelIdleCallback?.(id);
    };
  }

  const id = window.setTimeout(cb, fallbackMs);
  return () => {
    window.clearTimeout(id);
  };
}
