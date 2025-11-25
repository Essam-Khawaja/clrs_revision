"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface VisualizationCanvasProps {
  data: number[]
  comparing?: [number, number]
  swapping?: [number, number]
  sorted?: number[]
}

export function VisualizationCanvas({
  data,
  comparing = [-1, -1],
  swapping = [-1, -1],
  sorted = [],
}: VisualizationCanvasProps) {
  const maxValue = Math.max(...data, 1)

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Visualization</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-end justify-center gap-1 rounded-lg bg-muted p-4">
          {data.map((value, index) => {
            const height = (value / maxValue) * 100
            const isComparing = comparing[0] === index || comparing[1] === index
            const isSwapping = swapping[0] === index || swapping[1] === index
            const isSorted = sorted.includes(index)

            let bgColor = "bg-primary/60"
            if (isSorted) bgColor = "bg-accent"
            if (isComparing) bgColor = "bg-chart-3"
            if (isSwapping) bgColor = "bg-chart-5"

            return (
              <div
                key={index}
                className={`flex w-8 flex-col items-center justify-end transition-all duration-200 ${bgColor} rounded-t`}
                style={{ height: `${height}%` }}
              >
                <span className="mb-1 text-xs font-medium text-primary-foreground">{value}</span>
              </div>
            )
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-primary/60" />
            <span className="text-muted-foreground">Unsorted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-chart-3" />
            <span className="text-muted-foreground">Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-chart-5" />
            <span className="text-muted-foreground">Swapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-accent" />
            <span className="text-muted-foreground">Sorted</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
