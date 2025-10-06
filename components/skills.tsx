import { Card } from "@/components/ui/card"
import Image from "next/image"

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
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-4">Skills & Technologies</h2>
        <p className="text-center text-white/80 mb-12 text-lg">Technologies I work with to build modern applications</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="p-8 bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:scale-[1.02] border-2 border-[#0096c7]/20"
            >
              <h3 className="text-2xl font-bold text-[#03045e] mb-2">{category.title}</h3>
              <p className="text-[#0077b6] text-sm mb-6">{category.description}</p>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center gap-2 px-4 py-2 bg-[#caf0f8] text-[#03045e] rounded-lg text-sm font-medium hover:bg-[#90e0ef] transition-colors duration-200"
                  >
                    <Image
                      src={skill.logo || "/placeholder.svg"}
                      alt={`${skill.name} logo`}
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
