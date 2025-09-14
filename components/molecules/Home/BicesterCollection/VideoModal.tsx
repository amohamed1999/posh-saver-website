"use client";

import { useRef, useEffect } from "react";
import ModalContainer from "@/components/atoms/ModalContainer";
import Image from "next/image";
import bicesterImage from "@/public/assets/images/Bicester_Cover1-163c35.jpg";
import styles from "./styles.module.css";

const VideoModal = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const modal = document.getElementById("bicesterCollection");

    const handleToggle = (event: Event) => {
      const target = event.target as HTMLElement;
      if (target.matches(":popover-open")) {
        // Modal opened, trigger autoplay
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play();
        }
      }
    };

    if (modal) {
      modal.addEventListener("toggle", handleToggle);
    }

    return () => {
      if (modal) {
        modal.removeEventListener("toggle", handleToggle);
      }
    };
  }, []);

  return (
    <>
      <button
        popoverTarget="bicesterCollection"
        popoverTargetAction="show"
        className={styles.imageContainer}
      >
        <div className={styles.imageBorder}>
          <Image
            src={bicesterImage}
            alt="Bicester Village Collection"
            width={566}
            height={318}
            className={styles.bicesterImage}
            objectFit="cover"
          />
        </div>
      </button>

      <ModalContainer
        id="bicesterCollection"
        closeButtonIconSize={14}
        onClose={() => {
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
        }}
      >
        <div className={styles.modalContent}>
          <div className={styles.videoContainer}>
            <video
              ref={videoRef}
              src="/assets/videos/bicester.mp4"
              autoPlay
              controls
              preload="metadata"
              controlsList="nodownload"
              className={styles.video}
            />
          </div>
        </div>
      </ModalContainer>
    </>
  );
};

export default VideoModal;
