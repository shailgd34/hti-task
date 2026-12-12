"use client";

import React from "react";
import { LottieSvg } from "lottie-react";
import { useReducedMotion } from "framer-motion";
import voiceWaveformData from "../../../public/assets/animations/voice-waveform.json";

export interface VoiceWaveformLottieProps {
  className?: string;
}

/**
 * Renders the local Lottie voice waveform when motion is allowed,
 * and falls back to an accessible static SVG keyframe for reduced motion or Figma capture.
 */
export function VoiceWaveformLottie({
  className = "h-9 w-[120px]",
}: VoiceWaveformLottieProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <svg
        viewBox="0 0 120 36"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        {[12, 22, 16, 26, 18, 24, 14].map((h, i) => (
          <rect
            key={i}
            x={11 + i * 14}
            y={(36 - h) / 2}
            width="5"
            height={h}
            rx="2"
            fill="#D4F478"
          />
        ))}
      </svg>
    );
  }

  return (
    <LottieSvg
      src={voiceWaveformData}
      loop
      autoplay
      className={className}
      aria-hidden="true"
    />
  );
}
