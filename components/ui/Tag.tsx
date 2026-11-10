type TagProps = {
  bg: string;
  color: string;
  children: React.ReactNode;
};

/** Small rounded tag with background + text color. */
export function Tag({ bg, color, children }: TagProps) {
  return (
    <span
      className="inline-flex rounded-[10px] px-[8px] py-[4px] text-[12px] font-[600] leading-tight"
      style={{ backgroundColor: bg, color }}
    >
      {children}
    </span>
  );
}