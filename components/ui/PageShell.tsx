type PageShellProps = {
  children: React.ReactNode;
  className?: string;
  hasBottomBar?: boolean;
};

/** Page container: centered 390px max, full bleed bg, font applied. */
export function PageShell({
  children,
  className = "",
  hasBottomBar = false,
}: PageShellProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[390px] min-h-screen overflow-hidden bg-[#f4f8f5] text-[#14291c] ${className}`}
    >
      {children}
      {hasBottomBar && <div className="pointer-events-none absolute inset-x-0 bottom-0" />}
    </div>
  );
}