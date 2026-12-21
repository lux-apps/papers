import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { PaperLibrary } from '@/components/PaperLibrary'
import { siteConfig } from '@/config/papers'

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header config={siteConfig} />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-16">
          <p className="mb-3 font-mono text-sm text-muted-foreground">
            {siteConfig.papers.length} published papers · ML-KEM-1024 + FIPS 204 ML-DSA-65 · Quasar · ZAP
          </p>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Lux Network
            <span className="mt-1 block text-2xl font-normal text-muted-foreground md:text-3xl">Research Library</span>
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{siteConfig.description}</p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-mono">
            <a href={siteConfig.proposals} className="rounded-md border border-border px-3 py-1.5 text-foreground transition-colors hover:border-foreground/50 hover:bg-accent">
              lps.lux.network
            </a>
            <a href="/papers.json" className="rounded-md border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground">
              /papers.json
            </a>
            <a href="/llms.txt" className="rounded-md border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground">
              /llms.txt
            </a>
            <a href={siteConfig.ecosystem.hanzoPapers} className="rounded-md border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground">
              papers.hanzo.ai
            </a>
            <a href={siteConfig.ecosystem.zooPapers} className="rounded-md border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:border-foreground/50 hover:text-foreground">
              papers.zoo.ngo
            </a>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-20"><PaperLibrary papers={siteConfig.papers} /></div>
      </main>
      <Footer config={siteConfig} />
    </div>
  )
}
