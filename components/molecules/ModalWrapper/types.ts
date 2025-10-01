export interface ModalWrapperProps {
  children?: React.ReactNode;
  onConfirm?: (() => void) | undefined;
  id: string;
  onClose?: () => void;
  size?: "small" | "large" | "xLarge";
  hideCloseBtn?: boolean;
  isEtisaltPin?: boolean;
}
