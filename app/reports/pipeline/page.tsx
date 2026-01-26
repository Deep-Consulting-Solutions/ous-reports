'use client';

import { Container, SimpleGrid, Paper, Title, Text, Table, Stack, Badge, Group, Tooltip as MantineTooltip, ActionIcon } from '@mantine/core';
import { PageHeader } from '../../../components/layout/PageHeader';
import { KPICard } from '../../../components/reports/KPICard';
import { FilterBar } from '../../../components/reports/FilterBar';
import { usePipelineStore } from '../../../stores/pipeline-store';
import { useState } from 'react';
import { Select, MultiSelect } from '@mantine/core';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ScatterChart, Scatter } from 'recharts';
import { StuckDealsPanel } from '../../../components/reports/pipeline/StuckDealsPanel';
import { IconChartPie, IconCurrencyDollar, IconBriefcase, IconPercentage, IconInfoCircle } from '@tabler/icons-react';

export default function PipelinePage() {
  const { opportunities } = usePipelineStore();
  const [drillDownOpen, setDrillDownOpen] = useState(false);

  // Calculate KPIs
  const grossPipelineValue = opportunities.reduce((sum, o) => sum + o.value, 0);
  const weightedPipelineValue = opportunities.reduce((sum, o) => sum + o.weightedValue, 0);
  const totalOpps = opportunities.length;
  const avgDealSize = grossPipelineValue / totalOpps;

  // Funnel data
  const stages = ['Lead', 'Proposal Dev', 'Proposal Sent', 'MOU', 'Contract Signed'];
  const funnelData = stages.map((stage, idx) => {
    const stageOpps = opportunities.filter(o => o.stage === stage);
    const value = stageOpps.reduce((sum, o) => sum + o.value, 0);
    const count = stageOpps.length;
    const conversion = [0.10, 0.30, 0.50, 0.70, 0.90][idx];
    
    return {
      stage,
      count,
      value: value / 1000,
      weightedValue: (value * conversion) / 1000,
      conversion: `${(conversion * 100)}%`,
    };
  });

  // Margin profile
  const marginData = [
    { name: 'High (25-35%)', value: opportunities.filter(o => o.marginProfile === 'High').length, color: '#51cf66' },
    { name: 'Medium (15-24%)', value: opportunities.filter(o => o.marginProfile === 'Medium').length, color: '#fab005' },
    { name: 'Low (5-14%)', value: opportunities.filter(o => o.marginProfile === 'Low').length, color: '#ff6b6b' },
  ];

  // Stuck deals (days in stage > 2x average)
  const avgDaysInStage = { 'Lead': 10, 'Proposal Dev': 14, 'Proposal Sent': 21, 'MOU': 30, 'Contract Signed': 7 };
  const stuckDeals = opportunities.filter(o => o.daysInStage > (avgDaysInStage[o.stage] || 20) * 2);

  // Scatter plot data
  const scatterData = opportunities.map(o => ({
    name: o.customer.split(' ')[0],
    value: o.value / 1000,
    days: o.daysInStage,
    isStuck: o.daysInStage > (avgDaysInStage[o.stage] || 20) * 2,
  }));

  return (
    <Container fluid>
      <PageHeader 
        title="Sales Pipeline Quality Dashboard"
        description="Weighted pipeline value and conversion analysis"
      />

      <FilterBar
        filters={
          <>
            <Select
              label="Date Range"
              defaultValue="all"
              data={[
                { value: 'all', label: 'All Time' },
                { value: 'month', label: 'This Month' },
                { value: 'quarter', label: 'This Quarter' },
                { value: 'year', label: 'This Year' },
              ]}
              style={{ minWidth: 150 }}
            />
            <MultiSelect
              label="Stage"
              placeholder="All stages"
              data={stages.map(s => ({ value: s.toLowerCase(), label: s }))}
              style={{ minWidth: 200 }}
            />
            <MultiSelect
              label="Owner"
              placeholder="All owners"
              data={[
                { value: 'sarah', label: 'Sarah Chen' },
                { value: 'david', label: 'David Thurnau' },
                { value: 'robert', label: 'Robert Kim' },
                { value: 'jenna', label: 'Jenna Rodriguez' },
                { value: 'marcus', label: 'Marcus Williams' },
                { value: 'jennifer', label: 'Jennifer Lopez' },
              ]}
              style={{ minWidth: 200 }}
            />
          </>
        }
      />

      {/* KPI Cards */}
      <SimpleGrid cols={4} spacing="md" mb="xl">
        <KPICard
          title="Gross Pipeline Value"
          value={`$${(grossPipelineValue / 1000000).toFixed(1)}M`}
          subtitle="Total opportunity value"
          icon={<IconCurrencyDollar size={24} />}
          calculation="Sum of all opportunity values (unadjusted)"
        />
        <KPICard
          title="Weighted Pipeline Value"
          value={`$${(weightedPipelineValue / 1000).toFixed(0)}K`}
          subtitle="Probability-adjusted (36%)"
          icon={<IconPercentage size={24} />}
        />
        <KPICard
          title="Number of Opportunities"
          value={totalOpps}
          subtitle="Active deals"
          icon={<IconBriefcase size={24} />}
        />
        <KPICard
          title="Average Deal Size"
          value={`$${(avgDealSize / 1000).toFixed(0)}K`}
          subtitle="Per opportunity"
          icon={<IconChartPie size={24} />}
        />
      </SimpleGrid>

      {/* Pipeline Funnel */}
      <Paper p="md" withBorder mb="xl">
        <Title order={3} mb="md">Pipeline Funnel with Conversion Rates</Title>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={funnelData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="stage" type="category" width={150} />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#228be6" name="Gross Value ($K)" />
            <Bar dataKey="weightedValue" fill="#51cf66" name="Weighted Value ($K)" />
          </BarChart>
        </ResponsiveContainer>
        <Text size="xs" style={{ color: '#212529' }} mt="sm">
          Each stage shows opportunity count, gross value, and probability-weighted value
        </Text>
      </Paper>

      {/* Secondary Visualizations */}
      <SimpleGrid cols={2} spacing="md" mb="xl">
        {/* Margin Profile */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Pipeline by Margin Profile</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Calculation</Text>
                  <Text size="xs">Count of opportunities grouped by expected margin:\nHigh: 25-35%\nMedium: 15-24%\nLow: 5-14%</Text>
                </div>
              }
              multiline
              withArrow
            >
              <ActionIcon variant="subtle" color="gray" size="sm">
                <IconInfoCircle size={16} />
              </ActionIcon>
            </MantineTooltip>
          </Group>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={marginData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value || 0}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {marginData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Paper>

        {/* Deal Size vs Days in Stage */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Deal Size vs. Days in Stage</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Stuck Deal Detection</Text>
                  <Text size="xs">Red dots = stuck deals (&gt;2× avg days for that stage). Click chart to see details and recommended actions.</Text>
                </div>
              }
              multiline
              withArrow
            >
              <ActionIcon variant="subtle" color="gray" size="sm">
                <IconInfoCircle size={16} />
              </ActionIcon>
            </MantineTooltip>
          </Group>
          <ResponsiveContainer width="100%" height={250}>
            <ScatterChart onClick={() => setDrillDownOpen(true)}>
              <CartesianGrid />
              <XAxis dataKey="days" name="Days in Stage" />
              <YAxis dataKey="value" name="Deal Size ($K)" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={scatterData} fill="#228be6" />
            </ScatterChart>
          </ResponsiveContainer>
          <Text size="xs" style={{ color: '#212529' }} mt="sm">Red dots are stuck deals (&gt;2x avg time). Click chart to see details.</Text>
        </Paper>
      </SimpleGrid>

      {/* Top Opportunities Table */}
      <Paper p="md" withBorder>
        <Title order={4} mb="md">Top 10 Opportunities by Weighted Value</Title>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th style={{ color: '#212529' }}>Opportunity</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Stage</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Value</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Weighted Value</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Margin Profile</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Owner</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {[...opportunities]
              .sort((a, b) => b.weightedValue - a.weightedValue)
              .slice(0, 10)
              .map((opp) => (
                <Table.Tr key={opp.id}>
                  <Table.Td>{opp.name}</Table.Td>
                  <Table.Td>{opp.stage}</Table.Td>
                  <Table.Td style={{ textAlign: 'right' }}>${(opp.value / 1000).toFixed(0)}K</Table.Td>
                  <Table.Td style={{ textAlign: 'right' }}>${(opp.weightedValue / 1000).toFixed(0)}K</Table.Td>
                  <Table.Td>
                    <Badge color={
                      opp.marginProfile === 'High' ? 'green' :
                      opp.marginProfile === 'Medium' ? 'yellow' : 'red'
                    }>
                      {opp.marginProfile}
                    </Badge>
                  </Table.Td>
                  <Table.Td>{opp.owner}</Table.Td>
                </Table.Tr>
              ))}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Drill-Down Panel */}
      <StuckDealsPanel
        opened={drillDownOpen}
        onClose={() => setDrillDownOpen(false)}
        deals={stuckDeals}
      />
    </Container>
  );
}
