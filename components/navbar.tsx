"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const sections = [
  { id: "hero", label: "Home" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
]

const linkClass = "px-2.5 sm:px-3.5 py-1.5 rounded-full text-[13px] sm:text-sm font-medium whitespace-nowrap"

export default function Navbar() {
  const [active, setActive] = useState("hero")
  const [clip, setClip] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  // Track which section sits under the upper third of the viewport.
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const { innerHeight, scrollY } = window
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
        setActive("contact")
        return
      }

      const line = innerHeight * 0.35
      let current = sections[0].id
      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (el && el.getBoundingClientRect().top <= line) current = section.id
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // The active pill is a duplicate of the list, clipped to the active link.
  // Animating the clip gives one continuous shape and a perfect colour change.
  const measure = useCallback(() => {
    const container = containerRef.current
    const link = linkRefs.current[active]
    if (!container || !link) return
    const right = container.offsetWidth - link.offsetLeft - link.offsetWidth
    setClip(`inset(0 ${right}px 0 ${link.offsetLeft}px round 999px)`)
  }, [active])

  useLayoutEffect(() => {
    measure()
  }, [measure])

  useEffect(() => {
    window.addEventListener("resize", measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener("resize", measure)
  }, [measure])

  // Place the pill instantly on first paint; only animate later changes.
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <nav aria-label="Sections" className="fixed inset-x-0 top-3 sm:top-4 z-50 flex justify-center px-3">
      <div
        ref={containerRef}
        className="relative flex rounded-full border bg-card/80 p-1 shadow-float backdrop-blur-md backdrop-saturate-150"
      >
        {sections.map((section) => (
          <a
            key={section.id}
            ref={(el) => {
              linkRefs.current[section.id] = el
            }}
            href={`#${section.id}`}
            aria-current={active === section.id ? "true" : undefined}
            className={cn(linkClass, "pressable text-muted-foreground hover:text-foreground")}
          >
            {section.label}
          </a>
        ))}

        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 flex rounded-full bg-primary p-1",
            ready && "nav-clip",
          )}
          style={{ clipPath: clip ?? "inset(0 100% 0 0 round 999px)" }}
        >
          {sections.map((section) => (
            <span key={section.id} className={cn(linkClass, "text-primary-foreground")}>
              {section.label}
            </span>
          ))}
        </div>
      </div>
    </nav>
  )
}
