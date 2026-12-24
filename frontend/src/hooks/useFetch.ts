//Wrapper around api calls defined in api, this simply manages data to be returned

import { useEffect, useRef, useState } from "react";

import type { UseFetchResult } from "@/types/Fetch";
// describes what useFetch will return
// function definition usefetch((), [])
export function useFetch<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const callId = useRef(0);

  useEffect(() => {
    const id = ++callId.current;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- temporary: hook is replaced by TanStack Query
    setLoading(true);
    setError(null);

    // fetcher function is what's coming from src/api
    fetcher()
      .then((result) => {
        if (id !== callId.current) return;
        // return because if id not equal, we are not in same request
        setData(result);
      })
      .catch((err: unknown) => {
        if (id !== callId.current) return;
        setError(err instanceof Error ? err : new Error(String(err)));
        //"is err a real Error object?" If yes convert it safely to string and throw
      })
      .finally(() => {
        //always runs no matter sucess or error
        if (id !== callId.current) return;
        setLoading(false);
      });

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional: invalidates the in-flight request
      callId.current++;
      // Ignore stale responses from older requests;
      // only the latest request may update state.
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- callers pass deps explicitly
  }, deps);

  return { data, loading, error };
}
