import { KeyboardEventHandler, UIEvent } from "react";
import iconList from "../Icon/list";
import { UseFormRegisterReturn } from "react-hook-form";

export type optionType = {
  value: number | string;
  label?: string;
  disabled?: boolean;
};
type FilterFunc<OptionType> = (
  inputValue: string,
  option?: OptionType
) => boolean;
export interface DropdownInputAtomProps {
  className?: string;
  containerStyle?: string;
  size?: "small" | "large";
  onChange?: (value: string, option?: optionType | optionType[]) => void;
  value?: string | null;
  options: optionType[];
  placeholder?: string;
  label?: string;
  status?: "error" | "";
  mode?: "" | "tags";
  isDisabled?: boolean;
  defaultValue?: string | null;
  isLoading?: boolean;
  onScroll?: (e: UIEvent | undefined) => void;
  showSearch?: boolean;
  onSearch?: (e: string | number) => void;
  onFilter?: boolean | FilterFunc<optionType> | undefined;
  onInputKeyDown?: KeyboardEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  required?: boolean;
  errorMsg?: string;
  prefixIcon?: keyof typeof iconList;
  prefixIconSize?: number;
}
export interface InputAtomProps {
  className?: string;
  containerStyle?: string;
  size?: "small" | "large";
  onChange?: (value: string, option?: optionType | optionType[]) => void;
  value?: string | null;
  placeholder?: string;
  label?: string;
  register?: UseFormRegisterReturn;
  status?: "error" | "";
  mode?: "" | "tags";
  isDisabled?: boolean;
  defaultValue?: string | null;
  isLoading?: boolean;
  showSearch?: boolean;
  type: string;
  required?: boolean;
  errorMsg?: string;
  prefixIcon?: keyof typeof iconList;
  prefixIconSize?: number;
}
