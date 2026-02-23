"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "cf-demo-cookie-notice-dismissed";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY) === "1";
    setVisible(!dismissed);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <aside className="cookie-notice" aria-live="polite">
      <p>
        This demo uses only strictly necessary cookies (for example, theme
        preference). No tracking or analytics cookies are used. Read more in the{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem(STORAGE_KEY, "1");
          setVisible(false);
        }}
      >
        Understood
      </button>
    </aside>
  );
}
