export interface MsgImageProps {
  isDark?: boolean;
  messageImage: string;
  msgImageModal: (img: string) => void;
  handleSaveFile: (fileTarget: string) => void;
  popoverId: string;
}
