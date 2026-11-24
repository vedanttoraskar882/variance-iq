import type { RoadmapPhase } from "../types";

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: "Phase 1",
    title: "Financial Core, Import Management and Shipment-to-Cash",
    timeline: "Months 0–9",
    capabilities: [
      "Governed variance commentary",
      "Trade Operations Ledger",
      "Payment-trigger engine",
      "Estimated and actual landed-cost calculations",
      "Shipment-to-Cash Commitment Graph",
      "13-week and 12-month cash forecasts",
      "Xero and QuickBooks Online connectors",
      "UK import management"
    ]
  },
  {
    phase: "Phase 2",
    title: "Purchasing Intelligence",
    timeline: "Months 9–18",
    capabilities: [
      "AI demand and stock-out forecasting",
      "Container-fill optimisation",
      "Cash-Aware Reorder Engine",
      "Scenario Lab",
      "Forecast-to-actual variance attribution",
      "Trade document matching beta",
      "Sage and inventory integrations"
    ]
  },
  {
    phase: "Phase 3",
    title: "Advanced AI and Export",
    timeline: "Months 18–30",
    capabilities: [
      "AI Financial Planning Copilot",
      "Probabilistic lead-time and cash-date bands",
      "Full export management",
      "Foreign-exchange exposure information",
      "Accountancy practice dashboard",
      "UK CBAM cost modelling"
    ]
  },
  {
    phase: "Phase 4",
    title: "International Scale",
    timeline: "Months 30+",
    capabilities: [
      "Ireland, Australia and New Zealand pilot opportunities",
      "Multi-jurisdiction duty and VAT modelling",
      "Potential partner APIs",
      "Anonymised benchmark data products",
      "Potential logistics and finance partnerships, subject to relevant regulatory advice"
    ]
  }
];
