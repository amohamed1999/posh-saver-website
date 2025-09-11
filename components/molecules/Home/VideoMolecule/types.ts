import { optionType } from "@/components/atoms/DropdownInput/types";

export interface NavigationItem {
  id: string;
  label: string;
  options?: optionType[];
  href?: string;
  onClick?: () => void;
}

export interface HeaderProps {
  navigationItems?: NavigationItem[];
  logoAlt?: string;
  className?: string;
}
