"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const INSTALL_COMMAND =
  "npx skills add leonardobetti/pd-portfolio-review@pd-portfolio-review";

interface InstallCommandProps {
  className?: string;
}

export function InstallCommand({ className = "" }: InstallCommandProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    },
    []
  );

  const copy = useCallback(async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      ok = true;
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = INSTALL_COMMAND;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand("copy");
        document.body.removeChild(area);
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      setCopied(false);
      return;
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  }, []);

  return (
    <div
      className={`flex w-full flex-col gap-3 sm:flex-row sm:items-stretch ${className}`}
    >
      <code className="mono border-border bg-surface text-muted-strong flex min-w-0 flex-1 items-center overflow-x-auto border px-4 py-3 whitespace-nowrap">
        {INSTALL_COMMAND}
      </code>
      <button
        className="border-accent bg-accent-soft text-small text-foreground hover:bg-accent hover:text-background grid min-h-11 shrink-0 cursor-pointer place-items-center border px-5 py-3 font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.98]"
        onClick={copy}
        type="button"
      >
        <span aria-hidden className="invisible col-start-1 row-start-1">
          Copy command
        </span>
        <span className="col-start-1 row-start-1">
          {copied ? "Copied" : "Copy command"}
        </span>
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied install command" : ""}
      </span>
    </div>
  );
}
