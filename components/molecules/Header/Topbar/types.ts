export type TopbarLinks = Array<{
  title: string;
  iconName: keyof typeof import("../../../atoms/Icon/list").default;
  alt: string;
  width: number;
  height: number;
  href?: string;
  className?: string;
  popoverTarget?: string;
  onclick?: () => Promise<void>;
}>;
