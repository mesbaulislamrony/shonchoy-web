import { Tag } from "./Tag";

type StatusBadgeProps = {
  status: "চালু" | "আংশিক" | "পরিশোধিত";
};

/** Status badge using Tag with the colors from design-tokens. */
export function StatusBadge({ status }: StatusBadgeProps) {
  let bg: string;
  let color: string;

  if (status === "চালু") {
    bg = "#e2effa";
    color = "#1a6fb5";
  } else if (status === "আংশিক") {
    bg = "#fdeedd";
    color = "#a85200";
  } else {
    bg = "#e3f4e9";
    color = "#0a6e38";
  }

  return <Tag bg={bg} color={color}>{status}</Tag>;
}