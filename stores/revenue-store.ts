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
      customer: 'Midwest Regional Hospital',
      monthlyRevenue: 1600,
      serviceStartDate: new Date('2025-08-22'),
      serviceEndDate: new Date('2032-08-22'),
      monthsRemaining: 79,
      lifetimeValueRemaining: 126400,
      renewalProbability: 'Medium',
    },
    {
      id: '5',
      projectName: 'Acme Manufacturing - LED Retrofit',
      customer: 'Acme Manufacturing Corp',
      monthlyRevenue: 1850,
      serviceStartDate: new Date('2020-07-10'),
      serviceEndDate: new Date('2027-03-10'),
      monthsRemaining: 14,
      lifetimeValueRemaining: 25900,
      renewalProbability: 'High',
    },
    {
      id: '6',
      projectName: 'Parkside Logistics - HVAC Upgrade',
      customer: 'Parkside Logistics LLC',
      monthlyRevenue: 3200,
      serviceStartDate: new Date('2021-08-01'),
      serviceEndDate: new Date('2026-08-01'),
      monthsRemaining: 7,
      lifetimeValueRemaining: 22400,
      renewalProbability: 'Medium',
    },
    {
      id: '7',
      projectName: 'Springfield School District - HVAC',
      customer: 'Springfield Unified School District',
      monthlyRevenue: 1100,
      serviceStartDate: new Date('2025-11-05'),
      serviceEndDate: new Date('2032-11-05'),
      monthsRemaining: 82,
      lifetimeValueRemaining: 90200,
      renewalProbability: 'Medium',
    },
    {
      id: '8',
      projectName: 'TechVenture Campus - Controls',
      customer: 'TechVenture Startup Campus',
      monthlyRevenue: 950,
      serviceStartDate: new Date('2025-06-18'),
      serviceEndDate: new Date('2030-06-18'),
      monthsRemaining: 53,
      lifetimeValueRemaining: 50350,
      renewalProbability: 'High',
    },
    {
      id: '9',
      projectName: 'Metro Distribution - Power Opt',
      customer: 'Metro Distribution Services',
      monthlyRevenue: 750,
      serviceStartDate: new Date('2025-05-25'),
      serviceEndDate: new Date('2030-05-25'),
      monthsRemaining: 52,
      lifetimeValueRemaining: 39000,
      renewalProbability: 'High',
    },
    {
      id: '10',
      projectName: 'Downtown Office Complex - Lighting',
      customer: 'Downtown Office Towers LLC',
      monthlyRevenue: 2850,
      serviceStartDate: new Date('2018-03-01'),
      serviceEndDate: new Date('2028-03-01'),
      monthsRemaining: 26,
      lifetimeValueRemaining: 74100,
      renewalProbability: 'Medium',
    },
    {
      id: '11',
      projectName: 'Apex Manufacturing - HVAC',
      customer: 'Apex Industrial Corp',
      monthlyRevenue: 4200,
      serviceStartDate: new Date('2017-01-15'),
      serviceEndDate: new Date('2029-01-15'),
      monthsRemaining: 48,
      lifetimeValueRemaining: 201600,
      renewalProbability: 'High',
    },
    {
      id: '12',
      projectName: 'Riverside Plaza - Comprehensive',
      customer: 'Riverside Development LLC',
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
    
    // More realistic growth with some volatility
    // Base growth + seasonal variation + minor random fluctuations
    const baseGrowth = 1 + (i * 0.012); // Slower base growth
    const seasonalFactor = 1 + Math.sin(i * Math.PI / 6) * 0.08; // Seasonal variation
    const contractChurn = i === 7 ? 0.88 : (i === 14 ? 0.92 : 1.0); // Contract endings at months 7 and 14
    const newContractBoost = i === 10 ? 1.15 : (i === 18 ? 1.12 : 1.0); // New contracts
    
    const combinedFactor = baseGrowth * seasonalFactor * contractChurn * newContractBoost;
    
    // Add slight variation to each tier
    const variationGuaranteed = 0.97 + Math.random() * 0.06; // ±3% variation
    const variationHigh = 0.98 + Math.random() * 0.04;
    const variationPotential = 0.99 + Math.random() * 0.02;
    
    data.push({
      month: month.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      guaranteedRevenue: Math.round(currentMRR * combinedFactor * variationGuaranteed),
      highProbRevenue: Math.round(currentMRR * combinedFactor * 1.15 * variationHigh),
      potentialRevenue: Math.round(currentMRR * combinedFactor * 1.35 * variationPotential),
    });
  }

  return data;
}
