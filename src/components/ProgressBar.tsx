"use client";
import { useState, useEffect } from "react";
import styles from "./progressBar.module.css";

const MODEL_LOADING_MESSAGES = [
  "Downloading AI model… 🤖",
  "Caching model for next time… ⚡",
  "Almost ready… ⏳",
];
const PROCESSING_MESSAGES = [
  "Detecting subject edges… 🔍",
  "Removing background… ✂️",
  "Polishing the cutout… ✨",
  "Almost done… 🎉",
];

type Props = {
  stage: "loading-model" | "processing";
};

const ProgressBar = ({ stage }: Props) => {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  // Loading-model takes longer (~30s on first visit), processing is faster (~5-15s)
  const totalDuration = stage === "loading-model" ? 30000 : 12000;
  const messages =
    stage === "loading-model"
      ? MODEL_LOADING_MESSAGES
      : PROCESSING_MESSAGES;

  useEffect(() => {
    setProgress(0);
    setMessageIndex(0);
    // Cap progress at 95% so we don't claim "done" before the AI actually returns
    const tickMs = totalDuration / 95;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 1;
        if (next >= 95) {
          clearInterval(interval);
          return 95;
        }
        return next;
      });
    }, tickMs);
    return () => clearInterval(interval);
  }, [stage, totalDuration]);

  // Cycle messages based on progress
  useEffect(() => {
    const target = Math.floor((progress / 95) * messages.length);
    if (target !== messageIndex && target < messages.length) {
      setMessageIndex(target);
    }
  }, [progress, messageIndex, messages.length]);

  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${progress}%` }}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          role="progressbar"
        />
      </div>
      <div className={styles.row}>
        <span className={styles.message}>{messages[messageIndex]}</span>
        <span className={styles.percent}>{progress}%</span>
      </div>
    </div>
  );
};

export default ProgressBar;
