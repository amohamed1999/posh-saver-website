import { MenuProps } from "antd";

export interface NavigationItem {
  id: string;
  label: string;
  items?: MenuProps["items"];
  href?: string;
}

export interface headofHeader {
  id: string;
  label: string;
  href?: string;
  icon: string;
  show?: boolean;
  myComponent: any;
}
