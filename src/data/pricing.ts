import type { PricingPlan } from "../types";

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "insight",
    name: "Insight",
    price: "£149",
    billing: "Per entity / month",
    targetAudience: "SMEs requiring governed financial reporting and cash-flow forecasting.",
    features: [
      "Governed financial variance commentary",
      "13-week cash-flow forecasting",
      "12-month cash-flow forecasting",
      "Xero connector",
      "QuickBooks Online connector"
    ],
    ctaText: "Request a Pilot"
  },
  {
    id: "trade",
    name: "Trade",
    price: "£349",
    billing: "Per entity / month",
    targetAudience: "Recurring importers and exporters requiring integrated trade and financial intelligence.",
    highlight: true,
    badge: "Core Trade Intelligence",
    features: [
      "Everything in Insight",
      "Trade Operations Ledger",
      "Landed-cost calculation",
      "Trade profitability analysis",
      "Shipment-to-Cash Intelligence",
      "Payment-trigger engine"
    ],
    ctaText: "Request a Pilot"
  },
  {
    id: "trade-pro",
    name: "Trade Pro",
    price: "£649",
    billing: "Per entity / month",
    targetAudience: "Importers with active purchasing requirements and working-capital funding decisions.",
    features: [
      "Everything in Trade",
      "AI inventory and purchasing forecasts",
      "Cash-Aware Reorder Engine",
      "Scenario Lab",
      "Trade document matching",
      "AI Financial Planning Copilot"
    ],
    ctaText: "Request a Pilot"
  },
  {
    id: "practice-enterprise",
    name: "Practice / Enterprise",
    price: "Custom Pricing",
    billing: "Tailored to organisation",
    targetAudience: "Accountancy practices and multi-entity trading groups.",
    features: [
      "Practice dashboard",
      "White-label reporting packs",
      "Additional connectors",
      "Dedicated onboarding"
    ],
    ctaText: "Contact Us"
  }
];

export interface ComparisonFeature {
  name: string;
  insight: boolean;
  trade: boolean;
  tradePro: boolean;
}

export const COMPARISON_FEATURES: ComparisonFeature[] = [
  { name: "Governed Variance Commentary", insight: true, trade: true, tradePro: true },
  { name: "13-Week Cash-Flow Forecasting", insight: true, trade: true, tradePro: true },
  { name: "12-Month Cash-Flow Forecasting", insight: true, trade: true, tradePro: true },
  { name: "Xero / QuickBooks Online Connectors", insight: true, trade: true, tradePro: true },
  { name: "Trade Operations Ledger", insight: false, trade: true, tradePro: true },
  { name: "Landed-Cost Calculation", insight: false, trade: true, tradePro: true },
  { name: "Shipment-to-Cash Intelligence", insight: false, trade: true, tradePro: true },
  { name: "Payment-Trigger Engine", insight: false, trade: true, tradePro: true },
  { name: "AI Purchasing Forecasts", insight: false, trade: false, tradePro: true },
  { name: "Cash-Aware Reorder Engine", insight: false, trade: false, tradePro: true },
  { name: "Scenario Lab", insight: false, trade: false, tradePro: true },
  { name: "Trade Document Matching", insight: false, trade: false, tradePro: true },
  { name: "AI Financial Planning Copilot", insight: false, trade: false, tradePro: true },
];

export const ONBOARDING_INFO = {
  feeRange: "£750–£2,500",
  type: "One-time onboarding fee",
  duration: "Two to four weeks for a typical SME",
  inclusions: [
    "Chart-of-accounts mapping",
    "Supplier payment-term configuration",
    "Shipping-lane setup",
    "Historical data loading",
    "Open purchase-order setup"
  ],
  additionalUsage: "Usage-based add-on for higher AI document-processing volumes.",
  disclaimer: "All pricing is indicative and subject to commercial validation with design partners. Feature availability will follow the phased product development roadmap."
};
