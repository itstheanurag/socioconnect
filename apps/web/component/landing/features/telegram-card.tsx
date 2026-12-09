"use client";

import { motion, type Variants } from "motion/react";
import { TelegramIcon } from "@/component/icons/social-icons";
import FeatureCardHeader from "@/component/landing/features/feature-header";
import FeatureLabel from "@/component/landing/features/label";
import TelegramPublishFlow from "@/component/landing/features/animations/telegram-publish-flow";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.44, delay: 0.085, ease: [0.23, 1, 0.32, 1] },
  },
};

export default function TelegramCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeInUp}
      className="feature-card group flex flex-col justify-between overflow-hidden rounded-xl p-5 sm:p-6 md:col-span-3 lg:col-span-4"
    >
      <FeatureCardHeader
        number={5}
        category="TELEGRAM"
        label={
          <FeatureLabel
            icon={<TelegramIcon className="h-3.5 w-3.5 text-[#24A1DE]" />}
            text="Bot Command"
          />
        }
        title={
          <>
            Publish from{" "}
            <span className="font-serif font-normal italic text-rose-300">Telegram.</span>
          </>
        }
        description="Send a draft in chat and confirm your scheduled queue with one tap."
      />

      <TelegramPublishFlow />
    </motion.div>
  );
}
