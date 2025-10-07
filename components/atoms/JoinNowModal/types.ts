export interface JoinNowModalProps {
  onConfirm?: (() => void) | undefined;
  isVisible: boolean;
  setIsVisible?: (state: boolean) => void;
  onClose?: () => void;
}
