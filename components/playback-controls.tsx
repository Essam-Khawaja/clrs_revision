"use client"

import { Pause, Play, RotateCcw, SkipBack, SkipForward, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent } from "@/components/ui/card"

interface PlaybackControlsProps {
  isPlaying: boolean
  onPlay: () => void
  onPause: () => void
  onStepBack: () => void
  onStepForward: () => void
  onReset: () => void
  onShuffle: () => void
  speed: number
  onSpeedChange: (speed: number) => void
  canStepBack: boolean
  canStepForward: boolean
}

export function PlaybackControls({
  isPlaying,
  onPlay,
  onPause,
  onStepBack,
  onStepForward,
  onReset,
  onShuffle,
  speed,
  onSpeedChange,
  canStepBack,
  canStepForward,
}: PlaybackControlsProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-center gap-2">
          <Button variant="outline" size="icon" onClick={onShuffle} title="Shuffle array">
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={onReset} title="Reset">
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={onStepBack}
            disabled={!canStepBack || isPlaying}
            title="Step back"
          >
            <SkipBack className="h-4 w-4" />
          </Button>
          {isPlaying ? (
            <Button size="icon" onClick={onPause} title="Pause">
              <Pause className="h-4 w-4" />
            </Button>
          ) : (
            <Button size="icon" onClick={onPlay} title="Play">
              <Play className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant="outline"
            size="icon"
            onClick={onStepForward}
            disabled={!canStepForward || isPlaying}
            title="Step forward"
          >
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Speed</span>
          <Slider
            value={[speed]}
            onValueChange={([v]) => onSpeedChange(v)}
            min={0.25}
            max={2}
            step={0.25}
            className="w-32"
          />
          <span className="w-10 text-sm font-medium">{speed}x</span>
        </div>
      </CardContent>
    </Card>
  )
}
