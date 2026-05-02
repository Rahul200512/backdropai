"use client";
import { useEffect, useState, useCallback } from "react";
import { removeBackground, preload, Config } from "@imgly/background-removal";
import UploadSection from "./UploadSection";
import ImageProcessing from "./ImageProcessing";
import ProcessedImage from "./ProcessedImage";
import Toast from "./Toast";
import styles from "./app.module.css";

type Stage = "idle" | "loading-model" | "processing" | "done";

const MAX_SIZE_MB = 10;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

// Public-domain sample images (Unsplash, free to use)
export const SAMPLES = [
  {
    label: "Person",
    emoji: "🧑",
    url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Product",
    emoji: "👟",
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    label: "Pet",
    emoji: "🐶",
    url: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=800&q=80",
  },
];

type ToastState =
  | { kind: "error" | "warning" | "success"; message: string }
  | null;

export default function App() {
  const [stage, setStage] = useState<Stage>("idle");
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [imageDimensions, setImageDimensions] = useState<{
    width: string;
    height: string;
  }>({ width: "100%", height: "100%" });
  const [toast, setToast] = useState<ToastState>(null);
  const [modelReady, setModelReady] = useState(false);

  // Auto-dismiss toast after 5s
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  // Preload the AI model in the background as soon as the page mounts
  useEffect(() => {
    let cancelled = false;
    preload()
      .then(() => {
        if (!cancelled) setModelReady(true);
      })
      .catch((err) => {
        console.error("Model preload failed:", err);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const validateFile = useCallback((file: File): string | null => {
    if (!file) return "No file received.";

    const name = file.name.toLowerCase();
    if (name.endsWith(".heic") || name.endsWith(".heif")) {
      return "HEIC/HEIF photos aren't supported in browsers. Open it in Photos and export as JPG, then try again.";
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return "Unsupported format. Please use a JPG, PNG, or WebP image.";
    }

    if (file.size > MAX_SIZE_BYTES) {
      const mb = (file.size / 1024 / 1024).toFixed(1);
      return `That image is ${mb} MB — please use one under ${MAX_SIZE_MB} MB.`;
    }

    return null;
  }, []);

  const computeDimensions = useCallback((src: string) => {
    const img = new window.Image();
    img.src = src;
    img.onload = () => {
      const viewportWidth =
        typeof window === "object" ? window.innerWidth : 1000;
      const viewportHeight =
        typeof window === "object" ? window.innerHeight : 1000;
      const maxWidth = viewportWidth > 768 ? 540 : viewportWidth - 64;
      const maxHeight = viewportHeight > 768 ? 540 : viewportHeight - 200;

      let w = img.naturalWidth;
      let h = img.naturalHeight;
      if (w > maxWidth || h > maxHeight) {
        const ratio = Math.min(maxWidth / w, maxHeight / h);
        w = w * ratio;
        h = h * ratio;
      }
      setImageDimensions({ width: `${w}px`, height: `${h}px` });
    };
  }, []);

  const processInput = useCallback(
    async (input: File | string, previewSrc: string) => {
      setProcessedImage(null);
      setImageSrc(previewSrc);
      computeDimensions(previewSrc);
      setStage(modelReady ? "processing" : "loading-model");

      const tryRemove = async (device: "gpu" | "cpu") => {
        const config: Config = {
          device,
          output: { quality: 1, format: "image/png" },
        };
        return removeBackground(input, config);
      };

      try {
        let result: Blob;
        try {
          result = await tryRemove("gpu");
        } catch (gpuErr) {
          console.warn("GPU mode failed, falling back to CPU:", gpuErr);
          result = await tryRemove("cpu");
        }

        const url = URL.createObjectURL(result);
        setProcessedImage(url);
        setStage("done");
        setModelReady(true);
      } catch (err) {
        console.error("Background removal failed:", err);
        setStage("idle");
        setImageSrc(null);
        setToast({
          kind: "error",
          message:
            "Something went wrong while removing the background. Please try a different image or refresh the page.",
        });
      }
    },
    [computeDimensions, modelReady]
  );

  const handleFile = useCallback(
    (file: File) => {
      const err = validateFile(file);
      if (err) {
        setToast({ kind: "warning", message: err });
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const src = e.target?.result;
        if (typeof src === "string") {
          processInput(file, src);
        }
      };
      reader.readAsDataURL(file);
    },
    [validateFile, processInput]
  );

  const handleSample = useCallback(
    async (url: string) => {
      try {
        setStage(modelReady ? "processing" : "loading-model");
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to load sample (${res.status})`);
        const blob = await res.blob();
        const previewSrc = URL.createObjectURL(blob);
        const file = new File([blob], "sample.jpg", { type: blob.type });
        processInput(file, previewSrc);
      } catch (err) {
        console.error("Sample load failed:", err);
        setStage("idle");
        setToast({
          kind: "error",
          message:
            "Couldn't load the sample image. Check your network connection or try uploading your own.",
        });
      }
    },
    [processInput, modelReady]
  );

  const handleReset = useCallback(() => {
    setStage("idle");
    setImageSrc(null);
    setProcessedImage(null);
  }, []);

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) handleFile(file);
      event.target.value = "";
    },
    [handleFile]
  );

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const file = event.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <span className={styles.heroBadgeDot} />
          {modelReady ? "AI model ready" : "Loading AI model in background…"}
        </div>
        <h1 className={styles.title}>Remove image backgrounds</h1>
        <p className={styles.subtitle}>
          Drop any photo, get a transparent PNG in seconds.{" "}
          <span className={styles.highlight}>
            100% in your browser — your photos never leave your device.
          </span>
        </p>

        {stage === "idle" && (
          <UploadSection
            onDrop={handleDrop}
            onFileChange={handleFileChange}
            onSampleClick={handleSample}
            samples={SAMPLES}
          />
        )}
        {(stage === "loading-model" || stage === "processing") && imageSrc && (
          <ImageProcessing
            imageSrc={imageSrc}
            dimensions={imageDimensions}
            stage={stage}
          />
        )}
        {stage === "done" && processedImage && (
          <ProcessedImage
            processedSrc={processedImage}
            dimensions={imageDimensions}
            onReset={handleReset}
            onFileChange={handleFileChange}
          />
        )}
      </section>

      {toast && <Toast kind={toast.kind} message={toast.message} />}
    </div>
  );
}
