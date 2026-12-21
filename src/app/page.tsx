"use client";

import { useEffect } from "react";
declare global { interface Window { __DIGITOOT_STORE_INITIALIZED__?: boolean } }

import { storeMarkup } from "@/lib/store-markup";

export default function HomePage() {
  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-digitoot-store="true"]'
    );
    if (existing || window.__DIGITOOT_STORE_INITIALIZED__) return;

    const script = document.createElement("script");
    script.src = "/digitoot-store.js";
    script.async = false;
    script.dataset.digitootStore = "true";
    document.body.appendChild(script);

    return () => {
      // Keep the script and its single initialization alive during client navigation.
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: storeMarkup }} />;
}
