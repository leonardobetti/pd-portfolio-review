"use client";

import { AnimatePresence, m } from "motion/react";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const EASE: [number, number, number, number] = [0.33, 1, 0.68, 1];

function subscribeNoop() {
  return () => {
    // Static client snapshot never updates.
  };
}

function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

interface ToastProps {
  message: string;
  open: boolean;
  title: string;
}

export function Toast({ open, title, message }: ToastProps) {
  const isClient = useIsClient();

  if (!isClient) {
    return null;
  }

  return createPortal(
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex justify-center p-4 sm:inset-x-auto sm:right-0 sm:left-auto sm:justify-end sm:p-6"
      data-toast
      style={{ position: "fixed", bottom: 0, zIndex: 100 }}
    >
      <AnimatePresence>
        {open ? (
          <m.div
            animate={{ opacity: 1, y: 0 }}
            aria-live="polite"
            className="border-border bg-surface w-full max-w-[22rem] border px-4 py-3"
            exit={{ opacity: 0, y: 8 }}
            initial={{ opacity: 0, y: 12 }}
            key="toast"
            role="status"
            transition={{ duration: 0.25, ease: EASE }}
          >
            <p className="text-small text-accent font-medium">{title}</p>
            <p className="text-small text-muted-strong mt-1.5">{message}</p>
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>,
    document.body
  );
}
