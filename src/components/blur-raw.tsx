"use client";
import { requireNativeViewManager } from "expo-modules-core";
import React from "react";
import { StyleSheet } from "react-native";

import type { BlurViewProps } from "expo-blur";

const NativeBlurView = requireNativeViewManager("ExpoBlurView");

export function BlurViewRawBackdrop({
  tint = "default",
  intensity = 50,
  blurReductionFactor = 4,
  experimentalBlurMethod = "none",
  style,
  children,
  ...props
}: BlurViewProps) {
  return (
    <NativeBlurView
      tint={tint}
      intensity={intensity}
      blurReductionFactor={blurReductionFactor}
      experimentalBlurMethod={experimentalBlurMethod}
      style={{
        ...StyleSheet.absoluteFill,
        overflow: "hidden",
      }}
      {...props}
    />
  );
}
