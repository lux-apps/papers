import type { SiteConfig } from '@/config/papers'

export function Footer({ config }: { config: SiteConfig }) {
  return (
    <footer className="mt-20 border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-8 text-sm text-muted-foreground md:flex-row md:items-center">
        <div>
          <p className="font-medium text-foreground">&copy; {new Date().getFullYear()} {config.fullName}</p>
          <p className="mt-1 font-mono text-xs">Pure-PQ Native Default: ML-KEM-1024 + FIPS 204 ML-DSA-65 · Quasar · ZAP</p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a href={config.proposals} className="transition-colors hover:text-foreground">Lux LPs</a>
          <a href={config.proofs} className="transition-colors hover:text-foreground">Formal Proofs</a>
          <a href="/papers.json" className="font-mono text-xs transition-colors hover:text-foreground">papers.json</a>
          <a href="/llms.txt" className="font-mono text-xs transition-colors hover:text-foreground">llms.txt</a>
          <a href={config.ecosystem.hanzoHips} className="transition-colors hover:text-foreground">Hanzo HIPs</a>
          <a href={config.ecosystem.hanzoPapers} className="transition-colors hover:text-foreground">Hanzo Papers</a>
          <a href={config.ecosystem.zooZips} className="transition-colors hover:text-foreground">Zoo ZIPs</a>
          <a href={config.ecosystem.zooPapers} className="transition-colors hover:text-foreground">Zoo Papers</a>
          <a href={config.website} className="transition-colors hover:text-foreground">Network</a>
          <a href={config.github} className="transition-colors hover:text-foreground">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
