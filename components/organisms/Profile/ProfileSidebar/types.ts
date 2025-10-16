import { IconName } from "@/components/atoms/Icon/types";

export interface SidebarLink {
  href: string;
  title: string;
  icon: IconName;
}

export interface ProfileSidebarProps {
  children: React.ReactNode;
  links?: SidebarLink[];
}
