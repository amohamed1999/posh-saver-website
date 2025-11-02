export interface NavLinkProps {
  label: string;
  href?: string;
  isMenuLabel?: boolean;
  className?: string;
  textClassName?: string;
  popoverTarget?: string;
  popoverTargetAction?: "show" | "hide";
}
