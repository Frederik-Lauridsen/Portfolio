import { Github, Linkedin } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Profile Image */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56">
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/40 shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7C9EEA3F-73B5-4ADC-873D-80DAB1C122ED_1_201_a-TE9is6VtULBcNyORfyqkWAmvBRBRNz.jpeg"
                alt="Frederik Lauridsen"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-balance">
              Hello, I'm <span className="text-[#caf0f8]">Frederik Lauridsen</span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 font-medium">I'm a versatile Full-Stack Developer</p>
            <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
              I'm passionate about crafting robust and user-centric web applications. My skill set spans from front-end
              development to back-end engineering, allowing me to build applications that are both functional and
              scalable.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="https://github.com/Frederik-Lauridsen"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-110 border border-white/20"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://www.linkedin.com/in/frederik-lauridsen/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-110 border border-white/20"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
