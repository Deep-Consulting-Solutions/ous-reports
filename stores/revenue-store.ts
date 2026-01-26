import { create } from 'zustand';
import { MaintenanceContract } from '../types/reports';

interface RevenueStore {
  contracts: MaintenanceContract[];
  forecastData: {
    month: string;
    guaranteedRevenue: number;
    highProbRevenue: number;
    potentialRevenue: number;
  }[];
}

export const useRevenueStore = create<RevenueStore>((set) => ({
  contracts: [
    {
      id: '1',
      projectName: 'Gordon Food Service - Refrigeration',
      customer: 'Gordon Food Service',
      monthlyRevenue: 2100,
      serviceStartDate: new Date('2025-10-15'),
      serviceEndDate: new Date('2032-10-15'),
      monthsRemaining: 83,
      lifetimeValueRemaining: 174300,
      renewalProbability: 'High',
    },
    {
      id: '2',
      projectName: 'Intel Corporation - LED Lighting',
      customer: 'Intel Corporation',
      monthlyRevenue: 1850,
      serviceStartDate: new Date('2025-11-01'),
      serviceEndDate: new Date('2032-11-01'),
      monthsRemaining: 84,
      lifetimeValueRemaining: 155400,
      renewalProbability: 'High',
    },
    {
      id: '3',
      projectName: 'Standard Aero - HVAC Controls',
      customer: 'Standard Aero',
      monthlyRevenue: 5400,
      serviceStartDate: new Date('2015-09-15'),
      serviceEndDate: new Date('2027-01-15'),
      monthsRemaining: 12,
      lifetimeValueRemaining: 64800,
      renewalProbability: 'High',
    },
    {
      id: '4',
      projectName: 'Midwest Hospital - Lighting',
      customer: 'Midwest Hospital',
      monthlyRevenue: 1600,
      serviceStartDate: new Date('2025-08-22'),
      serviceEndDate: new Date('2032-08-22'),
      monthsRemaining: 79,
      lifetimeValueRemaining: 126400,
      renewalProbability: 'Medium',
    },
    {
      id: '5',
      projectName: 'ABC Manufacturing - LED Retrofit',
      customer: 'ABC Manufacturing',
      monthlyRevenue: 1850,
      serviceStartDate: new Date('2020-07-10'),
      serviceEndDate: new Date('2027-03-10'),
      monthsRemaining: 14,
      lifetimeValueRemaining: 25900,
      renewalProbability: 'High',
    },
    {
      id: '6',
      projectName: 'XYZ Warehouse - HVAC Upgrade',
      customer: 'XYZ Warehouse',
      monthlyRevenue: 3200,
      serviceStartDate: new Date('2021-08-01'),
      serviceEndDate: new Date('2026-08-01'),
      monthsRemaining: 7,
      lifetimeValueRemaining: 22400,
      renewalProbability: 'Medium',
    },
    {
      id: '7',
      projectName: 'Local School District - HVAC',
      customer: 'Local School District',
      monthlyRevenue: 1100,
      serviceStartDate: new Date('2025-11-05'),
      serviceEndDate: new Date('2032-11-05'),
      monthsRemaining: 82,
      lifetimeValueRemaining: 90200,
      renewalProbability: 'Medium',
    },
    {
      id: '8',
      projectName: 'Tech Startup Campus - Controls',
      customer: 'Tech Startup Campus',
      monthlyRevenue: 950,
      serviceStartDate: new Date('2025-06-18'),
      serviceEndDate: new Date('2030-06-18'),
      monthsRemaining: 53,
      lifetimeValueRemaining: 50350,
      renewalProbability: 'High',
    },
    {
      id: '9',
      projectName: 'XYZ Distribution - Power Opt',
      customer: 'XYZ Distribution',
      monthlyRevenue: 750,
      serviceStartDate: new Date('2025-05-25'),
      serviceEndDate: new Date('2030-05-25'),
      monthsRemaining: 52,
      lifetimeValueRemaining: 39000,
      renewalProbability: 'High',
    },
    {
      id: '10',
      projectName: 'City Office Complex - Lighting',
      customer: 'City of Springfield',
      monthlyRevenue: 2850,
      serviceStartDate: new Date('2018-03-01'),
      serviceEndDate: new Date('2028-03-01'),
      monthsRemaining: 26,
      lifetimeValueRemaining: 74100,
      renewalProbability: 'Medium',
    },
    {
      id: '11',
      projectName: 'Manufacturing Facility - HVAC',
      customer: 'Industrial Corp',
      monthlyRevenue: 4200,
      serviceStartDate: new Date('2017-01-15'),
      serviceEndDate: new Date('2029-01-15'),
      monthsRemaining: 48,
      lifetimeValueRemaining: 201600,
      renewalProbability: 'High',
    },
    {
      id: '12',
      projectName: 'Retail Plaza - Comprehensive',
      customer: 'Plaza Development LLC',
      monthlyRevenue: 3900,
      serviceStartDate: new Date('2019-06-01'),
      serviceEndDate: new Date('2031-06-01'),
      monthsRemaining: 65,
      lifetimeValueRemaining: 253500,
      renewalProbability: 'Medium',
    },
  ],
  forecastData: generateForecastData(),
}));

function generateForecastData() {
  const data = [];
  const startDate = new Date('2026-01-01');
  const currentMRR = 47800;

  for (let i = 0; i < 24; i++) {
    const month = new Date(startDate);
    month.setMonth(month.getMonth() + i);
    
    // Add some growth trajectory
    const growthFactor = 1 + (i * 0.015);
    
    data.push({
      month: month.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      guaranteedRevenue: Math.round(currentMRR * growthFactor),
      highProbRevenue: Math.round(currentMRR * growthFactor * 1.15),
      potentialRevenue: Math.round(currentMRR * growthFactor * 1.35),
    });
  }

  return data;
}
