import type { UseCase } from "../types";

export const USE_CASES: UseCase[] = [
  {
    id: "recurring-containers",
    title: "Recurring Container Programme",
    tag: "Working-Capital Planning",
    scenario: "A UK home-furnishings importer receives three 40HC containers per month from two overseas suppliers, using 30% deposit and 70% balance-against-bill-of-lading terms.",
    varianceSupport: "Model recurring supplier commitments, shipment milestones, freight, duty and VAT payments within the cash forecast, alongside payroll and other operating expenses."
  },
  {
    id: "shipment-delay",
    title: "Three-Week Shipment Delay",
    tag: "Risk Recalculation",
    scenario: "A container is delayed by three weeks before a major sales period.",
    varianceSupport: "Recalculate affected payment dates, stock availability and expected sales, while highlighting potential stock-out risks and future cash-flow changes."
  },
  {
    id: "pre-season-po",
    title: "Large Pre-Season Purchase Order",
    tag: "Cash-Aware Purchasing",
    scenario: "A distributor wants to increase its planned order from three containers to five before peak season.",
    varianceSupport: "Evaluate the additional supplier commitments against future business cash requirements, identifying whether the order should proceed, be adjusted or may require additional funding."
  },
  {
    id: "fx-freight-shock",
    title: "Exchange-Rate and Freight Shock",
    tag: "Margin & Landed-Cost Analysis",
    scenario: "Sterling weakens against the US dollar while international freight charges increase.",
    varianceSupport: "Recalculate estimated landed costs, assess potential SKU-level margin changes and highlight affected product lines."
  },
  {
    id: "cash-variance",
    title: "Unexpected Month-End Cash Variance",
    tag: "Governed Variance Commentary",
    scenario: "Actual month-end cash is materially below the previous forecast.",
    varianceSupport: "Identify potential causes such as early supplier payments, unexpected demurrage, exchange-rate movements and delayed customer collections. Generate traceable explanatory commentary for authorised human review."
  }
];
