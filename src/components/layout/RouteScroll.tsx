"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

export function RouteScroll() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const historyDestination = useRef<string | null>(null);

  useLayoutEffect(() => {
    const rememberHistoryDestination = () => {
      historyDestination.current = window.location.pathname;
    };
    window.addEventListener("popstate", rememberHistoryDestination);
    return () => window.removeEventListener("popstate", rememberHistoryDestination);
  }, []);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const isHistoryNavigation = historyDestination.current === pathname;
    historyDestination.current = null;
    if (!isHistoryNavigation && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  return null;
}
