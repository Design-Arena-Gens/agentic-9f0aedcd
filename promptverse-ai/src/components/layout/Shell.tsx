"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export const Shell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />
      <main className="flex-1 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950">
        <div className="relative mx-auto max-w-6xl px-6 py-10 sm:px-10">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
};
