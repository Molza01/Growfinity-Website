"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function LegacyHomeLinks() {
  const router = useRouter();

  useEffect(() => {
    function follow() {
      const hash = window.location.hash;
      if (/^#(?:service-[\w-]+|services|meta-campaign|google-campaign|linkedin)$/.test(hash)) {
        router.replace("/services" + hash);
      } else if (/^#(?:about|philosophy|process|stage-0[1-4])$/.test(hash)) {
        router.replace("/about" + (hash === "#stage-01" ? "#process" : hash));
      } else if (/^#work(?:-[\w-]+)?$/.test(hash)) {
        router.replace("/work" + hash);
      } else if (hash === "#contact") {
        router.replace("/contact");
      }
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [router]);

  return null;
}
