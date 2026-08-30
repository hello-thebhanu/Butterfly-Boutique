"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Rotate3d,
  Play,
  Pause,
  Maximize2,
  Minimize2,
  Sparkles,
  Info,
  RotateCcw,
  Camera,
} from "lucide-react";
import { Product360Assets } from "@/types";

interface Product360ViewerProps {
  assets: Product360Assets;
  productName: string;
  defaultImage: string;
}

export default function Product360Viewer({
  assets,
  productName,
  defaultImage,
}: Product360ViewerProps) {
  const hasValid360Frames = Boolean(
    assets && assets.enabled && assets.frames && assets.frames.length >= 8
  );

  const frames = hasValid360Frames ? assets.frames! : [defaultImage];
  const totalFrames = frames.length;

  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const autoSpinTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle Drag / Touch Rotation
  const handleStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    if (isAutoSpinning) setIsAutoSpinning(false);
  };

  const handleMove = useCallback(
    (clientX: number) => {
      if (!isDragging || totalFrames <= 1) return;
      const deltaX = clientX - startX;
      const sensitivity = 16; // pixels per frame change

      if (Math.abs(deltaX) > sensitivity) {
        const framesToMove = Math.floor(deltaX / sensitivity);
        setCurrentFrameIndex((prev) => {
          let next = (prev - framesToMove) % totalFrames;
          if (next < 0) next += totalFrames;
          return next;
        });
        setStartX(clientX);
      }
    },
    [isDragging, startX, totalFrames]
  );

  const handleEnd = () => {
    setIsDragging(false);
  };

  // Auto-Spin Effect
  useEffect(() => {
    if (isAutoSpinning && totalFrames > 1) {
      autoSpinTimerRef.current = setInterval(() => {
        setCurrentFrameIndex((prev) => (prev + 1) % totalFrames);
      }, 160);
    } else if (autoSpinTimerRef.current) {
      clearInterval(autoSpinTimerRef.current);
    }
    return () => {
      if (autoSpinTimerRef.current) clearInterval(autoSpinTimerRef.current);
    };
  }, [isAutoSpinning, totalFrames]);

  // If 360 is not supported or fewer than 8 real frames exist: show genuine Coming Soon state without faking rotation
  if (!hasValid360Frames) {
    return (
      <div className="glass-feature rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-subtle">
        <div className="w-14 h-14 rounded-full bg-gold-100/80 border border-gold-300 flex items-center justify-center mx-auto text-gold-800 shadow-xs">
          <Camera className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-50 text-burgundy-900 border border-gold-300 text-xs font-bold shadow-2xs">
            <Rotate3d className="w-3.5 h-3.5 text-gold-700" />
            <span>360° Studio View Coming Soon</span>
          </div>
          <h4 className="font-serif text-base sm:text-lg font-bold text-burgundy-950 pt-1">
            Multi-Angle Interactive Spin in Progress
          </h4>
          <p className="text-xs text-brandText-secondary max-w-sm mx-auto leading-relaxed">
            Our Andhra Pradesh studio is currently photographing the full 8-angle rotational frame sequence for <strong className="text-burgundy-900">{productName}</strong>.
          </p>
        </div>

        <div className="relative aspect-square max-w-xs mx-auto rounded-2xl overflow-hidden bg-canvas border border-brandBorder shadow-xs">
          <Image
            src={defaultImage || "/placeholders/artisan-craft-placeholder.svg"}
            alt={productName}
            fill
            className="object-contain p-3"
          />
        </div>

        <p className="text-[11px] text-brandText-muted italic font-serif">
          * High-resolution standard photographs are available in the gallery tab above.
        </p>
      </div>
    );
  }

  // Compute rotation angle (0° to 315°)
  const angleDegrees = Math.round((currentFrameIndex / totalFrames) * 360);

  const angleLabels = [
    "Front (0°)",
    "Front-Right (45°)",
    "Right Profile (90°)",
    "Back-Right (135°)",
    "Back (180°)",
    "Back-Left (225°)",
    "Left Profile (270°)",
    "Front-Left (315°)",
  ];

  return (
    <div
      className={`relative glass-feature rounded-3xl overflow-hidden select-none transition-all ${
        isFullscreen
          ? "fixed inset-0 z-50 p-6 flex flex-col justify-between glass-focus"
          : "p-4 sm:p-6 shadow-subtle"
      }`}
    >
      {/* Viewer Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brandBorder/80">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gold-100 text-gold-800 shadow-2xs">
            <Rotate3d className="w-4 h-4" />
          </span>
          <div>
            <h4 className="font-serif text-sm font-bold text-burgundy-950">
              Interactive 360° Studio View
            </h4>
            <p className="text-[10px] text-brandText-secondary">
              Drag or swipe horizontally to inspect craft details
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Angle Degree Pill */}
          <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold glass-interactive text-burgundy-900 shadow-2xs">
            {angleLabels[currentFrameIndex] || `${angleDegrees}°`}
          </span>

          {/* Reset View */}
          <button
            onClick={() => setCurrentFrameIndex(0)}
            className="p-2 rounded-xl glass-interactive text-brandText-secondary hover:text-burgundy-900"
            title="Reset to Front View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl glass-interactive text-brandText-secondary hover:text-burgundy-900"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Main Interactive Rotation Stage */}
      <div
        className={`relative w-full ${
          isFullscreen ? "flex-1 max-h-[75vh]" : "aspect-square max-w-lg mx-auto"
        } my-4 rounded-2xl overflow-hidden bg-canvas cursor-grab active:cursor-grabbing border border-brandBorder/80 shadow-inner`}
        onMouseDown={(e) => handleStart(e.clientX)}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={handleEnd}
      >
        <Image
          src={frames[currentFrameIndex] || defaultImage}
          alt={`${productName} angle ${currentFrameIndex + 1}`}
          fill
          priority
          draggable={false}
          className="object-contain p-4 pointer-events-none"
        />

        {/* Drag Hint Overlay */}
        {!isDragging && !isAutoSpinning && currentFrameIndex === 0 && (
          <div className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none">
            <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-burgundy-950/85 text-[#FFFDF9] text-[11px] font-semibold backdrop-blur-xs shadow-md animate-pulse">
              <Rotate3d className="w-3.5 h-3.5 text-gold-400" />
              <span>Drag horizontally to spin 360°</span>
            </span>
          </div>
        )}
      </div>

      {/* Controls Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-brandBorder/80">
        {/* Play/Pause Auto-Spin */}
        <button
          onClick={() => setIsAutoSpinning(!isAutoSpinning)}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold glass-interactive text-burgundy-900"
        >
          {isAutoSpinning ? (
            <>
              <Pause className="w-3.5 h-3.5 text-burgundy-700" />
              <span>Pause Spin</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-gold-700" />
              <span>Auto Spin</span>
            </>
          )}
        </button>

        {/* Angle Indicator Range */}
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] text-brandText-secondary font-mono">
            Angle {currentFrameIndex + 1} / {totalFrames}
          </span>
          <input
            type="range"
            min={0}
            max={totalFrames - 1}
            value={currentFrameIndex}
            onChange={(e) => setCurrentFrameIndex(Number(e.target.value))}
            className="w-24 sm:w-32 accent-burgundy-800 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
