"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Toast } from "./Toast";

const EMAIL = "leonardobetti@gmail.com";
const EMAIL_DISPLAY = "leonardobetti [at] gmail [dot] com";

interface ContactEmailProps {
  className?: string;
}

export function ContactEmail({ className = "" }: ContactEmailProps) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    },
    []
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setOpen(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setOpen(false), 4200);
    } catch {
      setOpen(false);
    }
  }, []);

  return (
    <>
      <button
        aria-label="Copy email address"
        className={`text-small hover:text-accent inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center bg-transparent p-0 leading-[inherit] text-inherit transition-colors md:min-h-0 md:min-w-0 ${className}`}
        onClick={copyEmail}
        type="button"
      >
        <span className="hidden md:inline">Email</span>
        <svg
          aria-hidden="true"
          className="size-4 fill-none stroke-current md:hidden"
          viewBox="0 0 24 24"
        >
          <rect height="14" rx="2" strokeWidth="1.75" width="18" x="3" y="5" />
          <path d="m4 7 8 6 8-6" strokeWidth="1.75" />
        </svg>
      </button>
      <Toast
        message={`${EMAIL_DISPLAY}. Copied to your clipboard. Paste it into a new email.`}
        open={open}
        title="Email copied"
      />
    </>
  );
}
