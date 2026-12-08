"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Mirror of the old SPA behaviour: jump to the top on every route change. */
export default function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}