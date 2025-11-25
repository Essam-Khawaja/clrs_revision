import { notFound } from "next/navigation"
import { getChapter, chapters } from "@/lib/data"
import { AlgorithmCard } from "@/components/algorithm-card"
import { Breadcrumbs } from "@/components/breadcrumbs"

interface ChapterPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return chapters.map((chapter) => ({
    id: chapter.id.toString(),
  }))
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { id } = await params
  const chapter = getChapter(Number.parseInt(id))

  if (!chapter) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: `Chapter ${chapter.id}: ${chapter.title}` }]} />

      <div className="mb-8 mt-6">
        <h1 className="mb-2 text-3xl font-bold">
          Chapter {chapter.id}: {chapter.title}
        </h1>
        <p className="text-lg text-muted-foreground">{chapter.description}</p>
      </div>

      <h2 className="mb-4 text-xl font-semibold">Algorithms</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {chapter.algorithms.map((algorithm) => (
          <AlgorithmCard key={algorithm.slug} algorithm={algorithm} />
        ))}
      </div>
    </div>
  )
}
