import { Tag } from './Tag';

type StatusBadgeProps = {
  status: 'চালু' | 'আংশিক' | 'পরিশোধিত';
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const tone = status === 'চালু' ? 'active' : status === 'আংশিক' ? 'partial' : 'paid';
  return (
    <Tag tone={tone}>
      {status}
    </Tag>
  );
}
