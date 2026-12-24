import { motion } from "framer-motion";
import HeroPortrait from "./HeroPortrait";
import {
  ArrowRightIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SendIcon,
} from "./Icons";
import { profile } from "../data/content";

const socialBtn =
  "grid h-10 w-10 place-items-center rounded-xl border border-line bg-surface text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-glow/60 hover:bg-surface-hover hover:text-ink hover:shadow-glow-cyan";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-1rem)] items-center px-6 pb-20 pt-28 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* Left Column — Balanced editorial typography & clean CTAs */}
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow shadow-[0_0_8px_#60a5fa]" />
            {profile.eyebrow}
          </motion.div>

          {/* Balanced, Responsive Headline — no awkward line breaks */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-hero text-[clamp(2.25rem,4.5vw,3.95rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink"
          >
            <span className="block sm:whitespace-nowrap">
              Building Ideas Into
            </span>
            <span className="text-gradient-hero block pb-1 sm:whitespace-nowrap">
              Reliable Software.
            </span>
          </motion.h1>

          {/* Concise Recruiter-Friendly Summary */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-[46ch] text-[15.5px] leading-relaxed text-muted sm:text-base lg:mx-0 lg:text-[17px]"
          >
            {profile.intro}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <a
              href="#projects"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
            >
              Explore My Work
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="btn-outline-cyan inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink"
            >
              <SendIcon className="h-4 w-4 text-cyan-glow" />
              Let&apos;s Connect
            </a>
          </motion.div>

          {/* Refined Social Icons + Clear Download Resume Action */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className={socialBtn}
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className={socialBtn}
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              title={profile.email}
              className={socialBtn}
            >
              <MailIcon className="h-4 w-4" />
            </a>

            <span aria-hidden="true" className="mx-1 hidden h-5 w-px bg-line sm:inline-block" />

            <a
              href={profile.resume}
              download="Vedika_Mohite_Resume.pdf"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3.5 text-xs font-semibold text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-glow/60 hover:bg-surface-hover hover:text-ink hover:shadow-glow-violet"
            >
              <FileTextIcon className="h-3.5 w-3.5 text-violet-bright" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Column — Sculptural Engineering Visual + Portrait */}
        <HeroPortrait />
      </div>
    </section>
  );
}
