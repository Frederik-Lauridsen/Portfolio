"use client"

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react"

type RevealProps = {
  as?: ElementType
  /** Stagger delay in milliseconds. Keep it short: 30–80ms between siblings. */
  delay?: number
  className?: string
  children: ReactNode
}

/**
 * Fades content up once as it enters the viewport. Content is only hidden when
 * the `js` class is present on <html>, so nothing disappears without JS.
 */
export function Reveal({ as: Tag = "div", delay = 0, className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-visible", "")
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} data-reveal="" className={className} style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}
