import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { SiLeetcode } from "react-icons/si";
import { personal } from "../data/resume";

export default function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { icon: FaGithub, url: personal.github, label: "GitHub" },
    { icon: FaLinkedin, url: personal.linkedin, label: "LinkedIn" },
    { icon: SiLeetcode, url: personal.leetcode, label: "LeetCode" },
    { icon: HiOutlineMail, url: `mailto:${personal.email}`, label: "Email" },
  ];

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {links.map(({ icon: Icon, url, label }) => (
        <a
          key={label}
          href={url}
          target={url.startsWith("mailto") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center rounded-full glass text-muted transition-all hover:text-secondary hover:-translate-y-1"
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
