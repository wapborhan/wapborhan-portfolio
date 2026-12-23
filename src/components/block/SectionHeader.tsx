"use client";

import { motion } from "framer-motion";

type Props = { title: string };

function SectionHeader({ title }: Props) {
  return (
    <div className="w-full border-y border-border px-4 md:px-0 bg-surface/80">
      <div className="w-full md:max-w-6xl mx-auto border-x border-border flex justify-center items-center py-4 px-14 overflow-hidden">
        <motion.h1
          key={title}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="text-xl font-bold text-primary tracking-tight "
        >
          {title}
        </motion.h1>
      </div>
    </div>
  );
}

export default SectionHeader;
