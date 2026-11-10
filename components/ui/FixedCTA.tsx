import * as React from "react";

type FixedCTAProps = {
  children: React.ReactNode;
  className?: string;
};

/** Fixed bottom bar with a fade-gradient backdrop; stays pinned to the bottom of the screen. */
export function FixedCTA({ children, className = "" }: FixedCTAProps) {
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 flex justify-center pb-[100px] pt-[24px]">
        <div className="w-full max-w-[390px] rounded-b-[20px] bg-gradient-to-t from-[#f4f8f5] to-transparent p-[24px] pt-[18px]" />
      </div>
      <div
        className={`fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2 rounded-[20px] bg-[#f4f8f5] px-[18px] pb-[18px] pt-[14px] shadow-[0_2px_12px_rgba(10,60,30,0.08)] ${className}`}
      >
        {children}
      </div>
    </>
  );
}