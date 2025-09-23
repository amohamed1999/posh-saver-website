import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";

function Video() {
  return (
    <div className={styles.videoContainer}>
      <iframe
        width="100%"
        height={450}
        src="https://www.youtube.com/embed/SFcOL6AT-Hs?si=NmKvtMnytqlCD22I"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
      <div className={styles.textContainer}>
        <Text
          variant="roboto14Semibold"
          color="gray"
          className={styles.textPargraph}
        >
          “All video content is embedded from YouTube and remains the
          Textroperty of its respective creators. Posh Saver is not affiliated
          with or endorsed by any of the brands featured.”
        </Text>
        <Text
          variant="roboto14Semibold"
          color="gray"
          className={styles.textPargraph}
        >
          Luxury advertising is an art form — we’re showcasing this stunning
          Louis Vuitton ad as a tribute to creative excellence.
        </Text>
      </div>
    </div>
  );
}

export default Video;
