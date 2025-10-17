"use client";

import { useRef } from "react";
import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/Icon";
import styles from "./styles.module.css";

interface UploadDraggerProps {
  containerStyle?: string;
  onChange?: (files: { fileList: File[] }) => void;
  multiple?: boolean;
}

export default function UploadDragger({
  containerStyle,
  onChange,
  multiple = false,
  ...restOfProps
}: UploadDraggerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && onChange) {
      onChange({ fileList: Array.from(files) });
    }
  };

  return (
    <div
      className={`${styles.container} ${containerStyle}`}
      onClick={handleClick}
      {...restOfProps}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple={multiple}
        onChange={handleFileChange}
        style={{ display: "none" }}
        accept="image/*,.pdf,.doc,.docx"
      />
      <div className={styles.uploadContent}>
        <Icon name="file" size={32} color="goldRush2" />
      </div>
      <Text variant="roboto16Regular" color="goldRush2">
        Upload File
      </Text>
    </div>
  );
}
