import { Reveal } from "@/components/reveal"

export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <Reveal className="mb-10">
      <h2 className="text-2xl font-semibold tracking-[-0.025em]">{title}</h2>
      {description && <p className="mt-2 text-muted-foreground">{description}</p>}
    </Reveal>
  )
}

export function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <Reveal as="h3" className="mb-6 text-sm font-medium text-muted-foreground">
      {children}
    </Reveal>
  )
}
