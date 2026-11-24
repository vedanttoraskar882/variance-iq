import type { S2CComponent, Milestone } from "../types";

export const S2C_COMPONENTS: S2CComponent[] = [
  {
    id: "commitment-graph",
    number: "01",
    title: "Shipment-to-Cash Commitment Graph",
    description: "Represents each purchase order and shipment as a connected graph of operational milestones and financial events.",
    details: [
      "Payment dates derived from trigger milestones and agreed offsets rather than static calendar dates",
      "Dynamic dependency recalculation when operational milestones change",
      "Connected view of supplier balances, shipping freight, and customs disbursements",
      "Real-time propagation to working-capital forecasts"
    ]
  },
  {
    id: "probabilistic-model",
    number: "02",
    title: "Probabilistic Lead-Time & Cash-Date Model",
    badge: "Planned Advanced Capability",
    description: "Uses historical supplier and shipping-lane performance to estimate uncertainty around production delays, departure dates, transit times and expected cash events.",
    details: [
      "Supplier-specific historical delay patterns",
      "Shipping-lane transit performance metrics",
      "P50 and P90 cash-event date estimates",
      "Forecast uncertainty ranges & cash-at-risk visibility"
    ]
  },
  {
    id: "cash-aware-reorder",
    number: "03",
    title: "Cash-Aware Reorder Optimisation",
    description: "Evaluates purchasing timing and quantity against forecast demand, minimum order quantities, container capacity and whole-business cash-headroom requirements.",
    details: [
      "Evaluates payroll obligations and tax liabilities alongside purchase orders",
      "Monitors loan repayments and pre-existing supplier commitments",
      "Incorporates expected customer receipts and receivables aging",
      "Calculates safe reorder dates that preserve operational cash cushions"
    ]
  },
  {
    id: "variance-attribution",
    number: "04",
    title: "Forecast-to-Actual Variance Attribution",
    description: "Identifies the underlying operational and market drivers why actual financial performance differs from previously recorded forecasts.",
    details: [
      "Decomposes variance drivers: shipment timing & port dwell time",
      "Isolates foreign exchange rate volatility and supplier price adjustments",
      "Identifies freight rate spikes, demurrage and clearance fees",
      "Correlates sales volume fluctuations with stock availability dates"
    ]
  },
  {
    id: "decision-ledger",
    number: "05",
    title: "Decision Ledger",
    description: "Maintains an append-only record of financial recommendations, forecast assumptions, model versions, human approvals and eventual outcomes.",
    details: [
      "Complete financial accountability and auditable decision history",
      "Side-by-side comparison of historical forecasts versus actual outcomes",
      "Preserves human review rationale and approval signatures",
      "Enables continuous model calibration without black-box drift"
    ]
  }
];

export const S2C_MILESTONES: Milestone[] = [
  {
    id: 1,
    name: "Purchase Order Placed",
    operationalDesc: "PO issued & supplier confirmation",
    financialEvent: "Supplier deposit (typically 20%–30%)",
    normalDateOffset: 0,
    delayedDateOffset: 0,
    status: "completed"
  },
  {
    id: 2,
    name: "Production Completed",
    operationalDesc: "Factory inspection & packing",
    financialEvent: "Production-linked financial commitments, where applicable",
    normalDateOffset: 30,
    delayedDateOffset: 37,
    status: "completed"
  },
  {
    id: 3,
    name: "Shipment Departure",
    operationalDesc: "Vessel departure from origin port",
    financialEvent: "Supplier balance (70% vs Bill of Lading), ocean freight & insurance",
    normalDateOffset: 35,
    delayedDateOffset: 45,
    status: "in-progress"
  },
  {
    id: 4,
    name: "Port Arrival",
    operationalDesc: "Vessel arrival at UK port of entry",
    financialEvent: "Customs duty and import VAT obligations, subject to applicable arrangements",
    normalDateOffset: 65,
    delayedDateOffset: 86,
    status: "upcoming",
    impactsOnDelay: ["Customs assessment shifted", "Disbursement cash-out deferred"]
  },
  {
    id: 5,
    name: "Customs Clearance",
    operationalDesc: "HMRC documentation & cargo release",
    financialEvent: "Customs clearance, port handling and documentation charges",
    normalDateOffset: 68,
    delayedDateOffset: 90,
    status: "upcoming",
    impactsOnDelay: ["Clearance fee due date adjusted", "Risk of port storage"]
  },
  {
    id: 6,
    name: "Warehouse Receipt",
    operationalDesc: "Haulage delivery to UK facility & unboxing",
    financialEvent: "UK container haulage costs and inventory receipt recognised",
    normalDateOffset: 72,
    delayedDateOffset: 95,
    status: "upcoming",
    impactsOnDelay: ["Inland logistics deferred", "Warehouse receiving schedule rescheduled"]
  },
  {
    id: 7,
    name: "Stock Available",
    operationalDesc: "Goods booked in and available for dispatch",
    financialEvent: "Expected sales opportunities and order fulfillment",
    normalDateOffset: 74,
    delayedDateOffset: 98,
    status: "upcoming",
    impactsOnDelay: ["High risk of stock-out on key SKUs", "Loss of immediate peak delivery revenue"]
  },
  {
    id: 8,
    name: "Customer Receipts",
    operationalDesc: "Customer orders fulfilled & invoiced",
    financialEvent: "Expected cash inflow and accounts receivable collection",
    normalDateOffset: 104,
    delayedDateOffset: 128,
    status: "upcoming",
    impactsOnDelay: ["Customer collection pushed forward by 24 days", "Temporary working-capital pinch"]
  }
];
