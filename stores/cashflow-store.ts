import { create } from 'zustand';
import { CashFlowItem } from '../types/reports';

interface CashFlowStore {
  items: CashFlowItem[];
  currentCashPosition: number;
  capitalDeployed: number;
}

export const useCashFlowStore = create<CashFlowStore>((set) => ({
  currentCashPosition: 289500,
  capitalDeployed: 387000,
  items: [
    // Inflows - Next 30 days
    {
      id: 'inflow-1',
      projectName: 'Intel Phase 2 Lighting',
      type: 'Inflow',
      category: '50% Advance',
      amount: 187500,
      expectedDate: new Date('2026-01-22'),
      status: 'Expected',
    },
    {
      id: 'inflow-2',
      projectName: 'XYZ Warehouse',
      type: 'Inflow',
      category: 'Final Payment',
      amount: 142500,
      expectedDate: new Date('2026-01-28'),
      status: 'Expected',
    },
    {
      id: 'inflow-3',
      projectName: 'Gordon Food Refrigeration',
      type: 'Inflow',
      category: 'Final Payment',
      amount: 421500,
      expectedDate: new Date('2026-02-05'),
      status: 'Expected',
    },
    {
      id: 'inflow-4',
      projectName: 'Various Projects',
      type: 'Inflow',
      category: 'Maintenance',
      amount: 47800,
      expectedDate: new Date('2026-02-01'),
      status: 'Expected',
    },
    // Inflows - 30-60 days
    {
      id: 'inflow-5',
      projectName: 'Standard Aero HVAC',
      type: 'Inflow',
      category: 'Final Payment',
      amount: 325000,
      expectedDate: new Date('2026-02-15'),
      status: 'Expected',
    },
    {
      id: 'inflow-6',
      projectName: 'ABC Data Center',
      type: 'Inflow',
      category: '50% Advance',
      amount: 212500,
      expectedDate: new Date('2026-02-20'),
      status: 'Expected',
    },
    {
      id: 'inflow-7',
      projectName: 'Various Projects',
      type: 'Inflow',
      category: 'Maintenance',
      amount: 47800,
      expectedDate: new Date('2026-03-01'),
      status: 'Expected',
    },
    // Outflows - Next 30 days
    {
      id: 'outflow-1',
      projectName: 'Standard Aero HVAC',
      type: 'Outflow',
      category: 'Contractor Payment',
      amount: 125000,
      expectedDate: new Date('2026-01-25'),
      status: 'Expected',
    },
    {
      id: 'outflow-2',
      projectName: 'ABC Data Center',
      type: 'Outflow',
      category: 'Equipment',
      amount: 185000,
      expectedDate: new Date('2026-01-30'),
      status: 'Expected',
    },
    {
      id: 'outflow-3',
      projectName: 'Gordon Food Phase 2',
      type: 'Outflow',
      category: 'Contractor Payment',
      amount: 85000,
      expectedDate: new Date('2026-02-10'),
      status: 'Expected',
    },
    {
      id: 'outflow-4',
      projectName: 'Operating Expenses',
      type: 'Outflow',
      category: 'Operating',
      amount: 85000,
      expectedDate: new Date('2026-02-01'),
      status: 'Expected',
    },
    // Outflows - 30-60 days
    {
      id: 'outflow-5',
      projectName: 'Intel Phase 2',
      type: 'Outflow',
      category: 'Contractor Payment',
      amount: 145000,
      expectedDate: new Date('2026-02-20'),
      status: 'Expected',
    },
    {
      id: 'outflow-6',
      projectName: 'Midwest Facility',
      type: 'Outflow',
      category: 'Equipment',
      amount: 95000,
      expectedDate: new Date('2026-02-25'),
      status: 'Expected',
    },
    {
      id: 'outflow-7',
      projectName: 'Operating Expenses',
      type: 'Outflow',
      category: 'Operating',
      amount: 85000,
      expectedDate: new Date('2026-03-01'),
      status: 'Expected',
    },
  ],
}));
