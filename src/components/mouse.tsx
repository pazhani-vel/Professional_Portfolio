import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function MouseGlow() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 180,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 180,
    damping: 20,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX - 15);
      mouseY.set(e.clientY - 15);
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <motion.div
      style={{
        x,
        y,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[9999]"
    >
      <div className="relative">
        {/* Glow */}
        <div className="absolute w-20 h-20 rounded-full bg-cyan-400/30 blur-3xl"></div>

        {/* Core */}
        <div className="w-6 h-6 rounded-full bg-cyan-300 shadow-[0_0_40px_#22d3ee]"></div>
      </div>
    </motion.div>
  );
}