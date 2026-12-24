import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * One query-string parameter as state, so it survives refresh, Back and pasted links.
 * An empty value removes the parameter from the URL. Updates replace the history entry
 * instead of adding one per keystroke.
 */
export function useQueryParam(key: string): [string, (value: string) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get(key) ?? "";

  const setValue = useCallback(
    (next: string) => {
      setSearchParams(
        (params) => {
          if (next) {
            params.set(key, next);
          } else {
            params.delete(key);
          }
          return params;
        },
        { replace: true },
      );
    },
    [key, setSearchParams],
  );

  return [value, setValue];
}
