import { AVATAR_TONES, type Tone } from '@/lib/tones';

type AvatarProps = {
  letter: string;
  tone?: Tone;
};

export function Avatar({ letter, tone = 'emerald' }: AvatarProps) {
  return (
    <div className={AVATAR_TONES[tone]}>
      {letter}
    </div>
  );
}
