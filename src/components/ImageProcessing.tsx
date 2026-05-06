import ProgressBar from "./ProgressBar";
import styles from "./app.module.css";

type Props = {
  imageSrc: string;
  dimensions: { width: string; height: string };
  stage: "loading-model" | "processing";
};

const ImageProcessing = ({ imageSrc, dimensions, stage }: Props) => {
  return (
    <div className={styles.processingWrap}>
      <div
        className={styles.imagePreview}
        style={{
          backgroundImage: `url('${imageSrc}')`,
          width: dimensions.width,
          height: dimensions.height,
        }}
      >
        <div className={styles.shimmer} />
      </div>
      <ProgressBar stage={stage} />
      <p className={styles.processingHint}>
        {stage === "loading-model"
          ? "First-time setup downloads the AI model (~40 MB). This is cached, so future uses are instant."
          : "Working on your image — usually takes a few seconds on desktop, longer on mobile."}
      </p>
    </div>
  );
};

export default ImageProcessing;
