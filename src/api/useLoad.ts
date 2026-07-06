import { useCallback, useEffect, useRef, useState } from "react";

export type DataSource = "mock" | "api";

/**
 * Load a collection from the API with a bundled-mock fallback.
 * Renders the fallback immediately; if the API responds, swaps to live data
 * and marks the source as "api". A failed request keeps the mock silently,
 * so the prototype works with no server running.
 */
export function useLoad<T>(loader: () => Promise<T>, fallback: T) {
  const [data, setData] = useState<T>(fallback);
  const [source, setSource] = useState<DataSource>("mock");
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  const reload = useCallback(async () => {
    try {
      const value = await loaderRef.current();
      setData(value);
      setSource("api");
    } catch {
      // API not reachable — keep showing the bundled mock data.
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    loaderRef
      .current()
      .then((value) => {
        if (!cancelled) {
          setData(value);
          setSource("api");
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, source, reload, setData };
}
