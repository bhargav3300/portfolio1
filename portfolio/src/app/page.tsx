import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Cloud,
  Download,
  FolderGit2,
  GraduationCap,
  Layers3,
  Link2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { ProjectsSection } from "@/components/projects-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { SkillMeter } from "@/components/skill-meter";
import {
  blogPosts,
  certifications,
  education,
  experiences,
  portfolio,
  projects,
  skillCategories,
} from "@/data/portfolio";

const iconMap = {
  Cloud,
  Layers3,
  BriefcaseBusiness,
  BadgeCheck,
  GraduationCap,
};

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top" className="relative overflow-x-clip">
        <section className="hero-grid relative isolate overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,209,197,0.16),transparent_34%),radial-gradient(circle_at_80%_18%,rgba(96,165,250,0.16),transparent_28%),linear-gradient(180deg,transparent,rgba(2,6,23,0.35))]" />

          <div className="mx-auto grid min-h-[calc(100svh-80px)] w-full max-w-7xl items-center gap-14 px-5 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
            <ScrollReveal className="space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_84%,transparent)] px-4 py-2 text-sm text-[var(--muted)]">
                <Sparkles size={15} className="text-[var(--accent)]" />
                Cloud, ERP, and integration engineering with measurable impact
              </div>

              <div className="max-w-3xl space-y-6">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--accent)]">
                  {portfolio.name}
                </p>
                <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-[var(--foreground)] sm:text-6xl lg:text-7xl">
                  Architecting cloud systems that keep enterprise operations calm,
                  fast, and dependable.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
                  {portfolio.tagline}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} className="text-[var(--accent)]" />
                    {portfolio.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Phone size={15} className="text-[var(--accent)]" />
                    {portfolio.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition-transform duration-300 hover:scale-[1.03]"
                >
                  View Projects
                  <ArrowRight size={16} />
                </a>
                <a
                  href="/Bhargav-Adsupalli-Resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </div>

              <div className="grid max-w-2xl gap-4 sm:grid-cols-3">
                {portfolio.heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.75rem] border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_92%,transparent)] p-5"
                  >
                    <p className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted)]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15} className="relative lg:justify-self-end">
              <div className="relative overflow-hidden rounded-[2.5rem] border border-[var(--border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--surface)_82%,transparent),color-mix(in_srgb,var(--surface-soft)_90%,transparent))] p-7 shadow-[0_30px_100px_rgba(2,6,23,0.35)]">
                <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--accent),transparent)]" />

                <div className="space-y-7">
                  <div className="space-y-2">
                    <p className="text-sm uppercase tracking-[0.32em] text-[var(--accent-soft)]">
                      Impact Snapshot
                    </p>
                    <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                      Recruiter-friendly outcomes, grounded in engineering depth.
                    </h2>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      {
                        title: "Cloud Delivery",
                        detail:
                          "Automated Terraform-driven environments and reduced release friction across teams.",
                      },
                      {
                        title: "ERP Expertise",
                        detail:
                          "Hands-on Oracle Fusion Cloud ERP and OIC delivery for finance and operations workflows.",
                      },
                      {
                        title: "Integration Quality",
                        detail:
                          "Validated REST and SOAP payloads with Python and SQL-backed reconciliation checks.",
                      },
                      {
                        title: "Operational Focus",
                        detail:
                          "Designed for uptime, traceability, and faster incident response in production systems.",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="rounded-[1.5rem] border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_86%,transparent)] p-5"
                      >
                        <p className="text-base font-semibold text-[var(--foreground)]">
                          {item.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-[1.75rem] border border-[var(--border)] bg-slate-950/40 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-[var(--muted)]">Focus Areas</p>
                        <p className="mt-1 text-xl font-semibold text-white">
                          Oracle Fusion Cloud ERP, AWS, Terraform, Python
                        </p>
                      </div>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                        {portfolio.experience}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <div className="mx-auto flex w-full max-w-7xl flex-col gap-28 px-5 py-24 sm:px-6 lg:px-8">
          <ScrollReveal id="about" className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading
              eyebrow="About Me"
              title="Cloud engineering with an enterprise systems lens."
              description="I work where infrastructure, integration, and business-critical operations meet, with a strong emphasis on outcomes recruiters and hiring teams can understand quickly."
            />

            <div className="grid gap-6 text-base leading-8 text-[var(--muted)] sm:grid-cols-2">
              <p>{portfolio.intro}</p>
              <p>
                My edge comes from being equally comfortable in technical
                implementation and business workflow conversations. That lets me
                improve system reliability, translate stakeholder needs into
                scalable solutions, and deliver changes that are easier to
                support in production.
              </p>
            </div>
          </ScrollReveal>

          <section id="skills" className="grid gap-12">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Skills"
                title="A stack built for cloud operations, ERP delivery, and dependable integrations."
                description="Each capability area is presented with practical depth, showing where I can contribute immediately across platform, data, and delivery work."
              />
            </ScrollReveal>

            <div className="grid gap-8 lg:grid-cols-2">
              {skillCategories.map((category, categoryIndex) => {
                const Icon = iconMap[category.title as keyof typeof iconMap] ?? Cloud;

                return (
                  <ScrollReveal
                    key={category.title}
                    delay={categoryIndex * 0.06}
                    className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(2,6,23,0.18)]"
                  >
                    <div className="mb-6 flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)] text-[var(--accent)]">
                        <Icon size={22} />
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-[var(--foreground)]">
                          {category.title}
                        </h3>
                        <p className="text-sm text-[var(--muted)]">
                          Production-ready strengths with a practical delivery focus.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {category.items.map((item, itemIndex) => (
                        <SkillMeter
                          key={item.name}
                          name={item.name}
                          level={item.level}
                          detail={item.detail}
                          delay={itemIndex * 0.08}
                        />
                      ))}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </section>

          <section id="experience" className="grid gap-12">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Experience"
                title="A timeline centered on uptime, automation, and business impact."
                description="The work spans Oracle Cloud integration, AWS-enabled platform delivery, and product engineering, with results framed through reliability, velocity, and operational clarity."
              />
            </ScrollReveal>

            <div className="relative grid gap-8 before:absolute before:bottom-0 before:left-3 before:top-4 before:w-px before:bg-[var(--border)] sm:before:left-4">
              {experiences.map((item, index) => (
                <ScrollReveal
                  key={`${item.company}-${item.period}`}
                  delay={index * 0.08}
                  className="relative pl-10 sm:pl-14"
                >
                  <span className="absolute left-0 top-2.5 h-6 w-6 rounded-full border border-[var(--accent)] bg-[var(--background)] shadow-[0_0_0_6px_color-mix(in_srgb,var(--accent)_12%,transparent)] sm:left-1" />
                  <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_rgba(2,6,23,0.16)]">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                          {item.period}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold text-[var(--foreground)]">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {item.company} · {item.location}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--muted)]">
                      {item.summary}
                    </p>

                    <ul className="mt-6 grid gap-3 text-sm leading-7 text-[var(--foreground)]">
                      {item.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3"
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>

          <section id="projects" className="grid gap-12">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Projects"
                title="Selected builds that show cloud thinking and product execution."
                description="This mix highlights analytics engineering, full-stack delivery, and interface craftsmanship while keeping the emphasis on outcomes, architecture, and usability."
              />
            </ScrollReveal>

            <ScrollReveal>
              <ProjectsSection projects={projects} />
            </ScrollReveal>
          </section>

          <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Certifications"
                title="Credentials that reinforce cloud and enterprise platform fluency."
                description="A quick signal of readiness for cloud-focused roles that involve Oracle ecosystems, AWS foundations, and infrastructure automation."
              />
            </ScrollReveal>

            <ScrollReveal className="grid gap-4">
              {certifications.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-[1.6rem] border border-[var(--border)] bg-[var(--surface)] px-5 py-4 shadow-[0_18px_40px_rgba(2,6,23,0.12)]"
                  style={{ transitionDelay: `${index * 40}ms` }}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)] text-[var(--accent)]">
                    <BadgeCheck size={20} />
                  </span>
                  <p className="text-base font-medium text-[var(--foreground)]">{item}</p>
                </div>
              ))}
            </ScrollReveal>
          </section>

          <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Education"
                title="A software foundation that supports systems thinking."
                description="The technical base behind my work in cloud platforms, integrations, data flows, and product engineering."
              />
            </ScrollReveal>

            <div className="grid gap-4">
              {education.map((item) => (
                <ScrollReveal
                  key={item.degree}
                  className="rounded-[1.8rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_18px_40px_rgba(2,6,23,0.12)]"
                >
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent-soft)]">
                    {item.period}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-base text-[var(--muted)]">{item.school}</p>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {item.detail}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </section>

          <section className="grid gap-12">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Optional Blog"
                title="Thought leadership topics that extend the portfolio narrative."
                description="This section is ready if you want to grow the site into a content hub. For now, it acts as a lightweight editorial teaser."
              />
            </ScrollReveal>

            <div className="grid gap-5 lg:grid-cols-3">
              {blogPosts.map((post, index) => (
                <ScrollReveal
                  key={post.title}
                  delay={index * 0.08}
                  className="rounded-[1.9rem] border border-[var(--border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--surface)_88%,transparent),color-mix(in_srgb,var(--surface-soft)_90%,transparent))] p-6"
                >
                  <p className="text-xs uppercase tracking-[0.26em] text-[var(--accent-soft)]">
                    Future Post
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {post.blurb}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="grid gap-10 rounded-[2.5rem] border border-[var(--border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--surface)_96%,transparent),color-mix(in_srgb,var(--surface-soft)_96%,transparent))] p-6 shadow-[0_28px_80px_rgba(2,6,23,0.2)] lg:grid-cols-[0.9fr_1.1fr] lg:p-8"
          >
            <ScrollReveal>
              <SectionHeading
                eyebrow="Contact"
                title="Hiring for cloud, integrations, or platform reliability?"
                description="Reach out for full-time roles, cloud engineering opportunities, or projects where dependable ERP-connected systems matter."
              />

              <div className="mt-10 grid gap-4">
                {portfolio.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center justify-between rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] px-5 py-4 transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)] text-[var(--accent)]">
                        {social.label === "LinkedIn" ? (
                          <Link2 size={18} />
                        ) : social.label === "Phone" ? (
                          <Phone size={18} />
                        ) : social.label === "GitHub" ? (
                          <FolderGit2 size={18} />
                        ) : (
                          <Mail size={18} />
                        )}
                      </span>
                      <div>
                        <p className="text-sm text-[var(--muted)]">{social.label}</p>
                        <p className="text-base font-medium text-[var(--foreground)]">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-[var(--muted)]" />
                  </a>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <ContactForm email={portfolio.email} />
            </ScrollReveal>
          </section>
        </div>
      </main>
    </>
  );
}
