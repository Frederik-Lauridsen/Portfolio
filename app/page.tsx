import Hero from "@/components/hero"
import Education from "@/components/education"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Footer from "@/components/footer"
import Navbar from "@/components/navbar"

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}
