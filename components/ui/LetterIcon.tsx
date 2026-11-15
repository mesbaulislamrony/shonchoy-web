type LetterIconProps = {
  letter: string;
  color: string;
  bg: string;
  size?: number;
};

export function LetterIcon({ letter, color, bg, size = 40 }: LetterIconProps) {
  return (
    <div
      className="flex items-center justify-center rounded-[12px]"
      style={{ width: size, height: size, backgroundColor: bg, color }}>
      <span className="font-bold leading-none" style={{ fontSize: size * 0.45 }}>
        {letter}
      </span>
    </div>
  );
}
