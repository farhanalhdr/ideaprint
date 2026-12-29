import type { StaticImageData } from "next/image";
import arrowDown from "@/assets/icon/arrow-down.svg";
import arrowRight from "@/assets/icon/arrow-right.svg";
import check from "@/assets/icon/check.svg";
import chevron from "@/assets/icon/chevron.svg";

type IconName = "arrow-down" | "arrow-right" | "check" | "chevron";

const icons: Record<IconName, StaticImageData> = {
  "arrow-down": arrowDown,
  "arrow-right": arrowRight,
  check,
  chevron,
};

type IconProps = { name: IconName; className?: string };

export function Icon({ name, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <use href={`${icons[name].src}#icon`} />
    </svg>
  );
}
