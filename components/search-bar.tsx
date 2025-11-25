"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { searchAlgorithms, type Algorithm } from "@/lib/data"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export function SearchBar() {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const results: Algorithm[] = query ? searchAlgorithms(query) : []

  const handleSelect = (slug: string) => {
    setOpen(false)
    setQuery("")
    router.push(`/algorithm/${slug}`)
  }

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-9 p-0 md:h-9 md:w-60 md:justify-start md:px-3 md:py-2 bg-transparent"
        onClick={() => setOpen(true)}
      >
        <Search className="h-4 w-4 md:mr-2" />
        <span className="hidden md:inline-flex">Search...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-xs font-medium opacity-100 md:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search algorithms..." value={query} onValueChange={setQuery} />
        <CommandList>
          <CommandEmpty>No algorithms found.</CommandEmpty>
          {results.length > 0 && (
            <CommandGroup heading="Algorithms">
              {results.map((algorithm) => (
                <CommandItem key={algorithm.slug} value={algorithm.name} onSelect={() => handleSelect(algorithm.slug)}>
                  <span>{algorithm.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">Chapter {algorithm.chapterId}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}
