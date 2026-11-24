export interface TimeHorizon {
  id: string;
  horizon: string;
  title: string;
  description: string;
  iconName: string;
  bullets: string[];
}

export const TIME_HORIZONS: TimeHorizon[] = [
  {
    id: "what-happened",
    horizon: "1. Historical Horizon",
    title: "What Happened",
    description: "Understand historical financial performance, management accounts, profit & loss, budget variances and governed commentary.",
    iconName: "History",
    bullets: [
      "Historical P&L and management accounts",
      "Rate, volume and mix variance decomposition",
      "Governed variance commentary with human review",
      "Reconciled supplier payments and landed cost actuals"
    ]
  },
  {
    id: "what-is-committed",
    horizon: "2. Operational Horizon",
    title: "What Is Committed",
    description: "Gain visibility into purchase orders, supplier deposits, outstanding balances, production schedules, shipments in transit and upcoming payments.",
    iconName: "Container",
    bullets: [
      "Active purchase orders and milestone payment terms",
      "Supplier deposits and impending balance triggers",
      "Live container status across ocean freight routes",
      "Incurred freight, duties, haulage and demurrage exposure"
    ]
  },
  {
    id: "what-will-happen",
    horizon: "3. Forward Horizon",
    title: "What Will Happen",
    description: "Explore future stock availability, rolling cash-flow forecasts, purchasing requirements, financial risks and potential funding gaps.",
    iconName: "LineChart",
    bullets: [
      "13-week and 12-month rolling direct cash-flow forecasts",
      "Predicted stock-out dates and safe reorder timing",
      "Working-capital headroom alerts before issuing POs",
      "Dynamic sensitivity modelling for freight and FX swings"
    ]
  }
];

export interface MarketProblem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  iconName: string;
}

export const MARKET_PROBLEMS: MarketProblem[] = [
  {
    id: "prob-1",
    title: "Hidden Financial Commitments",
    summary: "Obligations missing from standard accounting forecasts",
    detail: "Supplier deposits, pending balance payments against Bills of Lading, and shipment disbursements are often missing from conventional invoice-based accounting forecasts until formal invoices arrive.",
    iconName: "EyeOff"
  },
  {
    id: "prob-2",
    title: "Shipment Delays & Port Dwell",
    summary: "Operational schedule shifts destabilising cash flow",
    detail: "Changes in production completion, vessel departure, and port customs clearance directly shift payment dates, stock availability dates, and expected customer sales collections.",
    iconName: "ClockAlert"
  },
  {
    id: "prob-3",
    title: "Uncertain Landed Costs",
    summary: "Volatility eroding product gross margins",
    detail: "Fluctuating freight charges, demurrage, clearance handling, tariff adjustments, and foreign-exchange movements constantly distort the true final cost of imported inventory.",
    iconName: "TrendingDown"
  },
  {
    id: "prob-4",
    title: "Cash-Blind Purchasing",
    summary: "Ordering based solely on warehouse replenishment",
    detail: "Purchasing decisions based only on stock replenishment ignore whole-business cash demands like impending payroll, quarterly VAT returns, loan covenants, and existing trade commitments.",
    iconName: "AlertTriangle"
  },
  {
    id: "prob-5",
    title: "Disconnected Trade Documents",
    summary: "Discrepancies identified late in the cycle",
    detail: "Purchase orders, proformas, commercial invoices, packing lists, and clearance forms live in silos. Pricing discrepancies, quantity mismatches, and duplicate charges go unnoticed until paid.",
    iconName: "FileSpreadsheet"
  },
  {
    id: "prob-6",
    title: "Retrospective Financial Reporting",
    summary: "Analysing losses after operational risks materialise",
    detail: "Traditional finance teams explain cash pinches and margin variances weeks after month-end, long after the operational delay or cost overrun has already inflicted working capital damage.",
    iconName: "FileX"
  }
];

export interface MarketStatistic {
  value: string;
  label: string;
  subtext: string;
}

export const MARKET_STATISTICS: MarketStatistic[] = [
  {
    value: "354,936",
    label: "Customs Declarations",
    subtext: "Businesses named on UK customs declarations in 2024."
  },
  {
    value: "321,493",
    label: "UK Goods Importers",
    subtext: "UK businesses importing goods in 2024."
  },
  {
    value: "245,973",
    label: "Non-EU Trade",
    subtext: "Businesses moving goods with non-EU countries in 2024."
  },
  {
    value: "32,000–48,000",
    label: "Initial Serviceable Market",
    subtext: "Estimated initial serviceable market of recurring sea importers."
  }
];

export const VALUE_PROPOSITIONS = [
  "Connect shipment operations with financial commitments",
  "Understand the expected financial impact of delays",
  "Plan purchasing around cash availability",
  "Estimate and monitor true landed costs",
  "Anticipate potential stock shortages",
  "Identify possible cash-flow funding gaps",
  "Analyse historical and future financial performance",
  "Maintain traceable, human-approved financial decisions"
];
