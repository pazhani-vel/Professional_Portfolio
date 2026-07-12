import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, FolderGit2 } from "lucide-react";
import { personal } from "../data/resume";
import AnimatedButton from "./AnimatedButton";
import SocialLinks from "./SocialLinks";
import Container from "./Container";
import profileImage from "../assets/profileimage.jpeg";

function useTypingEffect(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), speed / 2);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

interface ArrowProps {
  delay: number;
  color: string;
}

const Arrow = ({delay,color}: ArrowProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{
      opacity: [0, 1, 0],
      x: [0, 15, 30],
    }}
    transition={{
      duration: 1.5,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  >
    <svg
      width="30"
      height="60"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="8 4 16 12 8 20" />
    </svg>
  </motion.div>
);


export default function Hero() {
  const typed = useTypingEffect(personal.roles);

  return (
    <section className="relative flex min-h-screen items-center pt-28 pb-16">
      {/* Ambient glow background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-primary/20 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, -40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-secondary/20 blur-[100px]"
        />
      </div>

      <Container className="relative grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="mb-3 text-secondary font-medium">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-text">
            {personal.name}
          </h1>
          <div className="mt-3 h-10 text-xl md:text-2xl font-semibold text-gradient">
            {typed}
            <span className="animate-pulse">|</span>
          </div>

          
          <div className="mt-4 flex items-center gap-4 flex-wrap">
  <p className="text-xl md:text-2xl font-bold text-white">
    {personal.header1}
  </p>

  <div className="flex items-center gap-2">
    <Arrow delay={0} color="#4B5563" />
    <Arrow delay={0.3} color="#06B6D4" />
    <Arrow delay={0.6} color="#06B6D4" />
  </div>

  <p className="text-xl md:text-2xl font-bold text-white">
    {personal.header2}
  </p>
  <div className="flex items-center gap-2">
    <Arrow delay={0} color="#4B5563" />
    <Arrow delay={0.3} color="#4B5563" />
    <Arrow delay={0.6} color="#06B6D4" />
  </div>

  <p className="text-xl md:text-2xl font-bold text-white">
    {personal.header3}
  </p>
</div>


          <div className="mt-8 flex flex-wrap gap-4">
            <AnimatedButton href="/projects" variant="primary">
              <FolderGit2 size={18} /> View Projects
            </AnimatedButton>
            <AnimatedButton href="/resume" variant="secondary">
              <Download size={18} /> Download Resume
            </AnimatedButton>
          </div>

          <SocialLinks className="mt-8" />
        </motion.div>

        <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
  className="relative hidden md:flex items-center justify-center"
>
  {/* Cyan Glow */}
  <div className="absolute w-[420px] h-[420px] rounded-full bg-cyan-400/35 blur-[120px] animate-pulse"></div>

  {/* Purple Glow */}
  <div className="absolute w-[340px] h-[340px] rounded-full bg-violet-500/35 blur-[100px]"></div>

  {/* Outer Neon Ring */}
  <div className="absolute w-[340px] h-[340px] rounded-full border-4 border-cyan-300/70 shadow-[0_0_40px_#06B6D4,0_0_90px_#06B6D4]"></div>

  {/* Second Ring */}
  <div className="absolute w-[325px] h-[325px] rounded-full border-[3px] border-violet-400/70 shadow-[0_0_30px_#A855F7]"></div>

  {/* Image */}
  <div className="relative h-80 w-80 rounded-full overflow-hidden border-[6px] border-white shadow-[0_0_40px_rgba(255,255,255,0.4)]">
    <img
      src={profileImage}
      alt="Pazhani Vel"
      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
    />
  </div>
</motion.div>

      </Container>
    </section>
  );
}
