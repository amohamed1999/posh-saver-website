import { ReactNode } from "react";

export interface ModalContainerProps {
  id: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  showCloseButton?: boolean;
  closeButtonClassName?: string;
  closeButtonIconSize?: number;
  onClose?: () => void;
}
