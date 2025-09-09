import { ReactNode } from "react";
import COLORS from "@/constants/COLORS";

export interface TextProps {
  children?: ReactNode;
  variant: TextVariant;
  color?: keyof typeof COLORS;
  className?: string;
}
