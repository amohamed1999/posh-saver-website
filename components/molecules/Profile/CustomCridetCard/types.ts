import { Membership } from "@/actions/Memberships/memberships";

export interface CustomCridetCardProps {
  containerStyle?: string;
  isZoom?: boolean;
  bgImage?: any;
  isExternalImg?: boolean;
  bgColor?: string;
  textColor1?: string;
  textColor2?: string;
  shadowColor?: string;
  shadowWidth?: number;
  firstFourNums?: string;
  secondFourNums?: string;
  thirdFourNums?: string;
  fourthFourNums?: string;
  cardHolder?: string;
  expiaryDate?: string;
  letterType?: Membership["letters_type"];
}
