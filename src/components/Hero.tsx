import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import HeroPortrait from "./HeroPortrait";
import { credibilityHighlights, profile } from "../data/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative px-6 pb-16 pt-24 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Main Split Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-16">
          {/* Left Side — Personal Brand & Intro */}
          <div className="text-left">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-[13px]"
            >
              {profile.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="type-hero-name mt-3 text-ink"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="type-hero-role mt-4 text-muted"
            >
              <span className="text-ink">Software Engineer</span>
              <span className="mx-2.5 hidden text-line-strong sm:inline">|</span>
              <span className="mt-1 block sm:mt-0 sm:inline">Backend, Full-Stack &amp; Applied AI</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="type-body mt-5 max-w-[56ch] text-muted"
            >
              {profile.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="btn-primary group h-12 w-full rounded-xl px-6 text-[15px] font-semibold sm:w-auto"
              >
                View My Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={profile.resume}
                download={profile.resumeFilename}
                className="btn-secondary group h-12 w-full rounded-xl px-6 text-[15px] font-semibold sm:w-auto"
              >
                <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                Download Resume
              </a>
            </motion.div>

            {/* Authentic Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-[15px] font-medium text-muted transition-colors hover:text-ink"
              >
                <FaGithub className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="hidden h-4 w-px bg-line sm:inline-block" />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-[15px] font-medium text-muted transition-colors hover:text-ink"
              >
                <FaLinkedinIn className="h-[17px] w-[17px]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="hidden h-4 w-px bg-line sm:inline-block" />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[40px] items-center gap-2 text-[15px] font-medium text-muted transition-colors hover:text-ink"
              >
                <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Side — Clean Portrait */}
          <HeroPortrait src={profile.photo} alt={profile.name} />
        </div>

        {/* Minimal Credibility Strip — editorial separators, zero cards */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Key academic and engineering highlights"
          className="mt-14 border-y border-line py-7 sm:mt-16"
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:gap-x-0">
            {credibilityHighlights.map((item, i) => (
              <div
                key={item.label}
                className={`flex flex-col ${
                  i > 0 ? "lg:border-l lg:border-line lg:pl-8" : ""
                } ${i < credibilityHighlights.length - 1 ? "lg:pr-6" : ""}`}
              >
                <dt className="order-2 mt-1 text-[14px] text-muted sm:text-[15px]">
                  {item.label}
                </dt>
                <dd className="order-1 font-display text-[1.45rem] font-bold tracking-tight text-ink sm:text-[1.7rem]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
