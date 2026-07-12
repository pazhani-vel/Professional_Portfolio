import type { ReactNode } from "react";
import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  hover = true,
  as = "div",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  as?: "div" | "article";
  index?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.4), ease: "easeOut" }}
      whileHover={
        hover
          ? { y: -6, boxShadow: "0 20px 40px -12px rgba(124, 58, 237, 0.25)" }
          : undefined
      }
      className={`glass rounded-2xl p-6 transition-shadow ${className}`}
    >
      {children}
    </Comp>
  );
}
