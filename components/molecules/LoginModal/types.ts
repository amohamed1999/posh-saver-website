export interface LoginModalProps {
  id: string;
  onConfirm?: (() => void) | undefined;
  isVisible: boolean;
  setIsVisible?: (state: boolean) => void;
  onClose?: () => void;
}
