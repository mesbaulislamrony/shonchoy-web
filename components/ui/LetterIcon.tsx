import { LETTER_ICON_TONES, type Tone } from '@/lib/tones';

type LetterIconProps = {
  letter: string;
  tone?: Tone;
};

export function LetterIcon({ letter, tone = 'emerald' }: LetterIconProps) {
  return (
    <div className={LETTER_ICON_TONES[tone]}>
      {letter}
    </div>
  );
}
