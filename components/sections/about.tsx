
"use client";

import { motion, Variants } from "framer-motion";
import {
  Check,
  Star,
  Wrench,
  Heart,
  Code2,
  Smartphone,
  Database,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const capabilities = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Building responsive interfaces with React, Next.js and TypeScript.",
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Developing APIs, database systems and server-side functionality.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Creating practical and intuitive mobile app experiences.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Turning ideas into clean, functional and maintainable solutions.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b-4 border-black bg-[#F4F4F0] px-5 py-12 font-mono text-black dark:bg-[#121214] dark:text-white sm:px-8 md:py-14"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          transition={{ duration: 0.4 }}
          className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#FF6B6B]">
              // GET TO KNOW ME
            </p>

            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              About <span className="text-[#FF6B6B]">Me.</span>
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-gray-500 dark:text-gray-400 sm:text-right">
            The person behind the code, the ideas and the digital experiences.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.5fr]">
          {/* Profile card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            transition={{ duration: 0.4 }}
            className="relative border-4 border-black bg-[#FF6B6B] p-5 shadow-[6px_6px_0px_#1b0079] dark:border-white"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center border-4 border-black bg-[#FFDE4D] text-4xl">
                👨‍💻
              </div>

              <div>
                <h3 className="text-xl font-black uppercase text-black">
                  DALI.
                </h3>

                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-black">
                  Full-Stack & Mobile Developer
                </p>
              </div>
            </div>

            <div className="my-5 h-1 bg-black/20" />

            <div className="space-y-3 text-xs font-bold text-black">
              <div className="flex justify-between gap-2">
                <span>FOCUS</span>
                <span>WEB & MOBILE</span>
              </div>

              <div className="flex justify-between gap-2">
                <span>APPROACH</span>
                <span>CLEAN & PRACTICAL</span>
              </div>

              <div className="flex justify-between gap-2">
                <span>MINDSET</span>
                <span>ALWAYS LEARNING</span>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 border-2 border-black bg-[#FFDE4D] px-3 py-2 text-[10px] font-black uppercase text-black shadow-[3px_3px_0px_#000]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-600" />
              Available for projects
            </div>
          </motion.div>

          {/* Right content */}
          <div className="flex flex-col gap-4">
            {/* Introduction */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="border-4 border-black bg-[#6C8CFF] p-5 text-black shadow-[5px_5px_0px_#1b0079] dark:border-white"
            >
              <div className="mb-3 flex items-center gap-2">
                <Star size={17} fill="black" />
                <h3 className="text-sm font-black uppercase">
                  My Mission
                </h3>
              </div>

              <p className="text-xs leading-6 sm:text-sm">
                I'm a Full-Stack & Mobile Developer who enjoys building
                digital products from idea to reality. From designing
                interfaces to developing backend systems and mobile
                applications, I focus on creating solutions that are
                functional, intuitive and built to solve real problems.
              </p>
            </motion.div>

            {/* Capabilities */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={cardVariants}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    className="border-2 border-black bg-white p-4 shadow-[4px_4px_0px_#1b0079] transition-transform hover:-translate-y-1 dark:border-white dark:bg-[#202024]"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <Icon size={17} className="text-[#FF6B6B]" />
                      <h4 className="text-xs font-black uppercase text-black dark:text-white">
                        {item.title}
                      </h4>
                    </div>

                    <p className="text-[11px] leading-relaxed text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-black/10 pt-4 dark:border-white/10"
        >
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            <Heart size={13} className="text-[#FF6B6B]" />
            Always learning. Always building.
          </p>

          <a
            href="#projects"
            className="group flex items-center gap-2 text-[10px] font-black uppercase text-[#FF6B6B] transition-colors hover:text-[#E80BFF]"
          >
            Explore my projects
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
