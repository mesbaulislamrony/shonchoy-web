type AvatarProps = {
  letter: string;
  color: string;
  bg?: string;
  size?: number;
};

/** Round avatar with a letter. */
export function Avatar({ letter, color, bg = "#d9e6de", size = 44 }: AvatarProps) {
  return (
    <div
      className="flex items-center justify-center rounded-full"
      style={{ width: size, height: size, backgroundColor: bg, color }}
    >
      <span className="font-bold leading-none" style={{ fontSize: size * 0.45 }}>
        {letter}
      </span>
    </div>
  );
}