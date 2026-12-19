import { Reveal } from "@/components/reveal"
import { SectionHeading, SubHeading } from "@/components/section-heading"

const education = [
  {
    degree: "Master of Science in Software Engineering",
    institution: "Aalborg University, Copenhagen",
    location: "Copenhagen, Denmark",
    period: "2025 - Present",
    status: "In Progress",
  },
  {
    degree: "Bachelor of Science in Software",
    institution: "Aalborg University, Copenhagen",
    location: "Copenhagen, Denmark",
    period: "2022 - 2025",
    status: "Completed",
  },
]

const experience = [
  {
    title: "Tutor Coordinator",
    institution: "Aalborg University, Copenhagen",
    location: "Copenhagen, Denmark",
    period: "2024 - Present",
    description:
      "Coordinating and managing tutoring programs for software engineering students, organizing study groups, and facilitating peer learning initiatives.",
  },
  {
    title: "Teaching Assistant",
    institution: "Aalborg University, Copenhagen",
    location: "Copenhagen, Denmark",
    period: "2023 - 2024",
    description:
      "Assisted professors in teaching programming courses, conducted lab sessions, provided guidance to students, and evaluated assignments.",
  },
]

/** "2024 - Present" → "2024 – Present" with a proper en dash. */
const formatPeriod = (period: string) => period.replace(" - ", " – ")

function Entry({
  index,
  period,
  title,
  subtitle,
  children,
}: {
  index: number
  period: string
  title: string
  subtitle: string
  children?: React.ReactNode
}) {
  return (
    <Reveal as="li" delay={index * 60} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
      <span className="text-sm text-muted-foreground tabular-nums sm:pt-0.5">{formatPeriod(period)}</span>
      <div>
        <h4 className="font-medium tracking-[-0.01em]">{title}</h4>
        <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
        {children}
      </div>
    </Reveal>
  )
}

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title="Education & Experience" description="My academic journey and professional experience." />

        <SubHeading>Experience</SubHeading>
        <ol className="mb-14 space-y-8">
          {experience.map((exp, index) => (
            <Entry key={exp.title} index={index} period={exp.period} title={exp.title} subtitle={exp.institution}>
              <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-foreground/75">{exp.description}</p>
            </Entry>
          ))}
        </ol>

        <SubHeading>Education</SubHeading>
        <ol className="space-y-8">
          {education.map((edu, index) => (
            <Entry key={edu.degree} index={index} period={edu.period} title={edu.degree} subtitle={edu.institution}>
              {edu.status === "In Progress" && (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border bg-card px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  <span aria-hidden className="size-1.5 rounded-full bg-brand" />
                  In progress
                </span>
              )}
            </Entry>
          ))}
        </ol>
      </div>
    </section>
  )
}
