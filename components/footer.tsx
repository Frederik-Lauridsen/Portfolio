import { Github, Linkedin, Mail } from "lucide-react"
import { CopyEmail } from "@/components/copy-email"
import { Reveal } from "@/components/reveal"

const EMAIL = "Frederikfaurholdt@gmail.com"

const iconButton =
  "pressable inline-flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-card hover:bg-muted hover:text-foreground"

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 px-6 pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="rounded-[18px] border bg-card p-6 shadow-card sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.025em]">Get in touch</h2>
          <p className="mt-2 max-w-md text-muted-foreground">
            Feel free to reach out for collaborations or just a friendly chat.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${EMAIL}`}
              className="pressable inline-flex h-10 min-w-0 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/85"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              <span className="truncate">{EMAIL}</span>
            </a>
            <CopyEmail email={EMAIL} />
            <span aria-hidden className="mx-1 hidden h-5 w-px bg-border sm:block" />
            <a
              href="https://github.com/Frederik-Lauridsen"
              target="_blank"
              rel="noopener noreferrer"
              className={iconButton}
              aria-label="GitHub profile"
            >
              <Github className="size-4" aria-hidden />
            </a>
            <a
              href="https://www.linkedin.com/in/frederik-lauridsen/"
              target="_blank"
              rel="noopener noreferrer"
              className={iconButton}
              aria-label="LinkedIn profile"
            >
              <Linkedin className="size-4" aria-hidden />
            </a>
          </div>
        </Reveal>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Frederik Lauridsen. Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
