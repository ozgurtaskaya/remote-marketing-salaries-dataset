#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dataDir = join(root, 'data')
mkdirSync(dataDir, { recursive: true })

const BASE = process.env.RM_ORIGIN || 'https://remotemarketer.com'

async function fetchText(path) {
  const res = await fetch(BASE + path, {
    headers: { 'user-agent': 'RemoteMarketer-OpenData-Sync/1.0 (+https://remotemarketer.com/salaries)' },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${BASE + path}`)
  return res.text()
}

const fmtUsd = (n) => (Number.isFinite(n) ? '$' + Math.round(n).toLocaleString('en-US') : '—')
const fmtCur = (n, cur) => {
  if (!Number.isFinite(n)) return '—'
  const sym = { USD: '$', EUR: '€', GBP: '£', CAD: 'CA$', SEK: 'SEK ' }[cur] || cur + ' '
  return sym + Math.round(n).toLocaleString('en-US')
}

async function main() {
  const [salCsv, salJsonText, premCsv, premJsonText, reportsIndexText] = await Promise.all([
    fetchText('/api/salaries.csv'),
    fetchText('/api/salaries'),
    fetchText('/api/tools/salary-premium.csv'),
    fetchText('/api/tools/salary-premium'),
    fetchText('/api/reports'),
  ])

  const salJson = JSON.parse(salJsonText)
  const premJson = JSON.parse(premJsonText)
  const reportsIndex = JSON.parse(reportsIndexText)

  writeFileSync(join(dataDir, 'salaries.csv'), salCsv)
  writeFileSync(join(dataDir, 'salaries.json'), JSON.stringify(salJson, null, 2) + '\n')
  writeFileSync(join(dataDir, 'martech_salary_premium.csv'), premCsv)
  writeFileSync(join(dataDir, 'martech_salary_premium.json'), JSON.stringify(premJson, null, 2) + '\n')
  writeFileSync(join(dataDir, 'reports_index.json'), JSON.stringify(reportsIndex, null, 2) + '\n')

  for (const r of reportsIndex.reports || []) {
    const csv = await fetchText(`/api/reports/${r.slug}.csv`)
    const fileSlug = r.slug.replace(/[^a-z0-9]+/gi, '_')
    writeFileSync(join(dataDir, `hiring_index_${fileSlug}.csv`), csv)
  }

  const eu = (salJson.byRegion || []).find((r) => r.slug === 'europe')
  const uk = (salJson.byRegion || []).find((r) => r.slug === 'united-kingdom')
  const de = (salJson.byRegion || []).find((r) => r.slug === 'germany')

  const topRoles = (salJson.byRole || [])
    .filter((r) => r.medianMid)
    .sort((a, b) => b.medianMid - a.medianMid)
    .slice(0, 8)
    .map(
      (r) =>
        `| [${r.title || r.shortName}](${r.url}) | ${r.roleCount} | ${r.totalSalarySamples} | ${fmtUsd(r.medianMin)} – ${fmtUsd(r.medianMax)} | ${fmtUsd(r.medianMid)} |`,
    )
    .join('\n')

  const topTools = (premJson.tools || [])
    .slice(0, 8)
    .map(
      (t) =>
        `| [${t.name}](${t.url}) | ${t.activeRoles} | ${t.usdCount} | ${fmtUsd(t.medianMid)} | ${t.deltaPct >= 0 ? '+' : ''}${t.deltaPct}% |`,
    )
    .join('\n')

  const summaryBlock = [
    `<!-- LIVE_STATS_START -->`,
    `- **Last Updated:** \`${salJson.updatedAt}\``,
    `- **Active Verified Openings:** **${salJson.summary.totalOpenings}** across **${salJson.summary.totalEmployers}** official employer ATS boards`,
    `- **Disclosed Salary Bands:** **${salJson.summary.totalWithPay}** active (${salJson.summary.payPct}% pay transparency rate) + 180-day verified historical pool`,
    `- **US / USD Overall Median Base Range:** **${fmtUsd(salJson.summary.medianMin)} – ${fmtUsd(salJson.summary.medianMax)}** (midpoint **${fmtUsd(salJson.summary.medianMid)}/yr**, n = ${salJson.summary.usdSampleCount})`,
    eu?.primary
      ? `- **Europe Native EUR Median Base Range:** **${fmtCur(eu.primary.medianMin, 'EUR')} – ${fmtCur(eu.primary.medianMax, 'EUR')}** (midpoint **${fmtCur(eu.primary.medianMid, 'EUR')}/yr**, ${eu.liveRoleCount} live European roles)`
      : '',
    uk?.primary
      ? `- **United Kingdom Native GBP Median:** **${fmtCur(uk.primary.medianMin, 'GBP')} – ${fmtCur(uk.primary.medianMax, 'GBP')}** (${uk.liveRoleCount} live roles)`
      : '',
    de?.primary
      ? `- **Germany Native EUR Median:** **${fmtCur(de.primary.medianMin, 'EUR')} – ${fmtCur(de.primary.medianMax, 'EUR')}** (${de.liveRoleCount} live roles)`
      : '',
    '',
    '### Top-Paying Remote Marketing Titles (USD Median)',
    '',
    '| Job Title | Open Roles | Verified Bands | Median Base Range | Midpoint |',
    '| --- | ---: | ---: | --- | ---: |',
    topRoles,
    '',
    '### MarTech Stack Salary Premium Index (USD Median)',
    '',
    '| Platform / Tool | Active Roles | USD Bands | Median Midpoint | vs. Hands-on Baseline |',
    '| --- | ---: | ---: | ---: | ---: |',
    topTools,
    `<!-- LIVE_STATS_END -->`,
  ]
    .filter(Boolean)
    .join('\n')

  const readmePath = join(root, 'README.md')
  const readme = readFileSync(readmePath, 'utf8')
  const nextReadme = readme.replace(/<!-- LIVE_STATS_START -->[\s\S]*?<!-- LIVE_STATS_END -->/, summaryBlock)
  writeFileSync(readmePath, nextReadme)

  writeFileSync(
    join(dataDir, 'metadata.json'),
    JSON.stringify(
      {
        updatedAt: salJson.updatedAt,
        source: BASE,
        license: 'CC-BY-4.0',
        totalOpenings: salJson.summary.totalOpenings,
        totalEmployers: salJson.summary.totalEmployers,
        totalWithPay: salJson.summary.totalWithPay,
        usdMedianMid: salJson.summary.medianMid,
        europeEurMedianMid: eu?.primary?.medianMid ?? null,
        rankedTools: (premJson.tools || []).length,
        salaryCsvRows: salCsv.trim().split('\n').length - 1,
        martechCsvRows: premCsv.trim().split('\n').length - 1,
      },
      null,
      2,
    ) + '\n',
  )

  console.log('Synced dataset successfully:', salJson.updatedAt, 'rows:', salCsv.trim().split('\n').length - 1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
