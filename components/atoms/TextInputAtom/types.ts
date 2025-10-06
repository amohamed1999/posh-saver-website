import { UseFormRegisterReturn } from "react-hook-form";

import { ChangeEventHandler } from "react";
import iconList from "../Icon/list";

export interface TextInputAtomProps {
  name?: string;
  containerStyle?: string;
  inputStyle?: string;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  value?: string;
  placeholder?: string;
  label?: string;
  isPasswordInput?: boolean;
  type?: "password" | "textarea" | "text" | "number";
  status?: "default" | "error" | "disabled";
  errorMsg?: string;
  reactHookFormProps?: UseFormRegisterReturn;
  required?: boolean;
  prefixIcon?: keyof typeof iconList;

  className?: string;
  size?: "small" | "large";
  register?: UseFormRegisterReturn;
  mode?: "" | "tags";
  isDisabled?: boolean;
  defaultValue?: string | null;
  isLoading?: boolean;
  showSearch?: boolean;
  prefixIconSize?: number;
}
