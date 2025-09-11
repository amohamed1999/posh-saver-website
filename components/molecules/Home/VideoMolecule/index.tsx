import styles from "./styles.module.css";

const VideoMolecule = ({ videoSource }: { videoSource: string }) => {
  return (
    <div className={styles.container}>
      <video className={styles.video} autoPlay muted loop playsInline>
        <source src={videoSource} type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoMolecule;
