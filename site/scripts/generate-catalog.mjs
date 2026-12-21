import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, openSync, closeSync, readSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'

const siteRoot = resolve(import.meta.dirname, '..')
const repoRoot = resolve(siteRoot, '..')
const publicRoot = join(siteRoot, 'public')
const pdfRoot = join(publicRoot, 'pdfs')
const generatedRoot = join(siteRoot, 'src', 'generated')
const sourceRoot = join(generatedRoot, 'papers.ts')
const SITE_ORIGIN = 'https://papers.lux.network'
const LPS_ORIGIN = 'https://lps.lux.network'
const REPO_URL = 'https://github.com/lux-apps/papers'

const featured = new Map([
  ['lp-stricte2epq/lp-stricte2epq.pdf', {
    rank: 0,
    title: 'LUX_STRICT_E2E_PQ: End-to-End Post-Quantum Architecture',
    subtitle: 'Pure-PQ Native Default — ML-KEM-1024 + FIPS 204 ML-DSA-65 Across Transport, Consensus, and Settlement',
    abstract: 'Normative end-to-end post-quantum architecture for the Lux Network enforcing ML-KEM-1024 key encapsulation and FIPS 204 ML-DSA-65 authentication as the native default across validator links, ZAP RPC, Quasar finality, and bridge settlement, with explicit opt-out required for legacy classical compatibility.',
    tags: ['Post-Quantum', 'ML-KEM-1024', 'ML-DSA-65', 'Strict-PQ'],
    lps: ['LP-0440', 'LP-0120', 'LP-4665', 'LP-4970'],
  }],
  ['module-lwe-2026-assessment/module-lwe-2026-assessment.pdf', {
    rank: 1,
    title: 'Module-LWE Quantum-Algorithm Assessment',
    subtitle: 'ML-KEM, ML-DSA, Pulsar, Corona, and Quasar',
    abstract: 'Lean-checked sampler-rank arithmetic and Theorem C large-modulus applicability, with explicit representation bounds, all-network scope, and deployment assurance limits. Magnetar readiness is not claimed.',
    tags: ['Module-LWE', 'ML-KEM', 'ML-DSA', 'Formal Proofs'],
    lps: ['LP-4400', 'LP-4450', 'LP-4600'],
  }],
  ['lux-quasar-consensus/lux-quasar-consensus.pdf', {
    rank: 2,
    title: 'Quasar: Quantum-Secure Multi-Engine Consensus',
    subtitle: 'Leaderless Metastable Sampling with Triple-Proof Post-Quantum Finality',
    abstract: 'Leaderless Quasar consensus combining metastable sampling with post-quantum threshold attestation across Lux chains, unifying fast probabilistic convergence with durable quantum-resistant finality certificates.',
    tags: ['Consensus', 'Quasar', 'Post-Quantum'],
    lps: ['LP-0110', 'LP-0120', 'LP-0122'],
  }],
  ['lp-020-quasar-consensus/lp-020-quasar-consensus.pdf', {
    rank: 3,
    title: 'Quasar 3.0 Consensus',
    subtitle: 'Three-Lane Post-Quantum Certificates over Lux Chains',
    abstract: 'The consensus and certificate composition architecture that orders and finalizes Lux state across P, Q, Z, A, and B chains with classical fast-path compatibility and strict post-quantum durability.',
    tags: ['Consensus', 'Quasar', 'Post-Quantum'],
    lps: ['LP-0110', 'LP-0122', 'LP-4015'],
  }],
  ['lp-200-zap-stack/lp-200-zap-stack.pdf', {
    rank: 4,
    title: 'The Lux ZAP Stack',
    subtitle: 'A Decomplected Ten-Layer Blockchain Architecture',
    abstract: 'One zero-copy ZAP buffer from network wire to mempool to state to ZapDB storage and encrypted backups, eliminating reflection codecs and re-marshalling across every chain VM.',
    tags: ['ZAP', 'Architecture', 'ZapDB', 'Zero-Copy'],
    lps: ['LP-0200', 'LP-0210', 'LP-0410', 'LP-0440'],
  }],
  ['lux-zap-wire-protocol.pdf', {
    rank: 5,
    title: 'ZAP: Zero-Allocation Binary Wire Protocol',
    subtitle: 'Sub-Microsecond Binary Framing over Pure-PQ mTLS for Consensus Transport',
    abstract: 'Fixed-layout binary wire framing with arena-backed zero-copy parsing and Pure-PQ TLS 1.3 mTLS (ML-KEM-1024 + ML-DSA-65) for consensus messages, block propagation, and Warp relay.',
    tags: ['ZAP', 'Wire Protocol', 'Networking', 'Post-Quantum'],
    lps: ['LP-0210', 'LP-0440', 'LP-10602'],
  }],
  ['lp-202-unified-pq-transport/lp-202-unified-pq-transport.pdf', {
    rank: 6,
    title: 'Unified Post-Quantum Transport for Lux',
    subtitle: 'QUIC-over-ZAP, One Port per Validator with ML-KEM-1024 + ML-DSA-65',
    abstract: 'Consolidating peer-to-peer validator transport onto multiplexed QUIC streams carrying typed ZAP frames over fail-closed Pure-PQ TLS 1.3 mutual authentication.',
    tags: ['Post-Quantum', 'QUIC', 'ZAP', 'Networking'],
    lps: ['LP-0410', 'LP-0440', 'LP-10602'],
  }],
  ['lux-pq-crypto-suite.pdf', {
    rank: 7,
    title: 'Post-Quantum Cryptographic Suite for EVM',
    subtitle: 'ML-KEM, ML-DSA, and SLH-DSA as Native Precompiles',
    abstract: 'Native EVM precompiled contracts and parameter tiers for NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA), enabling quantum-resistant verification directly from smart contracts.',
    tags: ['Post-Quantum', 'ML-KEM', 'ML-DSA', 'SLH-DSA'],
    lps: ['LP-4000', 'LP-4400', 'LP-4500', 'LP-4600'],
  }],
  ['lux-ntt-transform/lux-ntt-transform.pdf', {
    rank: 8,
    title: 'NTT Transform for Post-Quantum EVM Verification',
    subtitle: 'Number Theoretic Transform Precompile with 85% Gas Reduction',
    abstract: 'Hardware-accelerated and precompile-backed Number Theoretic Transform (NTT) for lattice polynomial multiplication in ML-DSA and ML-KEM, reducing on-chain post-quantum verification gas costs by 85%.',
    tags: ['NTT', 'Post-Quantum', 'Execution', 'EVM'],
    lps: ['LP-4076', 'LP-4078'],
  }],
  ['lux-aivm/lux-aivm.pdf', {
    rank: 9,
    title: 'AIVM: Proof of AI',
    subtitle: 'PQ-Rooted Useful-Work Consensus and Omnichain Settlement',
    abstract: 'A-Chain is the sole useful-work mining authority: it admits demand-backed AI jobs, validates deterministic integer execution, consumes the global work nullifier, and finalizes one receipt. Z-Chain compresses those finalized transitions with P3Q, a Plonky3-derived pairing-free STARK/FRI settlement proof, while Lux Quasar supplies post-quantum finality.',
    tags: ['Proof of AI', 'A-Chain', 'P3Q', 'Post-Quantum'],
    lps: ['LP-5000', 'LP-4800', 'LP-5301'],
  }],
  ['lux-achain-attestation/lux-achain-attestation.pdf', {
    rank: 10,
    title: 'A-Chain: Unified TEE Attestation for Decentralized AI',
    subtitle: 'Hardware-Verified Confidential Compute and Model Execution Attestation',
    abstract: 'On-chain remote attestation architecture on A-Chain verifying confidential GPU and CPU TEE measurements, binding model weights and inference outputs to verifiable post-quantum settlement.',
    tags: ['Attestation', 'A-Chain', 'TEE', 'AI'],
    lps: ['LP-5000', 'LP-5310', 'LP-5626'],
  }],
  ['lux-trust-fabric.pdf', {
    rank: 11,
    title: 'Lux Trust Fabric',
    subtitle: 'Open Post-Quantum Attestation, Physical Entropy, and Confidential I/O',
    abstract: 'Hardware-rooted trust fabric unifying post-quantum attestation, auditable physical entropy sources, and confidential I/O channels across validators and edge compute nodes.',
    tags: ['Attestation', 'Post-Quantum', 'Entropy', 'Hardware'],
    lps: ['LP-4050', 'LP-5000', 'LP-5310'],
  }],
  ['lp-219-p3q-framework/lp-219-p3q-framework.pdf', {
    rank: 12,
    title: 'P3Q: Pairing-Free Post-Quantum Proof Aggregation',
    subtitle: 'Unified-Slot STARK/FRI Verifier Dispatch Framework',
    abstract: 'The Lux proof framework for compressing post-quantum verification and settlement into transparent, pairing-free STARK/FRI proofs bound to SHA3 transcripts.',
    tags: ['P3Q', 'STARK', 'FRI', 'Z-Chain'],
    lps: ['LP-4800', 'LP-4810', 'LP-4820'],
  }],
  ['lp-073-pulsar/lp-073-pulsar.pdf', {
    rank: 13,
    title: 'Pulsar',
    subtitle: 'Dynamic Lattice Threshold Signatures (FIPS 204 Byte-Equal)',
    abstract: 'Boundary-cleared Module-LWE threshold ML-DSA-65 signatures with dynamic validator-set lifecycle and activation-gated resharing for Quasar finality.',
    tags: ['Post-Quantum', 'Threshold Signatures', 'Module-LWE', 'ML-DSA-65'],
    lps: ['LP-4450', 'LP-4420'],
  }],
  ['lux-corona-pq/lux-corona-pq.pdf', {
    rank: 14,
    title: 'Corona',
    subtitle: 'Two-Round Module-LWE Threshold Signatures',
    abstract: 'A permissionless lattice-threshold construction with dealerless key generation and dynamic validator-set support.',
    tags: ['Post-Quantum', 'Threshold Signatures', 'Module-LWE'],
    lps: ['LP-4440', 'LP-4900'],
  }],
  ['lux-magnetar-pq/lux-magnetar-pq.pdf', {
    rank: 15,
    title: 'Magnetar',
    subtitle: 'Hash-Based Post-Quantum Signatures for Consensus',
    abstract: 'The FIPS 205 SLH-DSA hash-based leg of the Lux post-quantum certificate family, providing cross-family cryptographic diversity alongside lattice signatures.',
    tags: ['Post-Quantum', 'SLH-DSA', 'Consensus'],
    lps: ['LP-4540', 'LP-4910'],
  }],
  ['lp-217-cert-profile-modes/lp-217-cert-profile-modes.pdf', {
    rank: 16,
    title: 'Cert Profile Modes',
    subtitle: 'Operator-Facing Monotone Post-Quantum Finality Ladder',
    abstract: 'Monotone certificate profile ladder covering pure-PQ (strict-PQ-fast, strict-PQ-strict, strict-PQ-heavy) and explicit legacy opt-out modes over the unchanged QuasarCert wire format.',
    tags: ['Post-Quantum', 'Consensus', 'Cert Profiles'],
    lps: ['LP-4990', 'LP-4900', 'LP-4910'],
  }],
  ['ethos-of-lux.pdf', {
    rank: 17,
    title: 'The Ethos of Lux',
    subtitle: 'Eight Design Principles for the Lux Network',
    abstract: 'The architectural constraints that guide Lux protocol, cryptography, and product decisions.',
    tags: ['Architecture', 'Design Principles'],
    lps: ['LP-0000', 'LP-0004'],
  }],
  ['chain-first-architecture/chain-first-architecture.pdf', {
    rank: 18,
    title: 'Chain-First Architecture',
    subtitle: 'Blockchain as the Source of Truth',
    abstract: 'A state architecture in which signed chain history is authoritative and conventional databases are rebuildable read caches.',
    tags: ['Architecture', 'State Machine', 'Infrastructure'],
    lps: ['LP-0130', 'LP-0400'],
  }],
])

// Canonical 4-digit LP crosswalk for non-featured papers (verified against luxfi/LPs)
const paperLps = new Map([
  ['lp-010-quasar-stm-3/lp-010-quasar-stm-3.pdf', ['LP-0140']],
  ['lp-010-quasar-stm-4/lp-010-quasar-stm-4.pdf', ['LP-0140', 'LP-0145']],
  ['lp-102-encrypted-sqlite-replication/lp-102-encrypted-sqlite-replication.pdf', ['LP-0405']],
  ['lp-187-entropy.pdf', ['LP-4050']],
  ['lp-205-pipelined-quasar/lp-205-pipelined-quasar.pdf', ['LP-0160']],
  ['lp-208-dag-mempool/lp-208-dag-mempool.pdf', ['LP-0300']],
  ['lp-210-block-stm/lp-210-block-stm.pdf', ['LP-0150']],
  ['lp-211-cross-shard-atomic/lp-211-cross-shard-atomic.pdf', ['LP-0170']],
  ['lp-218-zap-p3q-pq-rollup/lp-218-zap-p3q-pq-rollup.pdf', ['LP-0200', 'LP-4800']],
  ['lp-220-p3q-corona/lp-220-p3q-corona.pdf', ['LP-4805', 'LP-4440']],
  ['lp-221-stark-fri-verifier/lp-221-stark-fri-verifier.pdf', ['LP-4820']],
  ['lp-222-p3q-magnetar/lp-222-p3q-magnetar.pdf', ['LP-4805', 'LP-4540']],
  ['lp-223-p3q-pulsar/lp-223-p3q-pulsar.pdf', ['LP-4800', 'LP-4450']],
  ['lp-300-schema-registry/lp-300-schema-registry.pdf', ['LP-0230']],
  ['lp-magnetar-threshold-slhdsa/lp-magnetar-threshold-slhdsa.pdf', ['LP-4540']],
  ['lux-mlkem-formalization/lux-mlkem-formalization.pdf', ['LP-4600', 'LP-4630']],
  ['lux-ntt-simd-implementation/lux-ntt-simd-implementation.pdf', ['LP-4076']],
  ['lux-p3q-precompile/lux-p3q-precompile.pdf', ['LP-4800']],
  ['lux-pq-consensus-benchmarks/lux-pq-consensus-benchmarks.pdf', ['LP-0110', 'LP-4990']],
  ['lux-quasar-benchmarks/lux-quasar-benchmarks.pdf', ['LP-0110']],
  ['lux-quasar-composition/lux-quasar-composition.pdf', ['LP-0122']],
  ['lux-quasar-horizon/lux-quasar-horizon.pdf', ['LP-0115']],
  ['lux-zap-benchmarks/lux-zap-benchmarks.pdf', ['LP-0210']],
  ['lux-warp-messaging/lux-warp-messaging.pdf', ['LP-6602']],
  ['lux-warp-v2/lux-warp-v2.pdf', ['LP-6603']],
  ['lux-crypto-agility.pdf', ['LP-4020']],
  ['lux-nist-mptc-submission/lux-nist-mptc-submission.pdf', ['LP-4790']],
])

const acronyms = new Map([
  ['ai', 'AI'], ['aivm', 'AIVM'], ['amm', 'AMM'], ['api', 'API'], ['bls', 'BLS'],
  ['achain', 'A-Chain'], ['ats', 'ATS'], ['dag', 'DAG'], ['dao', 'DAO'], ['dex', 'DEX'], ['did', 'DID'], ['evm', 'EVM'], ['fhe', 'FHE'],
  ['fpc', 'FPC'], ['fri', 'FRI'], ['gpu', 'GPU'], ['iam', 'IAM'], ['kem', 'KEM'],
  ['hsm', 'HSM'], ['lss', 'LSS'], ['lwe', 'LWE'], ['ml', 'ML'], ['mlkem', 'ML-KEM'], ['mldsa', 'ML-DSA'], ['mpc', 'MPC'], ['mvcc', 'MVCC'], ['ntt', 'NTT'],
  ['p3q', 'P3Q'], ['pq', 'PQ'], ['qkd', 'QKD'], ['rns', 'RNS'], ['slh', 'SLH'],
  ['simd', 'SIMD'], ['sql', 'SQL'], ['stark', 'STARK'], ['tee', 'TEE'], ['tfhe', 'TFHE'], ['tls', 'TLS'], ['tla', 'TLA'], ['ux', 'UX'], ['vfs', 'VFS'], ['vm', 'VM'],
  ['wasm', 'WASM'], ['zchain', 'Z-Chain'], ['zk', 'ZK'], ['zkp', 'ZKP'], ['zap', 'ZAP'],
])

function trackedPdfs() {
  const output = execFileSync('git', ['ls-files', '-z', '*.pdf'], { cwd: repoRoot })
  return output.toString().split('\0').filter(Boolean).filter((path) => !path.startsWith('site/'))
}

function assertValidPdf(absPath, relPath) {
  if (!existsSync(absPath)) {
    throw new Error(`Missing tracked PDF: ${relPath}`)
  }
  const size = statSync(absPath).size
  if (size < 100) {
    throw new Error(`Invalid/empty PDF (${size} bytes): ${relPath}`)
  }
  const buf = Buffer.alloc(5)
  const fd = openSync(absPath, 'r')
  try {
    readSync(fd, buf, 0, 5, 0)
  } finally {
    closeSync(fd)
  }
  if (buf.toString('ascii') !== '%PDF-') {
    throw new Error(`Corrupt PDF header (${buf.toString('ascii')}) for ${relPath}`)
  }
  return size
}

function paperId(path) {
  const withoutExt = path.replace(/\.pdf$/i, '').replace(/\/paper$/i, '')
  return withoutExt.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
}

function titleFor(path) {
  let slug = basename(path, '.pdf')
  if (slug === 'paper') slug = basename(dirname(path))
  return slug
    .replace(/^lux[-_]/, '')
    .replace(/[-_]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((word) => acronyms.get(word.toLowerCase()) || (/^lp\d+$/i.test(word) ? word.toUpperCase().replace(/^LP/, 'LP-') : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ')
    .replace(/\b(\d+) (\d+)\b/g, '$1.$2')
}

function categoryFor(path) {
  const value = path.toLowerCase()
  if (/aivm|p3q|stark|fri|proof|zchain|zkp/.test(value)) return 'Proofs & Settlement'
  if (/consensus|quasar|nova|nebula|photon|wave|flare|prism|ray|field|fpc|mysticeti/.test(value)) return 'Consensus'
  if (/post-quantum|\bpq\b|stricte2epq|corona|pulsar|magnetar|mlkem|mldsa|slhdsa|lattice|crypto|threshold|fhe|tfhe|qkd|encrypted|privacy|entropy|trust-fabric/.test(value)) return 'Post-Quantum & Privacy'
  if (/evm|gpu|ntt|performance|benchmark|block-stm|execution|scaling|zap/.test(value)) return 'Execution & Performance'
  if (/bridge|teleport|warp|omnichain|cross-chain|interchain/.test(value)) return 'Interoperability'
  if (/dex|amm|defi|finance|liquidity|market|credit|lending|custody|securities|asset/.test(value)) return 'Markets & Finance'
  if (/governance|dao|tokenomics|validator|economics/.test(value)) return 'Governance'
  return 'Architecture & Infrastructure'
}

function sourceFor(pdfPath) {
  const folder = join(repoRoot, dirname(pdfPath))
  if (!existsSync(folder)) return undefined
  const preferred = join(folder, `${basename(pdfPath, '.pdf')}.tex`)
  if (existsSync(preferred)) return relative(repoRoot, preferred)
  if (dirname(pdfPath) === '.') return undefined
  const candidates = readdirSync(folder)
    .filter((name) => name.endsWith('.tex'))
    .map((name) => join(folder, name))
  const match = candidates.find((path) => /\\documentclass/.test(readFileSync(path, 'utf8')))
  return match ? relative(repoRoot, match) : undefined
}

function lpUrl(lp) {
  const digits = lp.replace(/^LP-/i, '')
  const padded = digits.length < 4 ? digits.padStart(4, '0') : digits
  return `${LPS_ORIGIN}/docs/lp-${padded}/`
}

function makeBibtex({ id, title, authors, pdfUrl, lps }) {
  const key = `lux_${id.replace(/[^a-z0-9]+/gi, '_')}`
  const safeTitle = title.replace(/[{}]/g, '')
  const note = lps.length ? `\n  note         = {Implements ${lps.join(', ')}},` : ''
  return `@techreport{${key},
  author       = {${authors.join(' and ')}},
  title        = {{${safeTitle}}},
  institution  = {Lux Industries Inc.},
  year         = {2026},
  url          = {${SITE_ORIGIN}${pdfUrl}},${note}
}`
}

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

rmSync(pdfRoot, { recursive: true, force: true })
mkdirSync(pdfRoot, { recursive: true })
mkdirSync(generatedRoot, { recursive: true })

const papers = trackedPdfs().map((path) => {
  const absPath = join(repoRoot, path)
  const pdfBytes = assertValidPdf(absPath, path)
  const id = paperId(path)
  const outputName = `${id}.pdf`
  copyFileSync(absPath, join(pdfRoot, outputName))
  const source = sourceFor(path)
  const detail = featured.get(path)
  const category = categoryFor(path)
  const title = detail?.title || titleFor(path)
  const authors = ['Lux Industries']
  const lps = detail?.lps || paperLps.get(path) || []
  const pdfUrl = `/pdfs/${outputName}`
  const bibtex = makeBibtex({ id, title, authors, pdfUrl, lps })
  return {
    id,
    title,
    subtitle: detail?.subtitle || category,
    category,
    abstract: detail?.abstract || '',
    pdfUrl,
    pdfBytes,
    latexUrl: source ? `${REPO_URL}/blob/main/${source}` : undefined,
    githubUrl: source ? `${REPO_URL}/blob/main/${source}` : REPO_URL,
    authors,
    tags: detail?.tags || [category],
    lps,
    bibtex,
    featured: Boolean(detail),
    rank: detail?.rank ?? 999,
  }
}).sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title))

// Verify every generated paper has a non-empty copied PDF
for (const paper of papers) {
  const dest = join(publicRoot, paper.pdfUrl.replace(/^\//, ''))
  if (!existsSync(dest) || statSync(dest).size !== paper.pdfBytes) {
    throw new Error(`Broken output PDF copy for ${paper.id}`)
  }
}

// 1. Write TypeScript module consumed by Next.js
writeFileSync(
  sourceRoot,
  `// Generated by scripts/generate-catalog.mjs. Do not edit.\nexport const generatedPapers = ${JSON.stringify(papers, null, 2)} as const\n`,
)

// 2. Write canonical machine-readable papers.json
const papersJson = {
  schemaVersion: '1.0',
  ecosystem: 'lux',
  name: 'Lux Network Research Library',
  site: SITE_ORIGIN,
  proposals: LPS_ORIGIN,
  repository: REPO_URL,
  cryptoDefault: {
    kem: 'ML-KEM-1024 (FIPS 203)',
    signature: 'ML-DSA-65 (FIPS 204)',
    consensus: 'Quasar',
    wire: 'ZAP',
    posture: 'Pure-PQ native default (explicit opt-out for legacy classical)',
  },
  ecosystemLinks: {
    lux: { lps: LPS_ORIGIN, papers: SITE_ORIGIN, proofs: 'https://proofs.lux.network', network: 'https://lux.network' },
    hanzo: { hips: 'https://hips.hanzo.ai', papers: 'https://papers.hanzo.ai' },
    zoo: { zips: 'https://zips.zoo.ngo', papers: 'https://papers.zoo.ngo' },
  },
  count: papers.length,
  featuredCount: papers.filter((p) => p.featured).length,
  papers: papers.map(({ rank: _rank, ...paper }) => ({
    ...paper,
    pdfPath: paper.pdfUrl,
    pdfUrl: `${SITE_ORIGIN}${paper.pdfUrl}`,
    lpUrls: paper.lps.map((lp) => lpUrl(lp)),
  })),
}
writeFileSync(join(publicRoot, 'papers.json'), `${JSON.stringify(papersJson, null, 2)}\n`)

// 3. Write sitemap.xml
const sitemapUrls = [
  `${SITE_ORIGIN}/`,
  `${SITE_ORIGIN}/papers.json`,
  `${SITE_ORIGIN}/llms.txt`,
  ...papers.map((paper) => `${SITE_ORIGIN}${paper.pdfUrl}`),
]
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(join(publicRoot, 'sitemap.xml'), sitemapXml)

// 4. Write llms.txt
const featuredPapers = papers.filter((p) => p.featured)
const llmsTxt = `# Lux Network Research Library

> Post-quantum native research archive for Lux Network: ML-KEM-1024 (FIPS 203) + ML-DSA-65 (FIPS 204) Pure-PQ default, Quasar consensus, ZAP zero-copy wire protocol, P3Q pairing-free STARK/FRI proofs, and multi-chain settlement.

## Machine-Readable Endpoints
- Catalog JSON: ${SITE_ORIGIN}/papers.json
- Sitemap XML: ${SITE_ORIGIN}/sitemap.xml
- Source Repository: ${REPO_URL}

## Ecosystem Specifications & Research
- Lux Proposals (LPs): ${LPS_ORIGIN}
- Lux Formal Proofs: https://proofs.lux.network
- Hanzo Improvement Proposals (HIPs): https://hips.hanzo.ai
- Hanzo Research Papers: https://papers.hanzo.ai
- Zoo Improvement Proposals (ZIPs): https://zips.zoo.ngo
- Zoo Research Papers: https://papers.zoo.ngo

## Cryptographic Posture
- Internal transport & mesh default: Pure-PQ TLS 1.3 mTLS with FIPS 203 ML-KEM-1024 and FIPS 204 ML-DSA-65/87 (explicit opt-out required for legacy classical).
- Public browser edge: TLS 1.3 with X25519MLKEM768 (zero P-256, zero TLS 1.2).
- Consensus: Quasar leaderless consensus with Pulsar (threshold ML-DSA-65), Corona (Module-LWE), and Magnetar (SLH-DSA) certificates.
- Wire protocol: ZAP zero-copy binary framing across all chains (primary network IDs: 1 mainnet, 2 testnet, 3 local, 1337 localnet; sovereign L1 networkID == EVM chainID).

## Canonical Papers (${featuredPapers.length} featured / ${papers.length} total)
${featuredPapers.map((p) => `- **${p.title}** — ${p.subtitle}${p.lps.length ? ` [${p.lps.join(', ')}]` : ''}: ${SITE_ORIGIN}${p.pdfUrl}`).join('\n')}
`
writeFileSync(join(publicRoot, 'llms.txt'), llmsTxt)

console.log(`Generated ${papers.length} papers (${featuredPapers.length} featured), verified all PDFs, and wrote papers.json, sitemap.xml, and llms.txt.`)
