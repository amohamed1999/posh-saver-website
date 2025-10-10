"use client";
import ModalContainer from "@/components/atoms/ModalContainer";
import MsgImage from "../../MsgImage";
import { saveAs } from "file-saver";
import styles from "./styles.module.css";

export default function RefundProofForClient({ proof }: { proof: string }) {
  const handleSaveFile = (fileTarget: string) => {
    if (fileTarget)
      saveAs(fileTarget, fileTarget?.split("/")?.at(-1)?.split(".")?.[0]);
  };
  return (
    <>
      <MsgImage
        msgImageModal={() => {}}
        popoverId="refundProof"
        messageImage={proof}
        handleSaveFile={handleSaveFile}
      />

      <ModalContainer id="refundProof">
        <img src={proof} alt="image" className={styles.modalImg} />
      </ModalContainer>
    </>
  );
}
