"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}

export function RevealSection({
  children,
  className = "",
  delay = 0,
  id,
}: RevealSectionProps) {
  return (
    <m.section
      className={className}
      id={id}
      initial={{ opacity: 0, y: 16 }}
      transition={{
        duration: 0.42,
        delay,
        ease: EASE,
      }}
      viewport={{
        once: true,
        amount: "some",
      }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </m.section>
  );
}
