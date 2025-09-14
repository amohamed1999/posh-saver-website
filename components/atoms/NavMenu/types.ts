import iconList from "../Icon/list";
import { MenuProps } from "antd";

export interface NavMenuProps {
  className?: string;
  containerStyle?: string;
  size?: "small" | "large";
  items: MenuProps["items"];
  placeholder?: string;
  label?: string;
  status?: "error" | "";
  isDisabled?: boolean;
  required?: boolean;
  errorMsg?: string;
  prefixIcon?: keyof typeof iconList;
  prefixIconSize?: number;
}
