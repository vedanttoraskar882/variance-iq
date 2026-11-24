export interface IntegrationItem {
  name: string;
  category: "accounting" | "trade-source" | "export";
  status: "Initial Planned" | "Later Phase" | "Core Data Source" | "Export Format";
  iconType: string;
  description: string;
}

export const PLANNED_INTEGRATIONS = {
  initialAccounting: [
    { name: "Xero", type: "Cloud Accounting Connector", phase: "Phase 1 Planned" },
    { name: "QuickBooks Online", type: "Cloud Accounting Connector", phase: "Phase 1 Planned" }
  ],
  laterConnectors: [
    { name: "Sage", type: "Enterprise Finance Connector", phase: "Phase 2 Planned" },
    { name: "Cin7", type: "Inventory & Order Management", phase: "Phase 2 Planned" },
    { name: "Unleashed", type: "Inventory Management Platform", phase: "Phase 2 Planned" },
    { name: "Shopify", type: "E-Commerce Multi-Channel", phase: "Phase 2 Planned" },
    { name: "Amazon Seller Central", type: "Marketplace Data Connector", phase: "Phase 2 Planned" }
  ],
  tradeSources: [
    { name: "Structured CSV Uploads", description: "Direct spreadsheet ingestion for purchase orders and shipment manifests" },
    { name: "Supplier Documents", description: "Proforma invoices, packing lists and commercial invoices" },
    { name: "Forwarded Shipment Emails", description: "Booking confirmations and shipping advisory parsing" },
    { name: "Freight-Forwarder Portal Exports", description: "Milestone status files and ocean bill of lading exports" },
    { name: "Carrier & Forwarder APIs", description: "Where programmatic connectivity is supported by logistics providers" }
  ],
  reportExports: [
    { name: "Microsoft Word (.docx)", description: "Editable board commentary and executive management packs" },
    { name: "PDF Documents", description: "Governed, audit-stamped variance reports and cash-flow summaries" },
    { name: "Microsoft PowerPoint (.pptx)", description: "Visual presentation decks for directors, lenders and investors" }
  ]
};
