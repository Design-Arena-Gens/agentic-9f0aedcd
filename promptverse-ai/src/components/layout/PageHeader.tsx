"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export const PageHeader = ({
  title,
  description,
  actions,
}: {
  title: string;
  description: string;
  actions?: ReactNode;
}) => {
  return (
    <div className="flex flex-col gap-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-3"
      >
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm text-white/70 sm:text-base">
          {description}
        </p>
      </motion.div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
};
