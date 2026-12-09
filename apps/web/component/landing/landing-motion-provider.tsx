"use client";

import React from "react";
import { MotionConfig } from "motion/react";

/**
 * Respects system reduced-motion settings across all landing page Motion components.
 */
export function LandingMotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
