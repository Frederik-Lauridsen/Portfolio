import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

const skillCategories = [
  {
    title: "Frontend",
    description: "Building responsive and interactive user interfaces",
    skills: [
      { name: "JavaScript", logo: "https://www.svgrepo.com/show/303206/javascript-logo.svg" },
      { name: "TypeScript", logo: "https://www.svgrepo.com/show/374144/typescript.svg" },
      { name: "React.js", logo: "https://www.svgrepo.com/show/452092/react.svg" },
      { name: "React Native", logo: "https://www.svgrepo.com/show/452092/react.svg" },
      { name: "HTML", logo: "https://www.svgrepo.com/show/452228/html-5.svg" },
      { name: "CSS", logo: "https://www.svgrepo.com/show/452185/css-3.svg" },
    ],
  },
  {
    title: "Backend",
    description: "Server-side development and API design",
    skills: [
      { name: "Node.js", logo: "https://www.svgrepo.com/show/452075/node-js.svg" },
      { name: "Java", logo: "https://www.svgrepo.com/show/452234/java.svg" },
      { name: "Spring Boot", logo: "https://www.svgrepo.com/show/376350/spring.svg" },
      { name: "Python", logo: "https://www.svgrepo.com/show/452091/python.svg" },
      { name: "C", logo: "https://www.svgrepo.com/show/373482/c.svg" },
      { name: "OCaml", logo: "/logos/ocaml.svg" },
    ],
  },
  {
    title: "Database",
    description: "Data management and storage solutions",
    skills: [
      { name: "SQL", logo: "https://www.svgrepo.com/show/331760/sql-database-generic.svg" },
      { name: "PostgreSQL", logo: "https://www.svgrepo.com/show/354200/postgresql.svg" },
      { name: "MongoDB", logo: "https://www.svgrepo.com/show/331488/mongodb.svg" },
    ],
  },
  {
    title: "Frameworks",
    description: "Modern tools for efficient development",
    skills: [
      { name: "React.js", logo: "https://www.svgrepo.com/show/452092/react.svg" },
      { name: "React Native", logo: "https://www.svgrepo.com/show/452092/react.svg" },
      { name: "Spring Boot", logo: "https://www.svgrepo.com/show/376350/spring.svg" },
      { name: "Node.js", logo: "https://www.svgrepo.com/show/452075/node-js.svg" },
      { name: "Tailwind CSS", logo: "https://www.svgrepo.com/show/374118/tailwind.svg" },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title="Skills & Technologies"
          description="Technologies I work with to build modern applications."
        />

        <div className="divide-y rounded-[18px] border bg-card shadow-card">
          {skillCategories.map((category, index) => (
            <Reveal
              key={category.title}
              delay={index * 60}
              className="grid gap-4 p-5 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:p-6"
            >
              <div>
                <h3 className="font-medium tracking-[-0.01em]">{category.title}</h3>
                <p className="mt-1 text-sm leading-snug text-muted-foreground">{category.description}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex h-8 items-center gap-2 rounded-lg border bg-background px-2.5 text-sm"
                  >
                    <Image
                      src={skill.logo || "/placeholder.svg"}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 object-contain"
                    />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
