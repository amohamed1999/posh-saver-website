import styles from "./styles.module.css";

const VideoMolecule = ({
  videoSource,
  customContainer,
}: {
  videoSource: string;
  customContainer?: string;
}) => {
  return (
    <div className={`${styles.container} ${customContainer}`}>
      <video className={styles.video} autoPlay muted loop playsInline>
        <source src={videoSource} type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoMolecule;
