export interface Algorithm {
  slug: string
  name: string
  chapterId: number
  description: string
  timeComplexity: {
    best: string
    average: string
    worst: string
  }
  spaceComplexity: string
  pseudocode: string[]
}

export interface Chapter {
  id: number
  title: string
  description: string
  algorithms: Algorithm[]
}

export const chapters: Chapter[] = [
  {
    id: 2,
    title: "Getting Started",
    description: "Introduction to algorithmic thinking and basic sorting",
    algorithms: [
      {
        slug: "insertion-sort",
        name: "Insertion Sort",
        chapterId: 2,
        description:
          "A simple sorting algorithm that builds the final sorted array one item at a time. It is efficient for small data sets and mostly sorted arrays.",
        timeComplexity: {
          best: "O(n)",
          average: "O(n²)",
          worst: "O(n²)",
        },
        spaceComplexity: "O(1)",
        pseudocode: [
          "INSERTION-SORT(A, n)",
          "  for i = 2 to n",
          "    key = A[i]",
          "    // Insert A[i] into sorted subarray A[1:i-1]",
          "    j = i - 1",
          "    while j > 0 and A[j] > key",
          "      A[j + 1] = A[j]",
          "      j = j - 1",
          "    A[j + 1] = key",
        ],
      },
      {
        slug: "merge-sort",
        name: "Merge Sort",
        chapterId: 2,
        description:
          "A divide-and-conquer algorithm that divides the input array into two halves, recursively sorts them, and then merges the two sorted halves.",
        timeComplexity: {
          best: "O(n log n)",
          average: "O(n log n)",
          worst: "O(n log n)",
        },
        spaceComplexity: "O(n)",
        pseudocode: [
          "MERGE-SORT(A, p, r)",
          "  if p ≥ r",
          "    return",
          "  q = ⌊(p + r) / 2⌋",
          "  MERGE-SORT(A, p, q)",
          "  MERGE-SORT(A, q + 1, r)",
          "  MERGE(A, p, q, r)",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Divide and Conquer",
    description: "Breaking problems into smaller subproblems",
    algorithms: [
      {
        slug: "max-subarray",
        name: "Maximum Subarray",
        chapterId: 4,
        description: "Find the contiguous subarray within a one-dimensional array that has the largest sum.",
        timeComplexity: {
          best: "O(n)",
          average: "O(n)",
          worst: "O(n)",
        },
        spaceComplexity: "O(1)",
        pseudocode: [
          "FIND-MAX-CROSSING-SUBARRAY(A, low, mid, high)",
          "  left-sum = -∞",
          "  sum = 0",
          "  for i = mid downto low",
          "    sum = sum + A[i]",
          "    if sum > left-sum",
          "      left-sum = sum",
          "      max-left = i",
          "  // similar for right side",
          "  return (max-left, max-right, left-sum + right-sum)",
        ],
      },
      {
        slug: "strassen-matrix",
        name: "Strassen's Matrix Multiplication",
        chapterId: 4,
        description:
          "An algorithm for matrix multiplication that is faster than the standard algorithm for large matrices.",
        timeComplexity: {
          best: "O(n^2.81)",
          average: "O(n^2.81)",
          worst: "O(n^2.81)",
        },
        spaceComplexity: "O(n²)",
        pseudocode: [
          "STRASSEN(A, B)",
          "  n = A.rows",
          "  if n == 1",
          "    return A[1,1] · B[1,1]",
          "  partition A, B into n/2 × n/2 submatrices",
          "  S₁ = B₁₂ - B₂₂",
          "  // ... compute S₂ through S₁₀",
          "  P₁ = STRASSEN(A₁₁, S₁)",
          "  // ... compute P₂ through P₇",
          "  C₁₁ = P₅ + P₄ - P₂ + P₆",
          "  // ... combine to form C",
          "  return C",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Heapsort",
    description: "Heaps and the heapsort algorithm",
    algorithms: [
      {
        slug: "heapsort",
        name: "Heapsort",
        chapterId: 6,
        description:
          "A comparison-based sorting algorithm that uses a binary heap data structure. It divides input into sorted and unsorted regions.",
        timeComplexity: {
          best: "O(n log n)",
          average: "O(n log n)",
          worst: "O(n log n)",
        },
        spaceComplexity: "O(1)",
        pseudocode: [
          "HEAPSORT(A, n)",
          "  BUILD-MAX-HEAP(A, n)",
          "  for i = n downto 2",
          "    exchange A[1] with A[i]",
          "    A.heap-size = A.heap-size - 1",
          "    MAX-HEAPIFY(A, 1)",
        ],
      },
      {
        slug: "build-max-heap",
        name: "Build Max Heap",
        chapterId: 6,
        description: "Builds a max heap from an unordered array in linear time.",
        timeComplexity: {
          best: "O(n)",
          average: "O(n)",
          worst: "O(n)",
        },
        spaceComplexity: "O(1)",
        pseudocode: ["BUILD-MAX-HEAP(A, n)", "  A.heap-size = n", "  for i = ⌊n/2⌋ downto 1", "    MAX-HEAPIFY(A, i)"],
      },
    ],
  },
  {
    id: 7,
    title: "Quicksort",
    description: "The quicksort algorithm",
    algorithms: [
      {
        slug: "quicksort",
        name: "Quicksort",
        chapterId: 7,
        description:
          "A highly efficient sorting algorithm using divide-and-conquer. It picks a pivot and partitions the array around it.",
        timeComplexity: {
          best: "O(n log n)",
          average: "O(n log n)",
          worst: "O(n²)",
        },
        spaceComplexity: "O(log n)",
        pseudocode: [
          "QUICKSORT(A, p, r)",
          "  if p < r",
          "    q = PARTITION(A, p, r)",
          "    QUICKSORT(A, p, q - 1)",
          "    QUICKSORT(A, q + 1, r)",
        ],
      },
      {
        slug: "partition",
        name: "Partition",
        chapterId: 7,
        description: "Rearranges the subarray A[p..r] in place, returning the index of the pivot element.",
        timeComplexity: {
          best: "O(n)",
          average: "O(n)",
          worst: "O(n)",
        },
        spaceComplexity: "O(1)",
        pseudocode: [
          "PARTITION(A, p, r)",
          "  x = A[r]",
          "  i = p - 1",
          "  for j = p to r - 1",
          "    if A[j] ≤ x",
          "      i = i + 1",
          "      exchange A[i] with A[j]",
          "  exchange A[i + 1] with A[r]",
          "  return i + 1",
        ],
      },
    ],
  },
  {
    id: 22,
    title: "Elementary Graph Algorithms",
    description: "Basic graph traversal and searching",
    algorithms: [
      {
        slug: "bfs",
        name: "Breadth-First Search",
        chapterId: 22,
        description:
          "Explores a graph level by level, visiting all neighbors before moving to the next level. Used for finding shortest paths in unweighted graphs.",
        timeComplexity: {
          best: "O(V + E)",
          average: "O(V + E)",
          worst: "O(V + E)",
        },
        spaceComplexity: "O(V)",
        pseudocode: [
          "BFS(G, s)",
          "  for each vertex u ∈ G.V - {s}",
          "    u.color = WHITE",
          "    u.d = ∞",
          "    u.π = NIL",
          "  s.color = GRAY",
          "  s.d = 0",
          "  s.π = NIL",
          "  Q = ∅",
          "  ENQUEUE(Q, s)",
          "  while Q ≠ ∅",
          "    u = DEQUEUE(Q)",
          "    for each v ∈ G.Adj[u]",
          "      if v.color == WHITE",
          "        v.color = GRAY",
          "        v.d = u.d + 1",
          "        v.π = u",
          "        ENQUEUE(Q, v)",
          "    u.color = BLACK",
        ],
      },
      {
        slug: "dfs",
        name: "Depth-First Search",
        chapterId: 22,
        description:
          "Explores as far as possible along each branch before backtracking. Used for topological sorting, cycle detection, and more.",
        timeComplexity: {
          best: "O(V + E)",
          average: "O(V + E)",
          worst: "O(V + E)",
        },
        spaceComplexity: "O(V)",
        pseudocode: [
          "DFS(G)",
          "  for each vertex u ∈ G.V",
          "    u.color = WHITE",
          "    u.π = NIL",
          "  time = 0",
          "  for each vertex u ∈ G.V",
          "    if u.color == WHITE",
          "      DFS-VISIT(G, u)",
          "",
          "DFS-VISIT(G, u)",
          "  time = time + 1",
          "  u.d = time",
          "  u.color = GRAY",
          "  for each v ∈ G.Adj[u]",
          "    if v.color == WHITE",
          "      v.π = u",
          "      DFS-VISIT(G, v)",
          "  u.color = BLACK",
          "  time = time + 1",
          "  u.f = time",
        ],
      },
    ],
  },
  {
    id: 24,
    title: "Single-Source Shortest Paths",
    description: "Finding shortest paths from a single source",
    algorithms: [
      {
        slug: "dijkstra",
        name: "Dijkstra's Algorithm",
        chapterId: 24,
        description:
          "Finds the shortest paths from a source vertex to all other vertices in a weighted graph with non-negative edge weights.",
        timeComplexity: {
          best: "O((V + E) log V)",
          average: "O((V + E) log V)",
          worst: "O((V + E) log V)",
        },
        spaceComplexity: "O(V)",
        pseudocode: [
          "DIJKSTRA(G, w, s)",
          "  INITIALIZE-SINGLE-SOURCE(G, s)",
          "  S = ∅",
          "  Q = G.V",
          "  while Q ≠ ∅",
          "    u = EXTRACT-MIN(Q)",
          "    S = S ∪ {u}",
          "    for each vertex v ∈ G.Adj[u]",
          "      RELAX(u, v, w)",
        ],
      },
      {
        slug: "bellman-ford",
        name: "Bellman-Ford Algorithm",
        chapterId: 24,
        description:
          "Computes shortest paths from a single source vertex to all other vertices, even with negative edge weights. Can detect negative cycles.",
        timeComplexity: {
          best: "O(VE)",
          average: "O(VE)",
          worst: "O(VE)",
        },
        spaceComplexity: "O(V)",
        pseudocode: [
          "BELLMAN-FORD(G, w, s)",
          "  INITIALIZE-SINGLE-SOURCE(G, s)",
          "  for i = 1 to |G.V| - 1",
          "    for each edge (u, v) ∈ G.E",
          "      RELAX(u, v, w)",
          "  for each edge (u, v) ∈ G.E",
          "    if v.d > u.d + w(u, v)",
          "      return FALSE",
          "  return TRUE",
        ],
      },
    ],
  },
  {
    id: 25,
    title: "All-Pairs Shortest Paths",
    description: "Finding shortest paths between all pairs of vertices",
    algorithms: [
      {
        slug: "floyd-warshall",
        name: "Floyd-Warshall Algorithm",
        chapterId: 25,
        description:
          "Computes shortest paths between all pairs of vertices in a weighted graph. Uses dynamic programming approach.",
        timeComplexity: {
          best: "O(V³)",
          average: "O(V³)",
          worst: "O(V³)",
        },
        spaceComplexity: "O(V²)",
        pseudocode: [
          "FLOYD-WARSHALL(W, n)",
          "  D⁽⁰⁾ = W",
          "  for k = 1 to n",
          "    let D⁽ᵏ⁾ = (d⁽ᵏ⁾ᵢⱼ) be a new n × n matrix",
          "    for i = 1 to n",
          "      for j = 1 to n",
          "        d⁽ᵏ⁾ᵢⱼ = min(d⁽ᵏ⁻¹⁾ᵢⱼ, d⁽ᵏ⁻¹⁾ᵢₖ + d⁽ᵏ⁻¹⁾ₖⱼ)",
          "  return D⁽ⁿ⁾",
        ],
      },
      {
        slug: "johnson",
        name: "Johnson's Algorithm",
        chapterId: 25,
        description:
          "Finds shortest paths between all pairs of vertices using Bellman-Ford and Dijkstra's algorithms. Efficient for sparse graphs.",
        timeComplexity: {
          best: "O(V² log V + VE)",
          average: "O(V² log V + VE)",
          worst: "O(V² log V + VE)",
        },
        spaceComplexity: "O(V²)",
        pseudocode: [
          "JOHNSON(G, w)",
          "  compute G' where G'.V = G.V ∪ {s}",
          "  if BELLMAN-FORD(G', w, s) == FALSE",
          "    print 'negative-weight cycle'",
          "  else",
          "    for each vertex v ∈ G'.V",
          "      h(v) = δ(s, v) from Bellman-Ford",
          "    for each edge (u, v) ∈ G'.E",
          "      ŵ(u, v) = w(u, v) + h(u) - h(v)",
          "    for each vertex u ∈ G.V",
          "      run DIJKSTRA(G, ŵ, u)",
          "      for each vertex v ∈ G.V",
          "        dᵤᵥ = δ̂(u, v) + h(v) - h(u)",
          "    return D",
        ],
      },
    ],
  },
]

export function getChapter(id: number): Chapter | undefined {
  return chapters.find((c) => c.id === id)
}

export function getAlgorithm(slug: string): Algorithm | undefined {
  for (const chapter of chapters) {
    const algorithm = chapter.algorithms.find((a) => a.slug === slug)
    if (algorithm) return algorithm
  }
  return undefined
}

export function getAllAlgorithms(): Algorithm[] {
  return chapters.flatMap((c) => c.algorithms)
}

export function searchAlgorithms(query: string): Algorithm[] {
  const lowerQuery = query.toLowerCase()
  return getAllAlgorithms().filter(
    (a) => a.name.toLowerCase().includes(lowerQuery) || a.description.toLowerCase().includes(lowerQuery),
  )
}
