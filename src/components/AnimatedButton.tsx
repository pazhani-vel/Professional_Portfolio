import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Props = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  target?: string;
};

export default function AnimatedButton({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  type = "button",
  target,
}: Props) {
  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold text-sm overflow-hidden transition-colors focus-visible:outline-2 focus-visible:outline-secondary";

  const styles = {
    primary: "bg-primary text-white hover:bg-primary/90",
    secondary:
      "border border-secondary/40 text-secondary hover:bg-secondary/10",
    ghost: "text-text hover:text-secondary",
  };

  const content = (
    <motion.span
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={target ? "noopener noreferrer" : undefined}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}
