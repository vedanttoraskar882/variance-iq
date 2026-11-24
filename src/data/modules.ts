import type { PlatformModule } from "../types";

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 1,
    name: "Variance Intelligence & Governed Commentary",
    shortName: "Variance Intelligence",
    phase: "Phase 1",
    iconName: "BarChart3",
    description: "Analyse historical financial performance and generate traceable, reviewer-approved financial commentary for management reporting.",
    capabilities: [
      "Budget versus actual analysis",
      "Prior-period comparisons",
      "Price, volume and mix variance analysis",
      "Rate and volume variance decomposition",
      "Financial trend analysis",
      "AI-drafted management commentary",
      "Sentence-level source provenance",
      "Human review and approval",
      "AI-versus-human edit trail",
      "Board-ready financial reporting"
    ]
  },
  {
    id: 2,
    name: "Trade Operations Ledger (Import & Export Management)",
    shortName: "Trade Operations Ledger",
    phase: "Phase 1 (Imports) / Phase 3 (Exports)",
    iconName: "Ship",
    description: "Maintain a structured record of purchase orders, supplier payment terms, production schedules and international shipment commitments.",
    capabilities: [
      "Purchase-order register",
      "Multi-currency supplier pricing",
      "Supplier deposit and balance tracking",
      "Trigger-based payment terms",
      "Production schedule monitoring",
      "Shipping and port milestones",
      "Warehouse delivery tracking",
      "Recurring container programmes",
      "Planned export cost-to-serve tracking",
      "Planned foreign-currency receivables tracking"
    ]
  },
  {
    id: 3,
    name: "Landed Cost & Trade Profitability",
    shortName: "Landed Cost & Profitability",
    phase: "Phase 1",
    iconName: "Calculator",
    description: "Understand the estimated and actual cost of importing goods and evaluate profitability at container, supplier, purchase-order and SKU levels.",
    capabilities: [
      "Supplier product costs",
      "Freight and insurance charges",
      "Customs duty estimates",
      "Clearance and port charges",
      "Haulage costs",
      "Import VAT treatment (distinguishing cash-flow timing from recoverable VAT)",
      "Foreign-exchange effects",
      "Estimated versus actual landed costs",
      "SKU-level gross-margin analysis",
      "Profitability threshold alerts"
    ]
  },
  {
    id: 4,
    name: "Rolling Cash-Flow Forecasting",
    shortName: "Rolling Cash-Flow Forecast",
    phase: "Phase 1 (Core) / Phase 3 (Probabilistic)",
    iconName: "TrendingUp",
    description: "Connect existing financial obligations and future trade commitments within rolling cash-flow forecasts.",
    capabilities: [
      "Rolling 13-week direct cash-flow forecasting",
      "12-month financial forecasting",
      "Longer-term 24–36-month planning views",
      "Bank balance information",
      "Accounts payable and receivable",
      "Payroll commitments",
      "VAT and overhead obligations",
      "Loan repayment schedules",
      "Supplier deposits and balances",
      "Expected sales receipts",
      "Future cash-headroom monitoring"
    ]
  },
  {
    id: 5,
    name: "Shipment-to-Cash Intelligence",
    shortName: "Shipment-to-Cash Intelligence",
    phase: "Phase 1",
    isCoreInnovation: true,
    iconName: "Network",
    description: "Connect every purchase order and shipment to its financial commitments, expected stock availability, landed costs, sales opportunities and future cash position.",
    capabilities: [
      "Shipment-to-Cash Commitment Graph",
      "Milestone-linked payment triggers",
      "Purchase-order financial commitments",
      "Expected stock availability",
      "Shipment delay impact analysis",
      "Automatic dependency recalculation",
      "Supplier payment-date adjustments",
      "Landed-cost and margin impact analysis",
      "Expected customer receipts",
      "Future cash-flow impact visibility"
    ]
  },
  {
    id: 6,
    name: "AI Inventory & Purchasing Forecasts",
    shortName: "AI Inventory Forecasts",
    phase: "Phase 2",
    iconName: "Boxes",
    description: "Use predictive models to estimate future inventory requirements and support more informed purchasing decisions.",
    capabilities: [
      "SKU-level demand forecasting",
      "Sales history analysis",
      "Seasonality analysis",
      "Promotion-related demand modelling",
      "Expected stock-out dates",
      "Recommended reorder timing",
      "Recommended order quantities",
      "Container-fill optimisation",
      "Minimum order quantity constraints",
      "Purchasing funding requirements",
      "Latest safe order dates"
    ]
  },
  {
    id: 7,
    name: "Cash-Aware Purchasing & Scenario Lab",
    shortName: "Cash-Aware Purchasing & Lab",
    phase: "Phase 2",
    iconName: "Wallet",
    description: "Evaluate whether proposed purchasing decisions can be supported by the entire business's forward cash position, rather than inventory requirements alone.",
    capabilities: [
      "Cash-Aware Reorder Engine (\"Can we afford this container?\")",
      "Container affordability assessment",
      "Minimum cash-headroom constraints",
      "Purchasing timing optimisation",
      "Order quantity optimisation",
      "Supplier deposit and balance scenarios",
      "Shipment delay scenarios",
      "Exchange-rate movement scenarios",
      "Freight-cost increase scenarios",
      "Reduced-sales scenarios",
      "Supplier credit-term scenarios",
      "Potential funding-gap identification"
    ]
  },
  {
    id: 8,
    name: "Trade Document & Payment Reconciliation",
    shortName: "Trade Document Reconciliation",
    phase: "Phase 2",
    iconName: "Files",
    description: "Use AI-assisted extraction and structured document matching to identify inconsistencies across international trade documents and financial commitments.",
    capabilities: [
      "Purchase-order matching",
      "Proforma invoice matching",
      "Commercial invoice matching",
      "Packing list matching",
      "Bill of lading matching",
      "Freight and clearance invoice matching",
      "Goods-received note matching",
      "Customs document matching",
      "Import VAT statement matching",
      "Payment reconciliation",
      "Duplicate charge detection",
      "Quantity discrepancies",
      "Unexpected surcharges",
      "Missing document alerts",
      "Exception assignment and resolution"
    ]
  },
  {
    id: 9,
    name: "AI Financial Planning Copilot",
    shortName: "AI Planning Copilot (Advisory)",
    phase: "Phase 3",
    iconName: "BrainCircuit",
    description: "Provide AI-assisted financial planning explanations, early warnings and purchasing recommendations based on auditable financial engine outputs.",
    capabilities: [
      "Natural-language financial questions",
      "Financial risk explanations",
      "Potential cash-shortage warnings",
      "Shipment delay impact narratives",
      "Cost-change impact explanations",
      "Purchasing recommendations",
      "Payment schedule recommendations",
      "Scenario interpretation",
      "Traceable supporting financial data",
      "Human approval requirements (advisory only)"
    ]
  }
];
