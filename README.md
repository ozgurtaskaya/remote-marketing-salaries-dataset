---
license: cc-by-4.0
pretty_name: Remote Marketing Salaries & MarTech Pay Premium Dataset
language:
  - en
tags:
  - salaries
  - compensation
  - marketing
  - remote-work
  - martech
  - labor-market
  - europe
  - united-states
  - ats-data
  - hiring-index
size_categories:
  - n<1K
task_categories:
  - tabular-regression
  - question-answering
source_datasets:
  - original
configs:
  - config_name: salaries
    default: true
    data_files:
      - split: train
        path: data/salaries.csv
  - config_name: martech_salary_premium
    data_files:
      - split: train
        path: data/martech_salary_premium.csv
  - config_name: hiring_index
    data_files:
      - split: train
        path: data/hiring_index_2027_01.csv
---

# Remote Marketing Salaries & MarTech Pay Premium Dataset (CC BY 4.0)

[![Live US Median](https://remotemarketer.com/badge/salary/all.svg)](https://remotemarketer.com/salaries)
[![Live Europe Median](https://remotemarketer.com/badge/salary/europe.svg)](https://remotemarketer.com/salaries/europe)
[![MarTech Salary Premium](https://remotemarketer.com/badge/salary/martech-premium.svg)](https://remotemarketer.com/tools/salary-premium)
[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

An open, weekly-refreshed dataset of **employer-verified remote marketing base salary benchmarks**, **US vs. European native-currency pay bands (`USD`, `EUR`, `GBP`, `CAD`, `SEK`)**, **MarTech stack salary premiums**, and **monthly Remote Marketing Hiring Index** snapshots published by **[RemoteMarketer](https://remotemarketer.com/)**.

Every record is aggregated directly from verified official employer Applicant Tracking System (ATS) feeds (**Greenhouse, Ashby, Lever, Lever EU, Workable, Recruitee, SmartRecruiters, Personio, Teamtailor, Rippling, and Pinpoint**) — never self-reported surveys, scraped aggregators, or synthetic FX conversions.

## Live Market Snapshot

<!-- LIVE_STATS_START -->
- **Last Updated:** `2026-12-31`
- **Active Verified Openings:** **701** across **401** official employer ATS boards
- **Disclosed Salary Bands:** **259** active (37% pay transparency rate) + 180-day verified historical pool
- **US / USD Overall Median Base Range:** **$133,000 – $170,000** (midpoint **$155,000/yr**, n = 224)
- **Europe Native EUR Median Base Range:** **€70,000 – €94,003** (midpoint **€75,000/yr**, 121 live European roles)
- **United Kingdom Native GBP Median:** **£77,171 – £105,000** (74 live roles)
- **Germany Native EUR Median:** **€70,000 – €80,000** (53 live roles)
### Top-Paying Remote Marketing Titles (USD Median)
| Job Title | Open Roles | Verified Bands | Median Base Range | Midpoint |
| --- | ---: | ---: | --- | ---: |
| [Director of Product Marketing](https://remotemarketer.com/salaries/director-of-product-marketing) | 8 | 4 | $186,450 – $261,500 | $225,925 |
| [Head of Growth Marketing](https://remotemarketer.com/salaries/head-of-growth) | 12 | 5 | $185,000 – $256,000 | $220,500 |
| [VP & Head of Marketing](https://remotemarketer.com/salaries/vp-head-of-marketing) | 47 | 12 | $200,000 – $237,000 | $215,000 |
| [Senior Product Marketing Manager](https://remotemarketer.com/salaries/senior-product-marketing-manager) | 62 | 35 | $173,250 – $225,250 | $200,750 |
| [Technical & Developer Marketing Manager](https://remotemarketer.com/salaries/technical-marketing-manager) | 6 | 4 | $150,829 – $222,200 | $186,122 |
| [Director of Marketing](https://remotemarketer.com/salaries/director-of-marketing) | 89 | 40 | $163,000 – $190,000 | $177,500 |
| [Growth Marketing Manager](https://remotemarketer.com/salaries/growth-marketing-manager) | 37 | 15 | $155,000 – $200,000 | $176,000 |
| [Product Marketing Manager](https://remotemarketer.com/salaries/product-marketing-manager) | 104 | 60 | $154,500 – $205,000 | $175,502 |
### MarTech Stack Salary Premium Index (USD Median)
| Platform / Tool | Active Roles | USD Bands | Median Midpoint | vs. Hands-on Baseline |
| --- | ---: | ---: | ---: | ---: |
| [Snowflake](https://remotemarketer.com/tools/snowflake) | 5 | 3 | $155,400 | +16.8% |
| [SQL](https://remotemarketer.com/tools/sql) | 16 | 8 | $152,588 | +14.7% |
| [Gong](https://remotemarketer.com/tools/gong) | 3 | 3 | $151,425 | +13.9% |
| [HubSpot](https://remotemarketer.com/tools/hubspot) | 80 | 35 | $150,000 | +12.8% |
| [Marketo](https://remotemarketer.com/tools/marketo) | 35 | 12 | $150,000 | +12.8% |
| [Salesforce](https://remotemarketer.com/tools/salesforce) | 84 | 35 | $145,000 | +9% |
| [Figma](https://remotemarketer.com/tools/figma) | 14 | 8 | $140,000 | +5.3% |
| [Pardot](https://remotemarketer.com/tools/pardot) | 11 | 6 | $127,815 | -3.9% |
<!-- LIVE_STATS_END -->

## Files Included

| File | Description | Live Source Endpoint |
| --- | --- | --- |
| `data/salaries.csv` | Flat table of native-currency salary benchmarks (`p10`, `p25`, `median_min`, `median_mid`, `median_max`, `p75`, `p90`) across regions, countries, 40+ job titles, specialties, and seniority levels | https://remotemarketer.com/api/salaries.csv |
| `data/salaries.json` | Full structured JSON salary benchmark snapshot including employer counts and regional currency breakdowns | https://remotemarketer.com/api/salaries |
| `data/martech_salary_premium.csv` | Live & 180-day verified USD base salary medians per marketing tool (`HubSpot`, `Salesforce`, `Marketo`, `Figma`, `SQL`, `Google Analytics`, etc.) vs. overall remote marketing median | https://remotemarketer.com/api/tools/salary-premium.csv |
| `data/martech_salary_premium.json` | Structured JSON for the MarTech Stack Salary Premium Index | https://remotemarketer.com/api/tools/salary-premium |
| `data/hiring_index_2027_01.csv` | January 2027 Remote Marketing Hiring Index breakdown by specialty, seniority, country, and MarTech stack | https://remotemarketer.com/api/reports/2027-01.csv |
| `data/hiring_index_2026_12.csv` | December 2026 Remote Marketing Hiring Index archive snapshot | https://remotemarketer.com/api/reports/2026-12.csv |
| `data/reports_index.json` | Index of all published monthly Remote Marketing Hiring Index reports | https://remotemarketer.com/api/reports |
| `datapackage.json` | Frictionless Data Package schema descriptor | — |

## Quickstart

### Python (`pandas`)
```python
import pandas as pd

salaries = pd.read_csv("https://remotemarketer.com/api/salaries.csv")
martech = pd.read_csv("https://remotemarketer.com/api/tools/salary-premium.csv")

# Filter European native EUR benchmarks
eu = salaries[(salaries["scope"] == "region") & (salaries["currency"] == "EUR")]
print(eu[["label", "open_roles", "pay_bands", "median_min", "median_mid", "median_max"]])
```

### Live AI / Agent Access via Public MCP Server (No API Key)
RemoteMarketer exposes a free, public, read-only **Model Context Protocol (MCP)** server (Streamable HTTP JSON-RPC 2.0) and an **OpenAPI 3.1** specification:

- **MCP Endpoint:** `https://remotemarketer.com/mcp`
- **MCP Server Card:** https://remotemarketer.com/.well-known/mcp/server-card.json
- **OpenAPI 3.1 Spec:** https://remotemarketer.com/openapi.json
- **LLMs Discovery Index:** https://remotemarketer.com/llms.txt

```json
{
  "mcpServers": {
    "remotemarketer": {
      "url": "https://remotemarketer.com/mcp"
    }
  }
}
```

## Explore Interactive Benchmarks & Tools

- [Live Remote Marketing Salaries Hub](https://remotemarketer.com/salaries)
- [European Remote Marketing Salaries (`EUR` / `GBP` / `SEK`)](https://remotemarketer.com/salaries/europe)
- [MarTech Stack Salary Premium Explorer](https://remotemarketer.com/tools/salary-premium)
- [Remote Offer & Europe-vs-US Salary Evaluator](https://remotemarketer.com/salaries/compare)
- [Monthly Remote Marketing Hiring Index](https://remotemarketer.com/reports)
- [Methodology & Employer Verification Standards](https://remotemarketer.com/how-it-works)

## Methodology & Data Integrity

1. **Official Employer ATS Sources Only:** Data is ingested directly from employer-hosted ATS APIs (`Greenhouse`, `Ashby`, `Lever`, `Lever EU`, `Workable`, `Recruitee`, `SmartRecruiters`, `Personio`, `Teamtailor`, `Rippling`, `Pinpoint`).
2. **Strict Native Currencies:** `USD`, `EUR`, `GBP`, `CAD`, and `SEK` salary bands are kept strictly in their employer-stated native currency — never converted across currencies using synthetic exchange rates.
3. **180-Day Historical Pooling:** Title-level, regional, and MarTech salary distributions pool active openings with verified salary bands posted within the trailing 180 days to prevent small-sample volatility.
4. **Anonymized & Aggregated:** This dataset contains only aggregated market benchmarks and public employer-level statistics; no candidate or personal data is included.

## License & Citation

This dataset is released under **[Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)**.

When citing or reusing this dataset in research, journalism, newsletters, or AI applications, please attribute:

> Source: **RemoteMarketer Live Remote Marketing Salary Benchmarks** (https://remotemarketer.com/salaries), CC BY 4.0.
