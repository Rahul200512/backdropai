import { useState } from "react";
import styles from "./app.module.css";

type Sample = { label: string; emoji: string; url: string };

type Props = {
  onDrop: (e: React.DragEvent) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSampleClick: (url: string) => void;
  samples: Sample[];
};

const UploadSection = ({
  onDrop,
  onFileChange,
  onSampleClick,
  samples,
}: Props) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    setIsDragOver(false);
    onDrop(e);
  };

  return (
    <div className={styles.uploadWrap}>
      <label
        htmlFor="file-input"
        className={`${styles.dropZone} ${
          isDragOver ? styles.dropZoneActive : ""
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className={styles.dropZoneInner}>
          <div className={styles.dropZoneIcon}>📤</div>
          <div className={styles.dropZoneText}>
            <strong>Click to upload</strong> or drag &amp; drop
          </div>
          <div className={styles.dropZoneHint}>
            JPG, PNG, or WebP · up to 10 MB
          </div>
        </div>
        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={onFileChange}
          id="file-input"
          className={styles.fileInput}
        />
      </label>

      <div className={styles.sampleRow}>
        <span className={styles.sampleLabel}>Or try a sample:</span>
        {samples.map((s) => (
          <button
            key={s.label}
            type="button"
            className={styles.sampleBtn}
            onClick={() => onSampleClick(s.url)}
          >
            <span>{s.emoji}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default UploadSection;
