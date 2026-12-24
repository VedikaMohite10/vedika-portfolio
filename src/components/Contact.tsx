import { FormEvent, useState } from "react";
import { Reveal, SectionHeading } from "./Reveal";
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SendIcon,
} from "./Icons";
import { profile } from "../data/content";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentNote, setSentNote] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Hello from ${senderName.trim() || "Portfolio Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim() || "A visitor"}`
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
    setSentNote(true);
    window.setTimeout(() => setSentNote(false), 3500);
  };

  return (
    <section id="contact" className="relative px-6 pb-28 pt-24 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Let's Build Something"
          highlight="Impactful"
          subtitle="Open to internships, exciting engineering projects, and technical collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Direct Channels Card */}
          <Reveal>
            <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Connect Directly
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Feel free to reach out via email or check out my repositories on GitHub.
                  I typically reply promptly.
                </p>

                {/* Copyable email box */}
                <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-line bg-bg-elevated/70 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow">
                      <MailIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-soft">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-sm font-medium text-ink hover:text-cyan-glow"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      copied
                        ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-400"
                        : "border-line bg-surface text-muted hover:border-cyan-glow/50 hover:text-ink"
                    }`}
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Quick links */}
                <div className="mt-4 space-y-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-line bg-bg-elevated/60 p-4 transition hover:border-violet-glow/50 hover:bg-surface-hover"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-glow/30 bg-violet-glow/15 text-violet-bright">
                        <GitHubIcon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-ink">GitHub</span>
                        <span className="block text-xs text-soft">@VedikaMohite10</span>
                      </span>
                    </span>
                    <ExternalLinkIcon className="h-4 w-4 text-soft" />
                  </a>

                  {profile.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-2xl border border-line bg-bg-elevated/60 p-4 transition hover:border-cyan-glow/50 hover:bg-surface-hover"
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow">
                          <LinkedInIcon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-ink">LinkedIn</span>
                          <span className="block text-xs text-soft">vedika-mohite-8a7210380</span>
                        </span>
                      </span>
                      <ExternalLinkIcon className="h-4 w-4 text-soft" />
                    </a>
                  )}

                  <a
                    href={profile.resume}
                    download="Vedika_Mohite_Resume.pdf"
                    className="flex items-center justify-between rounded-2xl border border-line bg-bg-elevated/60 p-4 transition hover:border-cyan-glow/50 hover:bg-surface-hover"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-glow/30 bg-cyan-glow/10 text-cyan-glow">
                        <FileTextIcon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-ink">Resume</span>
                        <span className="block text-xs text-soft">Vedika_Mohite_Resume.pdf</span>
                      </span>
                    </span>
                    <ExternalLinkIcon className="h-4 w-4 text-soft" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Message Composer Card */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glass-card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-ink">
                  Send a Message
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Compose a quick note — it opens directly in your email client ready to send.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-muted"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-line bg-bg-elevated/70 px-4 py-2.5 text-sm text-ink placeholder:text-soft/70 transition focus:border-violet-glow focus:outline-none focus:ring-2 focus:ring-violet-glow/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-medium text-muted"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project Collaboration / Internship Opportunity"
                      className="w-full rounded-xl border border-line bg-bg-elevated/70 px-4 py-2.5 text-sm text-ink placeholder:text-soft/70 transition focus:border-violet-glow focus:outline-none focus:ring-2 focus:ring-violet-glow/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hi Vedika, I checked out your portfolio and wanted to connect about..."
                      className="w-full resize-none rounded-xl border border-line bg-bg-elevated/70 px-4 py-2.5 text-sm text-ink placeholder:text-soft/70 transition focus:border-violet-glow focus:outline-none focus:ring-2 focus:ring-violet-glow/20"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="submit"
                  className="btn-primary-glow inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  <SendIcon className="h-4 w-4" />
                  Launch Email Draft
                </button>
                {sentNote && (
                  <p className="mt-3 text-center text-xs text-cyan-glow">
                    Opening your email app with the message pre-filled.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
