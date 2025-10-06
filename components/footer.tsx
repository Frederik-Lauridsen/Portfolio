import { Mail, Github, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#03045e] text-white py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold mb-4">Get In Touch</h3>
          <p className="text-white/80 text-lg mb-8">
            Feel free to reach out for collaborations or just a friendly chat!
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 mb-8">
          <a
            href="mailto:Frederikfaurholdt@gmail.com"
            className="flex items-center gap-3 text-white/90 hover:text-[#90e0ef] transition-colors duration-200 text-lg"
          >
            <Mail className="w-5 h-5" />
            <span>Frederikfaurholdt@gmail.com</span>
          </a>

          <div className="flex gap-4">
            <a
              href="https://github.com/Frederik-Lauridsen"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-110 border border-white/20"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/frederik-lauridsen/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200 hover:scale-110 border border-white/20"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/60">
            © {new Date().getFullYear()} Frederik Lauridsen. Built with Next.js and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
