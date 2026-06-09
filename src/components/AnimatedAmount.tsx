"use client";

import { formatINR } from "@/lib/format";

interface Props {
  value: number;
  className?: string;
  large?: boolean;
}

export function AnimatedAmount({ value, className = "", large }: Props) {
  return (
    <span
      className={`tabular-nums transition-all duration-300 ${large ? "text-3xl font-bold" : "text-base font-semibold"} ${className}`}
      key={Math.round(value)}
    >
      {formatINR(value)}
    </span>
  );
}
