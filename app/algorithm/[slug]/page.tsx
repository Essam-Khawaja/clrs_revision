import { notFound } from "next/navigation"
import { getAlgorithm, getChapter, getAllAlgorithms } from "@/lib/data"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ComplexityTag } from "@/components/complexity-tag"
import { PseudocodeBox } from "@/components/pseudocode-box"
import { AlgorithmVisualizer } from "@/components/algorithm-visualizer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AlgorithmPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllAlgorithms().map((algorithm) => ({
    slug: algorithm.slug,
  }))
}

export default async function AlgorithmPage({ params }: AlgorithmPageProps) {
  const { slug } = await params
  const algorithm = getAlgorithm(slug)

  if (!algorithm) {
    notFound()
  }

  const chapter = getChapter(algorithm.chapterId)

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          {
            label: `Chapter ${algorithm.chapterId}`,
            href: `/chapter/${algorithm.chapterId}`,
          },
          { label: algorithm.name },
        ]}
      />

      <div className="mb-8 mt-6">
        <h1 className="mb-2 text-3xl font-bold">{algorithm.name}</h1>
        <p className="mb-4 text-lg text-muted-foreground">
          {chapter?.title && <span className="text-primary">Chapter {algorithm.chapterId}</span>}
          {" · "}
          {algorithm.description}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Complexity Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-sm font-medium">Time Complexity</h4>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Best</span>
                      <ComplexityTag label="" value={algorithm.timeComplexity.best} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Average</span>
                      <ComplexityTag label="" value={algorithm.timeComplexity.average} />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Worst</span>
                      <ComplexityTag label="" value={algorithm.timeComplexity.worst} />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-medium">Space Complexity</h4>
                  <ComplexityTag label="" value={algorithm.spaceComplexity} />
                </div>
              </div>
            </CardContent>
          </Card>

          <PseudocodeBox code={algorithm.pseudocode} />
        </div>

        <div className="space-y-6">
          <AlgorithmVisualizer algorithmSlug={algorithm.slug} />
        </div>
      </div>
    </div>
  )
}
