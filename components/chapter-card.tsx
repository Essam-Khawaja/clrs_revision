import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Chapter } from "@/lib/data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ChapterCardProps {
  chapter: Chapter
}

export function ChapterCard({ chapter }: ChapterCardProps) {
  return (
    <Link href={`/chapter/${chapter.id}`}>
      <Card className="group h-full transition-all hover:border-primary/50 hover:shadow-md">
        <CardHeader>
          <div className="flex items-start justify-between">
            <Badge variant="secondary" className="mb-2">
              Chapter {chapter.id}
            </Badge>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </div>
          <CardTitle className="text-lg">{chapter.title}</CardTitle>
          <CardDescription>{chapter.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {chapter.algorithms.length} algorithm
            {chapter.algorithms.length !== 1 ? "s" : ""}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}
