import { Award, ExternalLink, GraduationCap, Trophy } from "lucide-react";
import { SiUdemy } from "react-icons/si";
import { Reveal, SectionHeader } from "./Reveal";
import { academicAchievements, certifications } from "../data/content";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-line/60 px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          kicker="Recognition"
          title="Achievements & Certifications"
        />

        {/* Academic Achievements — concise, high-impact */}
        <div>
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-soft">
            Academic Achievements
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            {academicAchievements.map((item, idx) => {
              const isGold = item.featured;
              const Icon = isGold ? Trophy : GraduationCap;
              return (
                <Reveal key={item.id} delay={idx * 0.05}>
                  <article
                    className={`surface-card flex h-full min-w-0 items-start gap-4 rounded-2xl p-5 sm:gap-5 sm:p-7 ${
                      isGold ? "border-accent/35" : ""
                    }`}
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h4 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-[1.65rem]">
                          {item.title}
                        </h4>
                        {item.timespan && (
                          <span className="text-[13px] font-medium tabular-nums text-accent">
                            {item.timespan}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 text-[15px] font-medium text-ink/90">
                        {item.institution}
                      </p>

                      <p className="mt-1 text-[14px] font-medium text-muted">
                        {item.subtitle}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Certifications — concise cards with working View Certificate button */}
        <div className="mt-12">
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-soft">
            Certifications
          </h3>

          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.05}>
                <article className="surface-card flex h-full min-w-0 flex-col justify-between gap-5 rounded-2xl p-5 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-bg-secondary text-[#A435F0]">
                      <SiUdemy className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="type-card-heading break-words text-ink">
                        {cert.title}
                      </h4>
                      <p className="mt-1.5 inline-flex flex-wrap items-center gap-1.5 text-[14px] text-muted">
                        <Award className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                        <span>{cert.issuer}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.date}</span>
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-line pt-4">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary min-h-[44px] w-full rounded-lg px-4 text-[14px] font-semibold sm:h-10 sm:min-h-[40px] sm:w-auto"
                    >
                      View Certificate
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
