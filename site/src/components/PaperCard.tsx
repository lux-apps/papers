'use client'

import { Check, Copy, FileText, Star } from 'lucide-react'
import { useState } from 'react'
import { lpHref, type PaperConfig } from '@/config/papers'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export function PaperCard({ paper }: { paper: PaperConfig }) {
  const [copied, setCopied] = useState(false)

  async function copyBibtex() {
    try {
      await navigator.clipboard.writeText(paper.bibtex)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      const el = document.createElement('textarea')
      el.value = paper.bibtex
      el.setAttribute('readonly', '')
      el.style.position = 'absolute'
      el.style.left = '-9999px'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <article className="group flex h-full flex-col rounded-lg border border-border/60 bg-card p-5 transition-colors hover:border-foreground/30">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">{paper.category}</span>
        {paper.featured ? <Star className="h-4 w-4 shrink-0 fill-current text-foreground" aria-label="Featured paper" /> : <FileText className="h-4 w-4 shrink-0 text-muted-foreground/50" />}
      </div>
      <h2 className="mb-1 text-base font-semibold leading-snug">{paper.title}</h2>
      <h3 className="mb-3 text-sm leading-snug text-muted-foreground">{paper.subtitle}</h3>
      {paper.abstract ? <p className="mb-4 line-clamp-4 text-sm leading-relaxed text-muted-foreground/85">{paper.abstract}</p> : null}
      <p className="mb-3 mt-auto text-xs text-muted-foreground">
        {paper.authors.join(' · ')} · <time dateTime={paper.date}>{paper.date}</time>
      </p>
      {paper.lps.length > 0 ? (
        <div className="mb-3 flex flex-wrap gap-1.5" aria-label="Related Lux Proposals">
          {paper.lps.map((lp) => (
            <a
              key={lp}
              href={lpHref(lp)}
              target="_blank"
              rel="noreferrer"
              className="rounded border border-foreground/25 bg-background px-2 py-0.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              {lp}
            </a>
          ))}
        </div>
      ) : null}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {paper.tags.slice(0, 4).map((tag) => <span key={tag} className="rounded bg-accent px-2 py-0.5 font-mono text-[11px] text-accent-foreground">{tag}</span>)}
      </div>
      <div className="flex gap-2 border-t border-border/40 pt-3">
        <a href={`${basePath}${paper.pdfUrl}`} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background transition-opacity hover:opacity-85">
          <FileText className="h-3.5 w-3.5" /> PDF
        </a>
        <button
          type="button"
          onClick={copyBibtex}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          title="Copy BibTeX citation"
          aria-label={`Copy BibTeX citation for ${paper.title}`}
        >
          {copied ? <Check className="h-3.5 w-3.5 text-foreground" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'BibTeX'}
        </button>
        <a href={paper.githubUrl} target="_blank" rel="noreferrer" className="rounded-md border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground">Source</a>
      </div>
    </article>
  )
}
