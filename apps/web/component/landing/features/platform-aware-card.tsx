"use client";

import { motion, type Variants } from "motion/react";
import { SlidersHorizontal } from "lucide-react";
import FeatureCardHeader from "@/component/landing/features/feature-header";
import FeatureLabel from "@/component/landing/features/label";
import FormatGuardrailsVisual from "@/component/landing/features/animations/format-guardrails-visual";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.44, delay: 0, ease: [0.23, 1, 0.32, 1] },
  },
};

export default function PlatformAwareCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeInUp}
      className="feature-card group flex flex-col justify-between overflow-hidden rounded-xl p-5 sm:p-6 md:col-span-3 lg:col-span-5"
    >
      <FeatureCardHeader
        number={6}
        category="FORMATS"
        label={
          <FeatureLabel
            icon={<SlidersHorizontal className="h-3.5 w-3.5 text-rose-400" />}
            text="Format Guardrails"
          />
        }
        title={
          <>
            Platform-aware,{" "}
            <span className="font-serif font-normal italic text-rose-300">
              before you hit send.
            </span>
          </>
        }
        description="Preflight checks enforce character limits, aspect ratios, and container rules."
      />

      <FormatGuardrailsVisual />
    </motion.div>
  );
}
