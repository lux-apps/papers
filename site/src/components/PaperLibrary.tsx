'use client'

import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { PaperConfig } from '@/config/papers'
import { PaperCard } from '@/components/PaperCard'

export function PaperLibrary({ papers }: { papers: readonly PaperConfig[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = useMemo(() => ['All', ...Array.from(new Set(papers.map((paper) => paper.category))).sort()], [papers])
  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return papers.filter((paper) => {
      const categoryMatches = category === 'All' || paper.category === category || paper.tags.includes(category)
      const queryMatches = !needle || [paper.title, paper.subtitle, paper.category, paper.abstract, paper.date, ...paper.tags, ...paper.lps, ...paper.authors].join(' ').toLowerCase().includes(needle)
      return categoryMatches && queryMatches
    })
  }, [papers, query, category])

  return (
    <section>
      <div className="mb-8 grid gap-3 rounded-lg border border-border/60 bg-card p-3 md:grid-cols-[1fr_auto]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <span className="sr-only">Search papers</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles, topics, LP numbers (e.g. LP-0440), and authors" className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/50" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category" className="rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground/50">
          {categories.map((value) => <option key={value}>{value}</option>)}
        </select>
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p>{shown.length} {shown.length === 1 ? 'paper' : 'papers'}</p>
        <div className="flex items-center gap-4">
          <p>{papers.filter((paper) => paper.featured).length} canonical selections</p>
          <a href="/papers.json" className="font-mono text-xs underline-offset-4 transition-colors hover:text-foreground hover:underline">papers.json</a>
        </div>
      </div>
      {shown.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map((paper) => <PaperCard key={paper.id} paper={paper} />)}</div> : <div className="rounded-lg border border-border/60 py-20 text-center text-muted-foreground">No papers match that search.</div>}
    </section>
  )
}
