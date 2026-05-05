"use client";
import { useState } from "react";
import styles from "./app.module.css";

type BgKey = "transparent" | "white" | "black" | "gradient";
const BG_OPTIONS: { key: BgKey; label: string; className: string }[] = [
  { key: "transparent", label: "Transparent", className: "bgTransparent" },
  { key: "white", label: "White", className: "bgWhite" },
  { key: "black", label: "Black", className: "bgBlack" },
  { key: "gradient", label: "Gradient", className: "bgGradient" },
];

type Props = {
  processedSrc: string;
  dimensions: { width: string; height: string };
  onReset: () => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const ProcessedImage = ({
  processedSrc,
  dimensions,
  onReset,
  onFileChange,
}: Props) => {
  const [bg, setBg] = useState<BgKey>("transparent");
  const activeBgClass = BG_OPTIONS.find((b) => b.key === bg)?.className ?? "";

  return (
    <div className={styles.resultWrap}>
      <div
        className={`${styles.resultPreview} ${styles[activeBgClass]}`}
        style={{ width: dimensions.width, height: dimensions.height }}
      >
        <img
          src={processedSrc}
          alt="Background removed"
          className={styles.resultImage}
        />
      </div>

      <div className={styles.bgPicker} role="tablist" aria-label="Background preview">
        {BG_OPTIONS.map((b) => (
          <button
            key={b.key}
            role="tab"
            aria-selected={bg === b.key}
            onClick={() => setBg(b.key)}
            className={`${styles.bgOption} ${
              bg === b.key ? styles.bgOptionActive : ""
            }`}
          >
            <span
              className={`${styles.bgSwatch} ${styles[b.className]}`}
              aria-hidden
            />
            {b.label}
          </button>
        ))}
      </div>

      <div className={styles.actions}>
        <a
          href={processedSrc}
          download="backdropai-cutout.png"
          className={styles.btnPrimary}
        >
          ⬇ Download PNG
        </a>
        <label htmlFor="file-input-again" className={styles.btnSecondary}>
          Process another image
          <input
            id="file-input-again"
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={onFileChange}
            className={styles.fileInput}
          />
        </label>
        <button
          type="button"
          onClick={onReset}
          className={styles.btnGhost}
        >
          ← Back
        </button>
      </div>
    </div>
  );
};

export default ProcessedImage;
