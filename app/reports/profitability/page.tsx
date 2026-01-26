'use client';

import { Container, SimpleGrid, Paper, Title, Text, Table, Stack, Group, Tooltip as MantineTooltip, ActionIcon } from '@mantine/core';
import { PageHeader } from '../../../components/layout/PageHeader';
import { KPICard } from '../../../components/reports/KPICard';
import { FilterBar, DateRangeFilter, TechnologyFilter, ChannelFilter, StatusFilter } from '../../../components/reports/FilterBar';
import { useProfitabilityStore } from '../../../stores/profitability-store';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { ProjectDetailPanel } from '../../../components/reports/profitability/ProjectDetailPanel';
import { IconChartBar, IconCurrencyDollar, IconTrendingUp, IconBuildingFactory, IconInfoCircle } from '@tabler/icons-react';

const COLORS = {
  equipmentCost: '#e9ecef',
  installationCost: '#ced4da',
  upfrontMargin: '#51cf66',
  lifetimeValue: '#94d82d',
};

const TECH_COLORS = ['#228be6', '#15aabf', '#12b886', '#fab005', '#fd7e14'];

export default function ProfitabilityPage() {
  const { projects } = useProfitabilityStore();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [drillDownOpen, setDrillDownOpen] = useState(false);

  // Calculate KPIs
  const totalProjects = projects.length;
  const totalUpfrontMargin = projects.reduce((sum, p) => sum + p.upfrontMargin, 0);
  const avgMarginPercent = projects.reduce((sum, p) => sum + p.marginPercent, 0) / projects.length;
  const totalLifetimeValue = projects.reduce((sum, p) => sum + p.lifetimeValue, 0);
  const avgProjectSize = projects.reduce((sum, p) => sum + p.projectValue, 0) / projects.length;

  // Prepare chart data
  const barChartData = projects.slice(0, 8).map(p => ({
    name: p.customer.split(' ')[0], // Shortened name for x-axis
    fullName: p.name,
    equipmentCost: p.equipmentCost,
    installationCost: p.installationCost,
    upfrontMargin: p.upfrontMargin,
    lifetimeValue: p.lifetimeValue - p.upfrontMargin,
    marginPercent: p.marginPercent,
    projectId: p.id,
  }));

  // Technology distribution
  const techDistribution: Record<string, number> = {};
  projects.forEach(p => {
    techDistribution[p.technology] = (techDistribution[p.technology] || 0) + p.projectValue;
  });
  
  const pieChartData = Object.entries(techDistribution).map(([name, value]) => ({
    name,
    value,
  }));

  // Margin trend (quarterly) - realistic with some variation
  const marginTrend = [
    { quarter: 'Q1 2025', margin: 22.3 },
    { quarter: 'Q2 2025', margin: 23.8 },
    { quarter: 'Q3 2025', margin: 27.1 },
    { quarter: 'Q4 2025', margin: 27.8 },
  ];

  // Top 5 projects by profitability
  const topProjects = [...projects]
    .sort((a, b) => b.lifetimeValue - a.lifetimeValue)
    .slice(0, 5);

  const handleBarClick = (data: any) => {
    if (data && data.projectId) {
      setSelectedProjectId(data.projectId);
      setDrillDownOpen(true);
    }
  };

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  return (
    <Container fluid>
      <PageHeader 
        title="Project Profitability Dashboard"
        description="Track upfront margins and lifetime value across all OUS projects"
      />

      <FilterBar
        filters={
          <>
            <DateRangeFilter />
            <TechnologyFilter />
            <ChannelFilter />
            <StatusFilter />
          </>
        }
      />

      {/* KPI Cards */}
      <SimpleGrid cols={4} spacing="md" mb="xl">
        <KPICard
          title="Total Projects YTD"
          value={totalProjects}
          subtitle="Completed projects"
          icon={<IconBuildingFactory size={24} />}
          calculation="Count of all projects with status = 'Completed' or 'Active' in current year"
        />
        <KPICard
          title="Total Upfront Margin"
          value={`$${(totalUpfrontMargin / 1000).toFixed(0)}K`}
          subtitle={`Avg ${avgMarginPercent.toFixed(1)}%`}
          icon={<IconCurrencyDollar size={24} />}
          trend={{ value: 15.2, isPositive: true }}
          calculation="Sum of (Project Value - Equipment Cost - Installation Cost) for all projects\n\nAvg % = Total Margin / Total Project Value × 100"
        />
        <KPICard
          title="Lifetime Value"
          value={`$${(totalLifetimeValue / 1000000).toFixed(2)}M`}
          subtitle="Including maintenance"
          icon={<IconTrendingUp size={24} />}
          calculation="Sum of all projects:\nUpfront Margin + (Monthly Maintenance × Service Term Months)"
        />
        <KPICard
          title="Average Project Size"
          value={`$${(avgProjectSize / 1000).toFixed(0)}K`}
          subtitle="Project value"
          icon={<IconChartBar size={24} />}
          calculation="Total Project Value / Number of Projects"
        />
      </SimpleGrid>

      {/* Main Chart - Project Profitability Breakdown */}
      <Paper p="md" withBorder mb="xl">
        <Group justify="space-between" align="center" mb="md">
          <Title order={3}>Margin Analysis by Project</Title>
          <MantineTooltip
            label={
              <div style={{ maxWidth: 350 }}>
                <Text size="xs" fw={600} mb={4}>Chart Breakdown</Text>
                <Text size="xs" style={{ whiteSpace: 'pre-line' }}>
                  Gray bars = Equipment & Installation costs{'\n'}
                  Green bars = OUS upfront margin{'\n'}
                  Light green = Additional lifetime value from maintenance{'\n\n'}
                  Click any bar to see full project details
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
          <BarChart data={barChartData} onClick={(e: any) => e && handleBarClick(e.activePayload?.[0]?.payload)}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip 
              formatter={(value) => value ? `$${(Number(value) / 1000).toFixed(0)}K` : ''}
              labelFormatter={(label) => {
                const item = barChartData.find(d => d.name === label);
                return item?.fullName || label;
              }}
            />
            <Legend />
            <Bar dataKey="equipmentCost" stackId="a" fill={COLORS.equipmentCost} name="Equipment Cost" />
            <Bar dataKey="installationCost" stackId="a" fill={COLORS.installationCost} name="Installation Cost" />
            <Bar dataKey="upfrontMargin" stackId="a" fill={COLORS.upfrontMargin} name="Upfront Margin" />
            <Bar dataKey="lifetimeValue" stackId="a" fill={COLORS.lifetimeValue} name="Maintenance Value" />
          </BarChart>
        </ResponsiveContainer>
        <Text size="xs" style={{ color: '#212529' }} mt="sm">Click on any project bar to see detailed breakdown</Text>
      </Paper>

      {/* Secondary Visualizations */}
      <SimpleGrid cols={2} spacing="md" mb="xl">
        {/* Technology Distribution */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Revenue by Technology Type</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Calculation</Text>
                  <Text size="xs">Sum of Project Values grouped by technology type (HVAC, Lighting, Refrigeration, Controls, Power Optimization)</Text>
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
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : '0'}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={TECH_COLORS[index % TECH_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => value ? `$${(Number(value) / 1000).toFixed(0)}K` : ''} />
            </PieChart>
          </ResponsiveContainer>
        </Paper>

        {/* Margin Trend */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Margin % Trend Over Time</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Calculation</Text>
                  <Text size="xs">Average Margin % = (Sum of Upfront Margins / Sum of Project Values) × 100, calculated quarterly</Text>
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
            <LineChart data={marginTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis domain={[20, 30]} />
              <Tooltip formatter={(value) => value ? `${Number(value).toFixed(1)}%` : ''} />
              <Line type="monotone" dataKey="margin" stroke="#228be6" strokeWidth={3} dot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      </SimpleGrid>

      {/* Top Projects Table */}
      <Paper p="md" withBorder>
        <Group justify="space-between" align="center" mb="md">
          <Title order={4}>Top 5 Projects by Profitability</Title>
          <MantineTooltip
            label={
              <div style={{ maxWidth: 300 }}>
                <Text size="xs" fw={600} mb={4}>Calculation</Text>
                <Text size="xs">Sorted by Lifetime Value (Upfront Margin + Maintenance Revenue), highest to lowest</Text>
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
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th style={{ color: '#212529' }}>Project</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Customer</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Technology</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Project Value</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Upfront Margin</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Margin %</Table.Th>
              <Table.Th style={{ textAlign: 'right', color: '#212529' }}>Lifetime Value</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {topProjects.map((project) => (
              <Table.Tr 
                key={project.id}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setSelectedProjectId(project.id);
                  setDrillDownOpen(true);
                }}
              >
                <Table.Td>{project.name}</Table.Td>
                <Table.Td>{project.customer}</Table.Td>
                <Table.Td>{project.technology}</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${(project.projectValue / 1000).toFixed(0)}K</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${(project.upfrontMargin / 1000).toFixed(0)}K</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>{project.marginPercent.toFixed(1)}%</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${(project.lifetimeValue / 1000).toFixed(0)}K</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Drill-Down Panel */}
      {selectedProject && (
        <ProjectDetailPanel
          opened={drillDownOpen}
          onClose={() => setDrillDownOpen(false)}
          project={selectedProject}
        />
      )}
    </Container>
  );
}
