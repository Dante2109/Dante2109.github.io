"use client";

import React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ResumeLink from "./ResumeLink";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section id="home" className="relative min-h-screen md:min-h-[90vh] flex flex-col justify-center overflow-x-hidden">
      <div className="container-grid flex flex-col justify-center flex-1 py-20 px-6 md:section-padding border-b border-brand-line">
        <div className="relative z-10">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8"
          >
            <span className="text-[14px] font-medium tracking-[0.5em] opacity-50 uppercase block">
              Akshay Verma
            </span>
          </motion.div>

          <div className="relative">
            <motion.h1
              style={{ y: y1 }}
              className="text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[7.5rem] font-black leading-[0.85] md:leading-[0.8] tracking-[-0.07em] -ml-[0.03em] md:-ml-[0.05em]"
            >
              FULL STACK<br />
              SOFTWARE<br />
              ENGINEER
            </motion.h1>
          </div>

          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 text-xl md:text-2xl text-brand-muted font-light max-w-xl"
          >
            Hey, I&apos;m a full stack software engineer.
          </motion.p>

          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <ResumeLink className="inline-flex items-center gap-3 text-sm md:text-base font-black tracking-[0.2em] uppercase border border-brand-line px-6 py-4 hover:bg-brand-accent hover:text-brand-bg transition-colors">
              Resume
              <ArrowUpRight size={18} />
            </ResumeLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
