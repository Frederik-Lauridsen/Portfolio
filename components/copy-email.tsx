"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timeout.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      window.location.href = `mailto:${email}`
      return
    }
    setCopied(true)
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email address copied" : "Copy email address"}
      className="pressable relative inline-flex size-10 shrink-0 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-card hover:bg-muted hover:text-foreground"
    >
      <Copy className="swap-icon absolute size-4" data-hidden={copied} aria-hidden />
      <Check className="swap-icon absolute size-4 text-brand" data-hidden={!copied} aria-hidden />
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  )
}
