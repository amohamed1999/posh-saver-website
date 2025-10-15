import { IconName } from "@/components/atoms/Icon/types";

export type TopbarLinks = Array<{
  title: string;
  iconName: IconName;
  alt: string;
  width: number;
  height: number;
  href?: string;
  className?: string;
  popoverTarget?: string;
  onclick?: () => Promise<void>;
}>;
