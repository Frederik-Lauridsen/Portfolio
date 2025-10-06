"use client"

import { Card } from "@/components/ui/card"
import Image from "next/image"
import { useState } from "react"
import { ExternalLink } from "lucide-react"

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
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-white mb-4">Featured Projects</h2>
        <p className="text-center text-white/80 mb-12 text-lg">
          A selection of projects I've worked on during my studies
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-white/95 backdrop-blur-sm hover:bg-white transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl border-2 border-[#0096c7]/20 group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#03045e] via-[#03045e]/50 to-transparent transition-opacity duration-300 ${
                    hoveredIndex === index ? "opacity-80" : "opacity-60"
                  }`}
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                    <p className="text-white/80 text-sm">{project.period}</p>
                  </div>
                  <ExternalLink
                    className={`w-6 h-6 text-white transition-all duration-300 ${
                      hoveredIndex === index ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
                    }`}
                  />
                </div>
              </div>

              <div className="p-6">
                <p className="text-[#023e8a] mb-4 leading-relaxed text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-[#caf0f8] text-[#03045e] rounded-lg text-xs font-medium hover:bg-[#90e0ef] transition-colors duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
