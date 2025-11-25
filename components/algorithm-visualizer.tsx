"use client"

import * as React from "react"
import { VisualizationCanvas } from "./visualization-canvas"
import { PlaybackControls } from "./playback-controls"

interface AlgorithmVisualizerProps {
  algorithmSlug: string
}

interface Step {
  array: number[]
  comparing: [number, number]
  swapping: [number, number]
  sorted: number[]
  line: number
}

function generateInsertionSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = []
  const arr = [...initialArray]
  const n = arr.length

  steps.push({
    array: [...arr],
    comparing: [-1, -1],
    swapping: [-1, -1],
    sorted: [],
    line: 0,
  })

  for (let i = 1; i < n; i++) {
    const key = arr[i]
    let j = i - 1

    steps.push({
      array: [...arr],
      comparing: [i, j],
      swapping: [-1, -1],
      sorted: Array.from({ length: i }, (_, idx) => idx),
      line: 2,
    })

    while (j >= 0 && arr[j] > key) {
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [-1, -1],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        line: 5,
      })

      arr[j + 1] = arr[j]

      steps.push({
        array: [...arr],
        comparing: [-1, -1],
        swapping: [j, j + 1],
        sorted: Array.from({ length: i }, (_, idx) => idx),
        line: 6,
      })

      j--
    }

    arr[j + 1] = key

    steps.push({
      array: [...arr],
      comparing: [-1, -1],
      swapping: [-1, -1],
      sorted: Array.from({ length: i + 1 }, (_, idx) => idx),
      line: 8,
    })
  }

  steps.push({
    array: [...arr],
    comparing: [-1, -1],
    swapping: [-1, -1],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    line: -1,
  })

  return steps
}

function generateQuicksortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = []
  const arr = [...initialArray]
  const sorted: Set<number> = new Set()

  function partition(low: number, high: number): number {
    const pivot = arr[high]
    let i = low - 1

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...arr],
        comparing: [j, high],
        swapping: [-1, -1],
        sorted: Array.from(sorted),
        line: 3,
      })

      if (arr[j] <= pivot) {
        i++
        if (i !== j) {
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
          steps.push({
            array: [...arr],
            comparing: [-1, -1],
            swapping: [i, j],
            sorted: Array.from(sorted),
            line: 5,
          })
        }
      }
    }

    if (i + 1 !== high) {
      ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
      steps.push({
        array: [...arr],
        comparing: [-1, -1],
        swapping: [i + 1, high],
        sorted: Array.from(sorted),
        line: 6,
      })
    }

    sorted.add(i + 1)
    return i + 1
  }

  function quicksort(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high)
      quicksort(low, pi - 1)
      quicksort(pi + 1, high)
    } else if (low === high) {
      sorted.add(low)
    }
  }

  steps.push({
    array: [...arr],
    comparing: [-1, -1],
    swapping: [-1, -1],
    sorted: [],
    line: 0,
  })

  quicksort(0, arr.length - 1)

  steps.push({
    array: [...arr],
    comparing: [-1, -1],
    swapping: [-1, -1],
    sorted: Array.from({ length: arr.length }, (_, i) => i),
    line: -1,
  })

  return steps
}

function generateBubbleSortSteps(initialArray: number[]): Step[] {
  const steps: Step[] = []
  const arr = [...initialArray]
  const n = arr.length

  steps.push({
    array: [...arr],
    comparing: [-1, -1],
    swapping: [-1, -1],
    sorted: [],
    line: 0,
  })

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        swapping: [-1, -1],
        sorted: Array.from({ length: i }, (_, idx) => n - 1 - idx),
        line: 2,
      })

      if (arr[j] > arr[j + 1]) {
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        steps.push({
          array: [...arr],
          comparing: [-1, -1],
          swapping: [j, j + 1],
          sorted: Array.from({ length: i }, (_, idx) => n - 1 - idx),
          line: 4,
        })
      }
    }
  }

  steps.push({
    array: [...arr],
    comparing: [-1, -1],
    swapping: [-1, -1],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    line: -1,
  })

  return steps
}

function shuffleArray(array: number[]): number[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function AlgorithmVisualizer({ algorithmSlug }: AlgorithmVisualizerProps) {
  const [initialArray, setInitialArray] = React.useState([5, 2, 8, 1, 9, 3, 7, 4, 6])
  const [steps, setSteps] = React.useState<Step[]>([])
  const [currentStep, setCurrentStep] = React.useState(0)
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [speed, setSpeed] = React.useState(1)

  const generateSteps = React.useCallback(
    (arr: number[]) => {
      switch (algorithmSlug) {
        case "insertion-sort":
          return generateInsertionSortSteps(arr)
        case "quicksort":
        case "partition":
          return generateQuicksortSteps(arr)
        default:
          return generateBubbleSortSteps(arr)
      }
    },
    [algorithmSlug],
  )

  React.useEffect(() => {
    setSteps(generateSteps(initialArray))
    setCurrentStep(0)
    setIsPlaying(false)
  }, [initialArray, generateSteps])

  React.useEffect(() => {
    if (!isPlaying || currentStep >= steps.length - 1) {
      if (currentStep >= steps.length - 1) {
        setIsPlaying(false)
      }
      return
    }

    const timeout = setTimeout(() => {
      setCurrentStep((prev) => prev + 1)
    }, 500 / speed)

    return () => clearTimeout(timeout)
  }, [isPlaying, currentStep, steps.length, speed])

  const currentState = steps[currentStep] || {
    array: initialArray,
    comparing: [-1, -1] as [number, number],
    swapping: [-1, -1] as [number, number],
    sorted: [] as number[],
  }

  const handlePlay = () => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0)
    }
    setIsPlaying(true)
  }

  const handlePause = () => setIsPlaying(false)

  const handleStepBack = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1))
  }

  const handleStepForward = () => {
    setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1))
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsPlaying(false)
  }

  const handleShuffle = () => {
    setInitialArray(shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]))
  }

  return (
    <div className="space-y-4">
      <VisualizationCanvas
        data={currentState.array}
        comparing={currentState.comparing}
        swapping={currentState.swapping}
        sorted={currentState.sorted}
      />
      <PlaybackControls
        isPlaying={isPlaying}
        onPlay={handlePlay}
        onPause={handlePause}
        onStepBack={handleStepBack}
        onStepForward={handleStepForward}
        onReset={handleReset}
        onShuffle={handleShuffle}
        speed={speed}
        onSpeedChange={setSpeed}
        canStepBack={currentStep > 0}
        canStepForward={currentStep < steps.length - 1}
      />
      <div className="text-center text-sm text-muted-foreground">
        Step {currentStep + 1} of {steps.length}
      </div>
    </div>
  )
}
