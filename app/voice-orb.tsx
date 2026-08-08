"use client";

import { useEffect, useRef } from "react";

type VoiceOrbProps = Readonly<{ level: number }>;

/** Draws Ellie's live microphone level. */
export function VoiceOrb({ level }: VoiceOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const safeLevel = Math.max(0.08, Math.min(level, 1));
    const radius = (Math.min(centerX, centerY) - 10) * safeLevel;
    const offset = (50 * safeLevel) % 100;
    const gradient = context.createLinearGradient(
      centerX - radius + offset,
      centerY - radius + offset,
      centerX + radius - offset,
      centerY + radius - offset,
    );

    gradient.addColorStop(0, "rgba(255, 165, 0, 0.85)");
    gradient.addColorStop(1, "rgba(50, 205, 50, 0.85)");
    context.beginPath();
    context.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    context.fillStyle = gradient;
    context.fill();
  }, [level]);

  return <canvas ref={canvasRef} width={200} height={200} aria-label="Voice activity" />;
}

