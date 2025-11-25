import { Badge } from "@/components/ui/badge"

interface ComplexityTagProps {
  label: string
  value: string
}

export function ComplexityTag({ label, value }: ComplexityTagProps) {
  return (
    <Badge variant="outline" className="font-mono text-xs">
      <span className="text-muted-foreground">{label}:</span>
      <span className="ml-1">{value}</span>
    </Badge>
  )
}
