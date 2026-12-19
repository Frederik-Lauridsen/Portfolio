import { ArrowDownRight, Github, Linkedin, MapPin } from "lucide-react"
import Image from "next/image"
import type { CSSProperties } from "react"

const step = (i: number) => ({ "--i": i }) as CSSProperties

const secondaryButton =
  "pressable inline-flex h-10 items-center gap-2 rounded-full border bg-card px-4 text-sm font-medium shadow-card hover:bg-muted"

export default function Hero() {
  return (
    <section id="hero" className="scroll-mt-24 px-6 pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="mx-auto grid max-w-3xl items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        {/* Portrait: large enough to recognise a face, framed with concentric rings. */}
        <div
          className="enter-photo relative size-44 rounded-full border bg-card p-2 shadow-float sm:size-52 md:order-last md:size-64"
          style={step(0)}
        >
          <div className="relative size-full overflow-hidden rounded-full bg-muted">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7C9EEA3F-73B5-4ADC-873D-80DAB1C122ED_1_201_a-TE9is6VtULBcNyORfyqkWAmvBRBRNz.jpeg"
              alt="Portrait of Frederik Lauridsen"
              fill
              sizes="(min-width: 768px) 256px, (min-width: 640px) 208px, 176px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/5 dark:ring-white/10" />
          </div>
        </div>

        <div>
          <h1 className="enter text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl" style={step(1)}>
            Frederik Lauridsen
          </h1>

          <p
            className="enter mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-muted-foreground"
            style={step(2)}
          >
            <span>Full-Stack Developer</span>
            <span aria-hidden className="hidden size-1 rounded-full bg-border sm:block" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden />
              Copenhagen, Denmark
            </span>
          </p>

          <p className="enter mt-6 max-w-xl text-[17px] leading-relaxed text-pretty text-foreground/80" style={step(3)}>
            I&apos;m passionate about crafting robust and user-centric web applications. My skill set spans from
            front-end development to back-end engineering, allowing me to build applications that are both functional
            and scalable.
          </p>

          <div className="enter mt-10 flex flex-wrap gap-3" style={step(4)}>
            <a
              href="#contact"
              className="pressable inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/85"
            >
              Get in touch
              <ArrowDownRight className="size-4" aria-hidden />
            </a>
            <a
              href="https://github.com/Frederik-Lauridsen"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              <Github className="size-4" aria-hidden />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/frederik-lauridsen/"
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              <Linkedin className="size-4" aria-hidden />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
