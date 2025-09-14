import { MenuProps } from "antd";

export interface NavigationItem {
  id: string;
  label: string;
  items?: MenuProps["items"];
  href?: string;
}
