export interface PilotSubmission {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  organisationName: string;
  submissionDateTime: string;
}

export type PilotFormData = Omit<PilotSubmission, "submissionDateTime">;

export interface PlatformModule {
  id: number;
  name: string;
  shortName: string;
  phase: string;
  isCoreInnovation?: boolean;
  description: string;
  iconName: string;
  capabilities: string[];
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  timeline: string;
  capabilities: string[];
}

export interface TargetAudience {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  billing: string;
  targetAudience: string;
  highlight?: boolean;
  badge?: string;
  features: string[];
  ctaText: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface UseCase {
  id: string;
  title: string;
  tag: string;
  scenario: string;
  varianceSupport: string;
}

export interface S2CComponent {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string[];
  badge?: string;
}

export interface Milestone {
  id: number;
  name: string;
  operationalDesc: string;
  financialEvent: string;
  normalDateOffset: number; // days from start
  delayedDateOffset: number; // days from start with delay
  status: 'completed' | 'in-progress' | 'upcoming';
  impactsOnDelay?: string[];
}
