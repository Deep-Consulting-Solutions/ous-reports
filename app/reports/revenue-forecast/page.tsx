'use client';

import { Container, SimpleGrid, Paper, Title, Text, Table, Stack, Badge, Group, Tooltip as MantineTooltip, ActionIcon } from '@mantine/core';
import { PageHeader } from '../../../components/layout/PageHeader';
import { KPICard } from '../../../components/reports/KPICard';
import { FilterBar } from '../../../components/reports/FilterBar';
import { useRevenueStore } from '../../../stores/revenue-store';
import { useState } from 'react';
import { Select, Slider } from '@mantine/core';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { ServiceTermPanel } from '../../../components/reports/revenue/ServiceTermPanel';
import { IconCalendarDollar, IconTrendingUp, IconBuildingFactory, IconChartLine, IconInfoCircle } from '@tabler/icons-react';

export default function RevenueForecastPage() {
  const { contracts, forecastData } = useRevenueStore();
  const [selectedTerm, setSelectedTerm] = useState<'0-2' | null>(null);
  const [drillDownOpen, setDrillDownOpen] = useState(false);

  // Calculate KPIs
  const currentMRR = contracts.reduce((sum, c) => sum + c.monthlyRevenue, 0);
  const currentARR = currentMRR * 12;
  const activeProjects = contracts.length;
  const totalLifetimeValue = contracts.reduce((sum, c) => sum + c.lifetimeValueRemaining, 0);

  // Group by service term remaining
  const termGroups = {
    '0-2': contracts.filter(c => c.monthsRemaining <= 24),
    '3-5': contracts.filter(c => c.monthsRemaining > 24 && c.monthsRemaining <= 60),
    '6-10': contracts.filter(c => c.monthsRemaining > 60 && c.monthsRemaining <= 120),
    '11-25': contracts.filter(c => c.monthsRemaining > 120),
  };

  const termData = Object.entries(termGroups).map(([term, contracts]) => ({
    term: `${term} years`,
    count: contracts.length,
    revenue: contracts.reduce((sum, c) => sum + c.monthlyRevenue, 0),
  }));

  // Revenue mix
  const revenueMix = [
    { name: 'Existing Maintenance', value: currentMRR * 0.85 },
    { name: 'Pipeline Projects', value: currentMRR * 0.15 },
  ];

  const COLORS = ['#228be6', '#82c91e'];

  return (
    <Container fluid>
      <PageHeader 
        title="Residual Revenue Forecasting"
        description="Model and forecast 2-20 year recurring revenue streams"
      />

      <FilterBar
        filters={
          <>
            <Select
              label="Forecast Horizon"
              defaultValue="24"
              data={[
                { value: '12', label: '12 Months' },
                { value: '24', label: '24 Months' },
                { value: '36', label: '36 Months' },
              ]}
              style={{ minWidth: 150 }}
            />
            <Select
              label="Project Status"
              defaultValue="active"
              data={[
                { value: 'active', label: 'Active Only' },
                { value: 'pipeline', label: 'Include Pipeline' },
              ]}
              style={{ minWidth: 150 }}
            />
            <div style={{ minWidth: 200 }}>
              <Text size="sm" mb="xs">Confidence Level</Text>
              <Slider defaultValue={50} marks={[
                { value: 0, label: 'Low' },
                { value: 50, label: 'Medium' },
                { value: 100, label: 'High' },
              ]} />
            </div>
          </>
        }
      />

      {/* KPI Cards */}
      <SimpleGrid cols={4} spacing="md" mb="xl">
        <KPICard
          title="Current MRR"
          value={`$${(currentMRR / 1000).toFixed(1)}K`}
          subtitle="Monthly Recurring Revenue"
          icon={<IconCalendarDollar size={24} />}
          trend={{ value: 5.2, isPositive: true }}
          calculation="Sum of Monthly Maintenance Revenue from all active contracts"
        />
        <KPICard
          title="Annual ARR"
          value={`$${(currentARR / 1000).toFixed(0)}K`}
          subtitle="Annual Recurring Revenue"
          icon={<IconChartLine size={24} />}
          calculation="Current MRR × 12"
        />
        <KPICard
          title="Active Projects"
          value={activeProjects}
          subtitle="Generating revenue"
          icon={<IconBuildingFactory size={24} />}
          calculation="Count of all contracts with service end date in the future"
        />
        <KPICard
          title="Total Lifetime Value"
          value={`$${(totalLifetimeValue / 1000000).toFixed(1)}M`}
          subtitle="Contracted value remaining"
          icon={<IconTrendingUp size={24} />}
          calculation="Sum of (Monthly Revenue × Months Remaining) for all active contracts"
        />
      </SimpleGrid>

      {/* Main Chart - 24-Month Revenue Projection */}
      <Paper p="md" withBorder mb="xl">
        <Group justify="space-between" align="center" mb="md">
          <Title order={3}>24-Month Revenue Projection</Title>
          <MantineTooltip
            label={
              <div style={{ maxWidth: 350 }}>
                <Text size="xs" fw={600} mb={4}>Projection Model</Text>
                <Text size="xs" style={{ whiteSpace: 'pre-line' }}>
                  Guaranteed = Existing MRR with growth + seasonal variation{'\n'}
                  High Probability = Guaranteed + 15% from pipeline{'\n'}
                  Potential = High Prob + 20% from pipeline{'\n\n'}
                  Includes contract churn events and new contract additions
                </Text>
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
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => value ? `$${(Number(value) / 1000).toFixed(0)}K` : ''} />
            <Legend />
            <Area type="monotone" dataKey="guaranteedRevenue" stackId="1" stroke="#1864ab" fill="#228be6" name="Guaranteed Revenue" />
            <Area type="monotone" dataKey="highProbRevenue" stackId="1" stroke="#0ca678" fill="#12b886" name="High Probability Pipeline" />
            <Area type="monotone" dataKey="potentialRevenue" stackId="1" stroke="#099268" fill="#94d82d" name="Potential Pipeline" />
          </AreaChart>
        </ResponsiveContainer>
      </Paper>

      {/* Secondary Visualizations */}
      <SimpleGrid cols={2} spacing="md" mb="xl">
        {/* Revenue by Term Remaining */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Revenue by Service Term Remaining</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Calculation</Text>
                  <Text size="xs">Contracts grouped by years remaining (0-2, 3-5, 6-10, 11-25), showing monthly revenue per group. Click 0-2 years to see expiring contracts.</Text>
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
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={termData} onClick={(e: any) => {
              if (e && e.activePayload) {
                const term = e.activePayload[0].payload.term.split(' ')[0];
                if (term === '0-2') {
                  setSelectedTerm('0-2');
                  setDrillDownOpen(true);
                }
              }
            }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="term" />
              <YAxis />
              <Tooltip formatter={(value, name) => {
                if (!value) return '';
                if (name === 'revenue') return `$${(Number(value) / 1000).toFixed(0)}K/mo`;
                return value;
              }} />
              <Legend />
              <Bar dataKey="count" fill="#228be6" name="Project Count" />
              <Bar dataKey="revenue" fill="#51cf66" name="Monthly Revenue" />
            </BarChart>
          </ResponsiveContainer>
          <Text size="xs" style={{ color: '#212529' }} mt="sm">Click "0-2 years" bar to see projects ending soon</Text>
        </Paper>

        {/* Revenue Mix */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Revenue Mix</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Calculation</Text>
                  <Text size="xs">Breakdown of current MRR sources: 85% from existing maintenance contracts, 15% projected from high-probability pipeline</Text>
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
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={revenueMix}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : '0'}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {revenueMix.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => value ? `$${(Number(value) / 1000).toFixed(1)}K` : ''} />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </SimpleGrid>

      {/* Active Projects Table */}
      <Paper p="md" withBorder>
        <Title order={4} mb="md">Active Maintenance Contracts</Title>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th style={{ color: '#212529' }}>Project</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Customer</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Monthly Revenue</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Months Remaining</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Lifetime Value</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Renewal Probability</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {contracts.slice(0, 10).map((contract) => (
              <Table.Tr key={contract.id}>
                <Table.Td>{contract.projectName}</Table.Td>
                <Table.Td>{contract.customer}</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${contract.monthlyRevenue.toLocaleString()}</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>{contract.monthsRemaining}</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${(contract.lifetimeValueRemaining / 1000).toFixed(0)}K</Table.Td>
                <Table.Td>
                  <Badge color={
                    contract.renewalProbability === 'High' ? 'green' :
                    contract.renewalProbability === 'Medium' ? 'yellow' : 'red'
                  }>
                    {contract.renewalProbability}
                  </Badge>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Drill-Down Panel */}
      {selectedTerm && (
        <ServiceTermPanel
          opened={drillDownOpen}
          onClose={() => setDrillDownOpen(false)}
          contracts={termGroups[selectedTerm]}
        />
      )}
    </Container>
  );
}
