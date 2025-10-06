import iconList from "@/components/atoms/Icon/list";

export interface SidebarLink {
  href: string;
  title: string;
  icon: keyof typeof iconList;
}

export interface ProfileSidebarProps {
  children: React.ReactNode;
  links?: SidebarLink[];
}
