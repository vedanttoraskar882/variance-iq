import type { TargetAudience } from "../types";

export const FOUNDER_INFO = {
  name: "Muhammad Sheharyar Shahid",
  title: "Founder – Fincelora",
  biography: "Muhammad Sheharyar Shahid is an ACCA part-qualified finance professional with over five years of experience across management accounting, financial analysis, budgeting, forecasting, cash-flow management and multi-entity finance operations. His professional experience includes responsibility for financial operations across Babyfair Ltd and Bedz Online Limited, including management reporting, working-capital monitoring, variance analysis and financial process improvement. He holds an MSc in Financial Technology from the University of Bradford and a BSc (Hons) in Applied Accountancy from Oxford Brookes University. His combination of practical financial management experience and applied machine-learning research provides the domain foundation for the development of Fincelora.",
  qualifications: [
    "MSc Financial Technology – University of Bradford",
    "BSc (Hons) Applied Accountancy – Oxford Brookes University",
    "ACCA Part-Qualified – 9 of 13 examinations completed",
    "Advanced Diploma in Accounting and Business – ACCA"
  ],
  experience: [
    { role: "Accounts Manager", company: "Babyfair Ltd" },
    { role: "Finance Officer", company: "Gas and Oil Pakistan" },
    { role: "Trainee Accountant", company: "Sitara Petroleum Service (Pvt.) Ltd" }
  ],
  coreExpertise: [
    "Management Accounting",
    "Financial Planning and Analysis",
    "Budgeting and Forecasting",
    "Cash-Flow Management",
    "Working Capital Management",
    "Multi-Entity Finance Operations",
    "Financial Modelling",
    "Variance Analysis",
    "Financial Reporting",
    "Machine Learning Research",
    "Financial Technology",
    "Finance Process Improvement"
  ],
  technicalTools: [
    "Sage 50",
    "Xero",
    "SAP S/4HANA FICO",
    "Advanced Excel",
    "Power Query",
    "Power BI",
    "QuickBooks"
  ],
  dissertation: "Machine Learning Technique for Stock Price Analysis"
};

export const TARGET_AUDIENCES: TargetAudience[] = [
  {
    id: "sme-importers",
    title: "SME Importers",
    description: "Businesses managing overseas suppliers, recurring containers, international payments and import costs.",
    iconName: "Container"
  },
  {
    id: "sme-exporters",
    title: "SME Exporters",
    description: "Businesses monitoring international sales, export expenses, foreign-currency receivables and expected cash receipts.",
    iconName: "Globe"
  },
  {
    id: "wholesale-distributors",
    title: "Wholesale Distributors",
    description: "Businesses managing supplier commitments, purchasing volumes, stock availability and working capital.",
    iconName: "Warehouse"
  },
  {
    id: "ecommerce",
    title: "E-commerce Businesses",
    description: "Online retailers requiring demand forecasting, inventory planning and cash-aware purchasing.",
    iconName: "ShoppingCart"
  },
  {
    id: "retail",
    title: "Retail Businesses",
    description: "Retailers importing products and managing landed costs, profit margins and future stock availability.",
    iconName: "Store"
  },
  {
    id: "accountancy-practices",
    title: "Accountancy Practices",
    description: "Professional firms supporting international trading businesses with financial reporting and advisory services.",
    iconName: "Briefcase"
  },
  {
    id: "outsourced-fds",
    title: "Outsourced Finance Directors",
    description: "Finance professionals managing financial planning and cash-flow forecasting across multiple businesses.",
    iconName: "UserCheck"
  },
  {
    id: "multi-entity",
    title: "Multi-Entity Trading Groups",
    description: "Businesses requiring consolidated financial intelligence, shared shipment planning and multi-entity visibility.",
    iconName: "Layers"
  }
];

export const PRIMARY_MARKET_HIGHLIGHT = "UK SMEs importing goods by sea on a recurring basis, using cloud accounting platforms and paying overseas suppliers in foreign currencies.";

export interface GovernanceCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const GOVERNANCE_FEATURES: GovernanceCard[] = [
  {
    id: "deterministic",
    title: "Deterministic Financial Calculations",
    description: "Designed to produce consistent and traceable financial calculations from structured inputs.",
    iconName: "Calculator"
  },
  {
    id: "governed-ai",
    title: "Governed AI Recommendations",
    description: "AI-generated explanations and recommendations remain subject to authorised human review.",
    iconName: "ShieldCheck"
  },
  {
    id: "read-only",
    title: "Read-Only Accounting Connections",
    description: "Planned accounting integrations are intended to read financial information without posting accounting journals.",
    iconName: "Lock"
  },
  {
    id: "traceability",
    title: "Decision Traceability",
    description: "The proposed Decision Ledger records recommendations, underlying assumptions, approvals and eventual outcomes.",
    iconName: "FileCheck2"
  },
  {
    id: "data-protection",
    title: "Planned Data Protection",
    description: "The proposed architecture includes encryption in transit and at rest, tenant isolation, role-based permissions, multi-factor authentication and configurable retention.",
    iconName: "Shield"
  },
  {
    id: "responsible-scope",
    title: "Responsible Financial Scope",
    description: "Fincelora is intended as a planning and decision-support platform. It does not hold or move client money, initiate payments or provide lending.",
    iconName: "Building2"
  }
];

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
  iconName: string;
  category: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: "Connect Business Data",
    description: "Connect accounting, inventory, sales, supplier, purchase-order and shipment information.",
    iconName: "Database",
    category: "Ingestion"
  },
  {
    step: 2,
    title: "Forecast Demand",
    description: "Estimate future inventory requirements and expected stock-out dates using historical sales information.",
    iconName: "TrendingUp",
    category: "Prediction"
  },
  {
    step: 3,
    title: "Assess Purchasing Affordability",
    description: "Evaluate proposed purchasing decisions against existing financial commitments and future cash requirements.",
    iconName: "Scale",
    category: "Decision Support"
  },
  {
    step: 4,
    title: "Approve and Commit Orders",
    description: "Record approved purchase orders, supplier terms, milestones and payment triggers.",
    iconName: "CheckCircle",
    category: "Execution"
  },
  {
    step: 5,
    title: "Monitor Shipment Milestones",
    description: "Track production, departure, port arrival, customs clearance and warehouse delivery.",
    iconName: "Ship",
    category: "Operations"
  },
  {
    step: 6,
    title: "Calculate Costs and Reconcile Documents",
    description: "Update estimated and actual landed costs, match trade documents and identify potential discrepancies.",
    iconName: "FileCheck",
    category: "Accounting"
  },
  {
    step: 7,
    title: "Monitor Sales and Cash Receipts",
    description: "Connect inventory availability, expected sales and customer receipts with future cash-flow projections.",
    iconName: "Coins",
    category: "Commercial"
  },
  {
    step: 8,
    title: "Analyse Financial Performance",
    description: "Compare actual performance with previous forecasts and prepare governed management commentary.",
    iconName: "BarChart3",
    category: "Governance"
  },
  {
    step: 9,
    title: "Record Decisions and Improve",
    description: "Retain recommendations, assumptions, approvals and outcomes within the proposed Decision Ledger.",
    iconName: "RefreshCw",
    category: "Continuous Loop"
  }
];
