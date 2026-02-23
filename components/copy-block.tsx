"use client";

import { useState } from "react";

type CopyBlockProps = {
  title: string;
  code: string;
  language?: string;
};

export function CopyBlock({ title, code, language = "txt" }: CopyBlockProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 1800);
    } catch {
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 2200);
    }
  };

  return (
    <section className="code-block">
      <div className="code-block__head">
        <strong>{title}</strong>
        <div className="code-block__actions">
          <span>{language}</span>
          <button type="button" onClick={onCopy}>
            {status === "copied" ? "Kopiert" : status === "error" ? "Fehler" : "Kopieren"}
          </button>
        </div>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </section>
  );
}
