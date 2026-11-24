# Fincelora — From Shipment to Cash

> Premium, modern, responsive, frontend-only B2B FinTech SaaS landing page for **Fincelora**, a proposed AI-powered financial intelligence platform for UK SMEs engaged in international trade.

---

## Overview

Fincelora connects accounting data, purchase orders, supplier payment milestones, ocean freight tracking, landed costs, and 13-week cash-flow forecasts under a unified **Trade Operations Ledger** and the proprietary **S2C (Shipment-to-Cash) Method**.

This repository is a presentation and early-stage product marketing website with interactive illustrative previews, simulated scenario modeling, and pilot enquiry submission.

---

## Planned Architecture & Modules

Fincelora is structured into **9 interconnected platform modules**:

1. **Variance Intelligence & Governed Commentary** (Phase 1)
2. **Trade Operations Ledger (Import & Export Management)** (Phase 1 / Phase 3)
3. **Landed Cost & Trade Profitability** (Phase 1)
4. **Rolling Cash-Flow Forecasting** (Phase 1 / Phase 3)
5. **Shipment-to-Cash Intelligence** (*Core Platform Innovation*) (Phase 1)
6. **AI Inventory & Purchasing Forecasts** (Phase 2)
7. **Cash-Aware Purchasing & Scenario Lab** (Phase 2)
8. **Trade Document & Payment Reconciliation** (Phase 2)
9. **AI Financial Planning Copilot** (*Advisory only*) (Phase 3)

---

## Key Features & Interactive Simulations

- **Illustrative Platform Preview**: Real-time simulation of a rolling 13-week cash-flow forecast, container milestone tracking, cash-headroom warning alerts, and SKU landed costs.
- **Interactive Shipment Delay Simulation**: Toggle a +21 day shipment delay to visually inspect automated recalculations of customs duties, VAT disbursements, warehouse booking, and inventory stock-out risks.
- **Cash-Aware Purchasing Decision Engine**: Dynamic scenario evaluation showcasing **GO**, **ADJUST**, and **FUNDING GAP** outcomes.
- **Pilot Enquiry Modal (`localStorage`)**:
  - Uses browser `localStorage` key `fincelora_pilot_submissions` (with backward-compatible data migration from `varianceiq_pilot_submissions`).
  - Enforces mandatory validation on Full Name, Phone Number (7–15 digits), Email Address, Organisation Name, and explicit user consent.
  - Automatically records ISO 8601 submission timestamps.
  - Appends every new submission while preserving previous records.
- **Governance & Legal Transparency**: Dedicated informational modals for Privacy Notice and Website Terms of Use.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS (Enterprise FinTech Deep Navy & Teal palette)
- **Icons**: Lucide React
- **Typography**: Inter & Manrope
- **Language**: British English throughout
- **Currency**: GBP (£) for all commercial plans

---

## Proposed Pricing Tiers

| Plan | Price (per entity/mo) | Key Inclusions |
| :--- | :--- | :--- |
| **Insight** | **£149** | Governed variance commentary, 13-week & 12-month direct cash forecasts, Xero & QBO connectors. |
| **Trade** (*Core Trade Intelligence*) | **£349** | Everything in Insight + Trade Operations Ledger, Landed Cost, Trade Profitability, Shipment-to-Cash Intelligence. |
| **Trade Pro** | **£649** | Everything in Trade + AI Inventory Forecasts, Cash-Aware Reorder Engine, Scenario Lab, Document Matching, AI Planning Copilot. |
| **Practice / Enterprise** | **Custom Pricing** | Dedicated onboarding, practice dashboard, white-label packs, multi-entity consolidation. |

* **One-Time Onboarding Fee**: £750–£2,500 (2 to 4 weeks typical duration).
* **Additional Document Processing**: Usage-based add-on for high AI document-processing volumes.

---

## Getting Started

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

The compiled output is located in the `dist/` directory.

---

## Disclaimer

Fincelora is a development-stage financial technology concept with a phased product development roadmap. Dashboards, charts, forecasts, and milestone graphics are illustrative platform previews using simulated data. Content is informational and does not constitute accounting, financial, legal, or tax advice.
