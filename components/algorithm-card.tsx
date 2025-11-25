import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Algorithm } from "@/lib/data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ComplexityTag } from "./complexity-tag"

interface AlgorithmCardProps {
  algorithm: Algorithm
}

export function AlgorithmCard({ algorithm }: AlgorithmCardProps) {
  return (
    <Link href={`/algorithm/${algorithm.slug}`}>
      <Card className="group h-full transition-all hover:border-primary/50 hover:shadow-md">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg">{algorithm.name}</CardTitle>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </div>
          <CardDescription className="line-clamp-2">{algorithm.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <ComplexityTag label="Time" value={algorithm.timeComplexity.average} />
            <ComplexityTag label="Space" value={algorithm.spaceComplexity} />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
