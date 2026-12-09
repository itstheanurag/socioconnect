"use client";

import { motion, type Variants } from "motion/react";
import { GitFork } from "lucide-react";
import FeatureLabel from "@/component/landing/features/label";
import DistributionFlow from "@/component/landing/features/animations/distribution-flow";
import FeatureCardHeader from "@/component/landing/features/feature-header";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.44, delay: 0.05, ease: [0.23, 1, 0.32, 1] },
  },
};

export default function DistributionCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeInUp}
      className="feature-card group flex flex-col justify-between overflow-hidden rounded-xl p-5 sm:p-6 md:col-span-6 lg:col-span-7"
    >
      <FeatureCardHeader
        number={7}
        category="FAN-OUT"
        label={
          <FeatureLabel
            icon={<GitFork className="h-3.5 w-3.5 text-rose-400" />}
            text="Distribution"
          />
        }
        title={
          <>
            One idea.{" "}
            <span className="font-serif font-normal italic text-rose-300">Every channel.</span>
          </>
        }
        description="Transform a single master draft into each platform's native dialect simultaneously."
      />

      <DistributionFlow />
    </motion.div>
  );
}
