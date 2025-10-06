import { Card } from "@/components/ui/card"
import { GraduationCap, Briefcase } from "lucide-react"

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

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-4">Education & Experience</h2>
        <p className="text-center text-white/80 mb-12 text-lg">My academic journey and professional experience</p>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Briefcase className="w-6 h-6" />
            Experience
          </h3>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <Card
                key={index}
                className="p-6 bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:scale-[1.02] border-2 border-[#0096c7]/20"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-[#00b4d8] flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h4 className="text-xl font-bold text-[#03045e]">{exp.title}</h4>
                      <span className="text-sm font-medium text-[#0096c7] whitespace-nowrap">{exp.period}</span>
                    </div>
                    <p className="text-[#023e8a] font-medium mb-1">{exp.institution}</p>
                    <p className="text-[#0077b6] text-sm mb-3">{exp.location}</p>
                    <p className="text-[#0096c7] text-sm leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <GraduationCap className="w-6 h-6" />
            Education
          </h3>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="p-6 bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:scale-[1.02] border-2 border-[#0096c7]/20"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-[#0096c7] flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h4 className="text-xl font-bold text-[#03045e]">{edu.degree}</h4>
                      <span className="text-sm font-medium text-[#0096c7] whitespace-nowrap">{edu.period}</span>
                    </div>
                    <p className="text-[#023e8a] font-medium mb-1">{edu.institution}</p>
                    <p className="text-[#0077b6] text-sm mb-2">{edu.location}</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                        edu.status === "In Progress" ? "bg-[#48cae4] text-[#03045e]" : "bg-[#90e0ef] text-[#023e8a]"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
