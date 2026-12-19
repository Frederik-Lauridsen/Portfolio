import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

const projects = [
  {
    title: "P6: Canteen Optimization System",
    description:
      "Bachelor's thesis project focused on analyzing and optimizing canteen operations through data visualization and heatmap analysis. The system tracks usage patterns, identifies high-traffic areas, and provides insights for improving space utilization and service efficiency.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/heatmap%20canteen-r4aBU1t456dhEYzJXAWE9HHjfCEheK.jpeg",
    tags: ["Data Visualization", "Heatmap Analysis", "Optimization", "Bachelor's Thesis"],
    period: "Bachelor's Project 2025",
  },
  {
    title: "Educado",
    description:
      "Education platform for waste pickers in Brazil. Built with JavaScript, TypeScript, ReactJS and React Native. Developed using Agile Scrum methodology with daily standups and sprint planning.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/educado-KQNowoXbXQKogmiP85kFVi0Pg5oVi1.jpeg",
    tags: ["JavaScript", "TypeScript", "React.js", "React Native", "Agile"],
    period: "Aug 2024 - Jan 2025",
  },
  {
    title: "Pseudocode Compiler",
    description:
      'A compiler specifically created for the syntax and format described in "Introduction to Algorithms" course material. Allows students to directly write and compile executable pseudocode to improve learning.',
    image: "/code-compiler-algorithm-visualization.jpg",
    tags: ["Compiler Design", "Algorithms", "Education"],
    period: "Feb 2024 - Jun 2024",
  },
  {
    title: "Gastromé Platform",
    description:
      "Comprehensive platform for restaurant owners featuring booking meetings, webinars, live streaming, and a handbook function. Helps new restaurant owners navigate business challenges with 20 years of accumulated knowledge.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gastrome-Xip1Kd2uBcK5zpPIYYWZZosh2ofnoU.jpeg",
    tags: ["Web Development", "Live Streaming", "Business Platform"],
    period: "Aug 2023 - Dec 2023",
  },
  {
    title: "Yloponom",
    description:
      "A Monopoly-like multiplayer board game playable via browser. Server-hosted game where multiple players can join and play together with integrated chat functionality.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Yloponom-kUi8DbOiDLcFdObLeTNjrjMckWvHsK.jpeg",
    tags: ["Pug", "CSS", "JavaScript", "Multiplayer", "Game Development"],
    period: "Project 2",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title="Featured Projects"
          description="A selection of projects I've worked on during my studies."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project, index) => {
            const featured = index === 0
            return (
              <Reveal
                as="article"
                key={project.title}
                delay={(index % 2) * 60}
                className={cn(
                  "flex flex-col rounded-[18px] border bg-card p-2 shadow-card",
                  featured && "sm:col-span-2",
                )}
              >
                {/* Inner radius = outer radius − padding, so the corners stay concentric. */}
                <div
                  className={cn(
                    "relative overflow-hidden rounded-[10px] bg-muted",
                    featured ? "aspect-[16/10] sm:aspect-[2/1]" : "aspect-[16/10]",
                  )}
                >
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes={featured ? "(min-width: 768px) 752px, 100vw" : "(min-width: 768px) 368px, 100vw"}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 rounded-[10px] ring-1 ring-inset ring-black/5 dark:ring-white/10" />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-medium tracking-[-0.01em]">{project.title}</h3>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {project.period.replace(" - ", " – ")}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
