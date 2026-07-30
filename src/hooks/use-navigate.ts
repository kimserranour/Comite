"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";

/**
 * Drop-in replacement for react-router-dom's `useNavigate` on top of the
 * Next.js App Router. Supports `navigate(path)` and `navigate(-1)`.
 */
export function useNavigate() {
  const router = useRouter();

  return useCallback(
    (to: string | number) => {
      if (typeof to === "number") {
        router.back();
        return;
      }
      router.push(to);
    },
    [router]
  );
}
