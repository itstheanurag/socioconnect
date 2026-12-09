"use client";

import { motion, type Variants } from "motion/react";
import { RedditIcon } from "@/component/icons/social-icons";
import RedditCommunityFlow from "@/component/landing/features/animations/reddit-community-flow";
import FeatureCardHeader from "@/component/landing/features/feature-header";
import FeatureLabel from "@/component/landing/features/label";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.44, delay: 0.045, ease: [0.23, 1, 0.32, 1] },
  },
};

export default function RedditCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeInUp}
      className="feature-card group flex flex-col justify-between overflow-hidden rounded-xl p-5 sm:p-6 md:col-span-3 lg:col-span-4"
    >
      <FeatureCardHeader
        number={4}
        category="REDDIT"
        label={
          <FeatureLabel
            icon={<RedditIcon className="h-3.5 w-3.5 text-[#FF4500]" />}
            text="Community Precision"
          />
        }
        title={
          <>
            Right subreddit,{" "}
            <span className="font-serif font-normal italic text-rose-300">not just a feed.</span>
          </>
        }
        description="Score community fit and rules before posting where the conversation belongs."
      />

      <RedditCommunityFlow />
    </motion.div>
  );
}
