import { BookOpen, Cpu, GitBranch, Zap } from "lucide-react"
import { chapters } from "@/lib/data"
import { ChapterCard } from "@/components/chapter-card"

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">Algorithm Visualizer</h1>
        <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
          Interactive visualization of classic algorithms from Introduction to Algorithms (CLRS). Learn by watching
          algorithms in action with step-by-step execution.
        </p>
      </div>

      <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium">CLRS Based</h3>
            <p className="text-sm text-muted-foreground">Algorithms from the classic textbook</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
            <Cpu className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h3 className="font-medium">Interactive</h3>
            <p className="text-sm text-muted-foreground">Control execution step by step</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-3/10">
            <GitBranch className="h-5 w-5 text-chart-3" />
          </div>
          <div>
            <h3 className="font-medium">7 Chapters</h3>
            <p className="text-sm text-muted-foreground">Sorting, graphs, and shortest paths</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-5/10">
            <Zap className="h-5 w-5 text-chart-5" />
          </div>
          <div>
            <h3 className="font-medium">Pseudocode</h3>
            <p className="text-sm text-muted-foreground">Follow along with highlighted code</p>
          </div>
        </div>
      </div>

      <h2 className="mb-6 text-2xl font-semibold">Chapters</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {chapters.map((chapter) => (
          <ChapterCard key={chapter.id} chapter={chapter} />
        ))}
      </div>
    </div>
  )
}
