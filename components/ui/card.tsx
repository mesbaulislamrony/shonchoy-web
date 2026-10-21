"use client";

import * as React from "react";

/** White surface card — radius 20, card shadow, from design-guidelines §4. */
export function Card({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-[20px] bg-white px-[18px] pt-[18px] pb-5 shadow-[0_2px_12px_rgba(10,60,30,0.08)] ${className}`}
    >
      {children}
    </div>
  );
}
