import { generatedPapers } from '@/generated/papers'

export interface PaperConfig {
  id: string
  title: string
  subtitle: string
  category: string
  abstract: string
  pdfUrl: string
  pdfBytes: number
  latexUrl?: string
  githubUrl: string
  authors: readonly string[]
  date: string
  year: number
  revised?: string
  dateSource: string
  tags: readonly string[]
  lps: readonly string[]
  bibtex: string
  featured?: boolean
}

export interface SiteConfig {
  name: string
  fullName: string
  description: string
  website: string
  proposals: string
  proofs: string
  github: string
  ecosystem: {
    hanzoHips: string
    hanzoPapers: string
    zooZips: string
    zooPapers: string
  }
  papers: readonly PaperConfig[]
}

export function lpHref(lp: string): string {
  const digits = lp.replace(/^LP-/i, '')
  const padded = digits.length < 4 ? digits.padStart(4, '0') : digits
  return `https://lps.lux.network/docs/lp-${padded}/`
}

export const siteConfig: SiteConfig = {
  name: 'Lux Network',
  fullName: 'Lux Industries',
  description: 'Pure post-quantum native research archive (ML-KEM-1024 + FIPS 204 ML-DSA-65), Quasar consensus, ZAP wire protocol, verifiable computation, and multi-chain settlement.',
  website: 'https://lux.network',
  proposals: 'https://lps.lux.network',
  proofs: 'https://proofs.lux.network',
  github: 'https://github.com/lux-apps/papers',
  ecosystem: {
    hanzoHips: 'https://hips.hanzo.ai',
    hanzoPapers: 'https://papers.hanzo.ai',
    zooZips: 'https://zips.zoo.ngo',
    zooPapers: 'https://papers.zoo.ngo',
  },
  papers: generatedPapers,
}
