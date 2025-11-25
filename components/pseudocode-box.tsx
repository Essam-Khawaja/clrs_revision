import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface PseudocodeBoxProps {
  code: string[]
  highlightedLine?: number
}

export function PseudocodeBox({ code, highlightedLine }: PseudocodeBoxProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Pseudocode</CardTitle>
      </CardHeader>
      <CardContent>
        <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
          <code className="font-mono">
            {code.map((line, index) => (
              <div
                key={index}
                className={`${
                  highlightedLine === index ? "rounded bg-primary/20 text-foreground" : "text-muted-foreground"
                } px-1 transition-colors`}
              >
                <span className="mr-4 inline-block w-6 text-right text-muted-foreground/50">{index + 1}</span>
                {line || " "}
              </div>
            ))}
          </code>
        </pre>
      </CardContent>
    </Card>
  )
}
