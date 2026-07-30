"use client";

import { useCallback, useMemo } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams as useNextSearchParams,
} from "next/navigation";

type SearchParamsUpdater =
  | URLSearchParams
  | ((previous: URLSearchParams) => URLSearchParams);

interface SetSearchParamsOptions {
  replace?: boolean;
}

type SetSearchParams = (
  updater: SearchParamsUpdater,
  options?: SetSearchParamsOptions
) => void;

/**
 * Drop-in replacement for react-router-dom's `useSearchParams` on top of the
 * Next.js App Router.
 *
 * The Committee module manages every filter, dialog and pagination state through
 * URL search params using the react-router tuple API, including the functional
 * updater form that mutates and returns the previous params. Next's own
 * `useSearchParams` is read-only, so this hook adds the setter half and keeps
 * the mutate-and-return contract intact.
 */
export function useSearchParams(): [URLSearchParams, SetSearchParams] {
  const router = useRouter();
  const pathname = usePathname();
  const readonlyParams = useNextSearchParams();

  // A mutable copy — callers mutate this instance directly inside the updater.
  const searchParams = useMemo(
    () => new URLSearchParams(readonlyParams?.toString() ?? ""),
    [readonlyParams]
  );

  const setSearchParams = useCallback<SetSearchParams>(
    (updater, options) => {
      const previous = new URLSearchParams(readonlyParams?.toString() ?? "");
      const next =
        typeof updater === "function" ? updater(previous) : updater;

      const queryString = next.toString();
      const url = queryString ? `${pathname}?${queryString}` : pathname;

      if (options?.replace) {
        router.replace(url, { scroll: false });
        return;
      }
      router.push(url, { scroll: false });
    },
    [pathname, readonlyParams, router]
  );

  return [searchParams, setSearchParams];
}
