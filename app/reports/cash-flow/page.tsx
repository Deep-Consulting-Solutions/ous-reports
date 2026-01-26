'use client';

import { Container, SimpleGrid, Paper, Title, Text, Table, Stack } from '@mantine/core';
import { PageHeader } from '../../../components/layout/PageHeader';
import { KPICard } from '../../../components/reports/KPICard';
import { FilterBar } from '../../../components/reports/FilterBar';
import { useCashFlowStore } from '../../../stores/cashflow-store';
import { useState } from 'react';
import { Select } from '@mantine/core';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CapitalDeployedPanel } from '../../../components/reports/cashflow/CapitalDeployedPanel';
import { IconCash, IconArrowUp, IconArrowDown, IconWallet } from '@tabler/icons-react';

export default function CashFlowPage() {
  const { items, currentCashPosition, capitalDeployed } = useCashFlowStore();
  const [drillDownOpen, setDrillDownOpen] = useState(false);

  // Calculate 30-day metrics
  const next30Days = items.filter(item => {
    const daysFromNow = (new Date(item.expectedDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24);
    return daysFromNow <= 30 && daysFromNow >= 0;
  });

  const expectedInflows = next30Days.filter(i => i.type === 'Inflow').reduce((sum, i) => sum + i.amount, 0);
  const expectedOutflows = next30Days.filter(i => i.type === 'Outflow').reduce((sum, i) => sum + i.amount, 0);
  const netPosition = currentCashPosition + expectedInflows - expectedOutflows;

  // Waterfall chart data - separate inflows and outflows
  const waterfallData = [
    { name: 'Starting Cash', start: currentCashPosition, inflow: 0, outflow: 0 },
    { name: '50% Advances', start: 0, inflow: 400000, outflow: 0 },
    { name: 'Final Payments', start: 0, inflow: 564000, outflow: 0 },
    { name: 'Maintenance', start: 0, inflow: 47800, outflow: 0 },
    { name: 'Contractor Payments', start: 0, inflow: 0, outflow: 210000 },
    { name: 'Equipment', start: 0, inflow: 0, outflow: 185000 },
    { name: 'Operating', start: 0, inflow: 0, outflow: 85000 },
    { name: 'Ending Position', start: netPosition, inflow: 0, outflow: 0 },
  ];

  const calculationLogic = `Current Cash Position = Bank balance as of today

Capital Deployed = Sum of all project capital not yet recovered from investors

Expected Inflows (30d) = Sum of:
• 50% Advance payments due within 30 days
• Final Payments due within 30 days
• Monthly Maintenance Revenue

Expected Outflows (30d) = Sum of:
• Contractor Payments due within 30 days
• Equipment Purchases due within 30 days
• Operating Expenses (payroll, rent, etc.)

Net Position (30d) = Current Cash + Inflows - Outflows

Waterfall Chart = Cumulative cash flow showing starting position → inflow categories → outflow categories → ending position`;

  return (
    <Container fluid>
      <PageHeader 
        title="Cash Flow Forecasting"
        description="Predict cash needs and investor payment timing"
        calculationLogic={calculationLogic}
      />

      <FilterBar
        filters={
          <>
            <Select
              label="Forecast Window"
              defaultValue="30"
              data={[
                { value: '30', label: '30 Days' },
                { value: '60', label: '60 Days' },
                { value: '90', label: '90 Days' },
                { value: '180', label: '180 Days' },
              ]}
              style={{ minWidth: 150 }}
            />
            <Select
              label="Scenario"
              defaultValue="base"
              data={[
                { value: 'conservative', label: 'Conservative' },
                { value: 'base', label: 'Base Case' },
                { value: 'optimistic', label: 'Optimistic' },
              ]}
              style={{ minWidth: 150 }}
            />
          </>
        }
      />

      {/* KPI Cards */}
      <SimpleGrid cols={4} spacing="md" mb="xl">
        <KPICard
          title="Current Cash Position"
          value={`$${(currentCashPosition / 1000).toFixed(0)}K`}
          subtitle="Available cash"
          icon={<IconCash size={24} />}
        />
        <KPICard
          title="Capital Deployed"
          value={`$${(capitalDeployed / 1000).toFixed(0)}K`}
          subtitle="Not yet recovered"
          icon={<IconWallet size={24} />}
          onClick={() => setDrillDownOpen(true)}
        />
        <KPICard
          title="Expected Inflows (30d)"
          value={`$${(expectedInflows / 1000).toFixed(0)}K`}
          subtitle="Advances + Payments"
          icon={<IconArrowUp size={24} />}
          trend={{ value: 12.5, isPositive: true }}
        />
        <KPICard
          title="Net Position (30d)"
          value={`$${(netPosition / 1000).toFixed(0)}K`}
          subtitle="Projected cash"
          icon={<IconCash size={24} />}
        />
      </SimpleGrid>

      {/* Waterfall Chart */}
      <Paper p="md" withBorder mb="xl">
        <Title order={3} mb="md">90-Day Cash Flow Projection</Title>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={waterfallData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-15} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip formatter={(value) => value ? `$${(Number(value) / 1000).toFixed(0)}K` : ''} />
            <Bar dataKey="start" fill="#228be6" name="Position" />
            <Bar dataKey="inflow" fill="#51cf66" name="Inflows" />
            <Bar dataKey="outflow" fill="#ff6b6b" name="Outflows" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* Cash Flow Items Table */}
      <Paper p="md" withBorder>
        <Title order={4} mb="md">Expected Cash Flow Items (Next 30 Days)</Title>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Date</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Project</Table.Th>
              <Table.Th>Category</Table.Th>
              <Table.Th style={{ textAlign: 'right' }}>Amount</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {next30Days.map((item) => (
              <Table.Tr key={item.id}>
                <Table.Td>{new Date(item.expectedDate).toLocaleDateString()}</Table.Td>
                <Table.Td>
                  <Text c={item.type === 'Inflow' ? 'green' : 'red'} fw={600}>
                    {item.type}
                  </Text>
                </Table.Td>
                <Table.Td>{item.projectName}</Table.Td>
                <Table.Td>{item.category}</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>
                  <Text c={item.type === 'Inflow' ? 'green' : 'red'} fw={600}>
                    {item.type === 'Inflow' ? '+' : '-'}${(item.amount / 1000).toFixed(0)}K
                  </Text>
                </Table.Td>
                <Table.Td>{item.status}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Drill-Down Panel */}
      <CapitalDeployedPanel
        opened={drillDownOpen}
        onClose={() => setDrillDownOpen(false)}
      />
    </Container>
  );
}
