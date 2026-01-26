// Shared types for all reports

export type TechnologyType = 'HVAC' | 'Lighting' | 'Refrigeration' | 'Power Optimization' | 'Controls';
export type ChannelType = 'Direct' | 'Channel Partner';
export type ProjectStatus = 'Pipeline' | 'Active' | 'Completed';
export type ProjectHealth = 'On Track' | 'At Risk' | 'Delayed' | 'Blocked';
export type MarginProfile = 'High' | 'Medium' | 'Low';
export type RenewalProbability = 'High' | 'Medium' | 'Low';

export interface Project {
  id: string;
  name: string;
  customer: string;
  technology: TechnologyType;
  channel: ChannelType;
  projectValue: number;
  equipmentCost: number;
  installationCost: number;
  upfrontMargin: number;
  marginPercent: number;
  maintenanceMonthly: number;
  serviceTerm: number;
  lifetimeValue: number;
  status: ProjectStatus;
  completedDate?: Date;
  projectManager: string;
}

export interface MaintenanceContract {
  id: string;
  projectName: string;
  customer: string;
  monthlyRevenue: number;
  serviceStartDate: Date;
  serviceEndDate: Date;
  monthsRemaining: number;
  lifetimeValueRemaining: number;
  renewalProbability: RenewalProbability;
}

export interface CashFlowItem {
  id: string;
  projectName: string;
  type: 'Inflow' | 'Outflow';
  category: '50% Advance' | 'Final Payment' | 'Maintenance' | 'Contractor Payment' | 'Equipment' | 'Operating';
  amount: number;
  expectedDate: Date;
  status: 'Expected' | 'Received' | 'Overdue';
}

export interface Opportunity {
  id: string;
  name: string;
  customer: string;
  value: number;
  stage: 'Lead' | 'Proposal Dev' | 'Proposal Sent' | 'MOU' | 'Contract Signed';
  daysInStage: number;
  probability: number;
  weightedValue: number;
  marginProfile: MarginProfile;
  technology: string;
  owner: string;
  lastActivity: Date;
  nextAction: string;
}

export interface ActiveProject {
  id: string;
  name: string;
  customer: string;
  projectManager: string;
  stage: 'Contract Signed' | 'Awaiting Funding' | 'Equipment Ordering' | 'Installation' | 'Awaiting Completion Cert' | 'Awaiting Final Payment';
  health: ProjectHealth;
  daysInStage: number;
  nextMilestone: string;
  nextMilestoneDate: Date;
  issues?: string[];
  blockerDetails?: {
    type: string;
    description: string;
    owner: string;
    expectedResolution: Date;
  };
}
