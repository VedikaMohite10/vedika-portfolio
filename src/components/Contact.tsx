import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Reveal, SectionHeader } from "./Reveal";
import { profile } from "../data/content";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError("Could not copy automatically. Please copy the address directly.");
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please include a short message (at least 10 characters).");
      return;
    }

    const to = encodeURIComponent(profile.email);
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-xl border border-line bg-bg-secondary/70 px-4 py-3 text-base text-ink placeholder:text-soft transition-colors duration-200 focus:border-accent focus:bg-surface focus:outline-none sm:text-[15px]";

  return (
    <section
      id="contact"
      className="relative border-t border-line/60 bg-bg-secondary/40 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          kicker="Contact"
          title="Let's Connect"
          description="Open to software engineering internships, technical collaborations, and opportunities to build meaningful software."
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left Column — Direct Contact Details (flat, clean dividers, no nested cards) */}
          <Reveal>
            <div className="divide-y divide-line border-y border-line">
              {/* Email + Copy */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-soft">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block truncate text-[16px] font-medium text-ink transition-colors hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink sm:h-9 sm:min-h-[36px]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <FaGithub className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-ink" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-soft">
                      GitHub
                    </p>
                    <p className="truncate text-[16px] font-medium text-ink transition-colors group-hover:text-accent">
                      github.com/{profile.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </a>

              {/* LinkedIn */}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <FaLinkedinIn className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-ink" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-soft">
                      LinkedIn
                    </p>
                    <p className="truncate text-[16px] font-medium text-ink transition-colors group-hover:text-accent">
                      in/{profile.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </a>

              {/* Resume — opens updated PDF in new tab */}
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <Download className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-ink" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-soft">
                      Resume
                    </p>
                    <p className="truncate text-[16px] font-medium text-ink transition-colors group-hover:text-accent">
                      {profile.resumeFilename}
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-muted group-hover:text-ink">
                  PDF
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </Reveal>

          {/* Right Column — Accessible Email-Draft Form */}
          <Reveal delay={0.08}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-[14px] font-medium text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-[14px] font-medium text-ink"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[14px] font-medium text-ink"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about the role, project, or collaboration."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {error && (
                <p role="alert" className="mt-3 text-[14px] text-rose-500">
                  {error}
                </p>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className="btn-primary h-12 w-full rounded-xl px-6 text-[15px] font-semibold sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Compose in Gmail
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
