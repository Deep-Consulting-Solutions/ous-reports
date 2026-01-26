'use client';

import { Container, Title, Text, SimpleGrid, Paper, Stack, Group } from '@mantine/core';
import { 
  IconChartBar, 
  IconCalendarDollar, 
  IconCash, 
  IconChartPie, 
  IconChecklist,
  IconArrowRight
} from '@tabler/icons-react';
import Link from 'next/link';

const reports = [
  {
    href: '/reports/profitability',
    title: 'Project Profitability',
    description: 'Track upfront margins and lifetime value across all projects',
    icon: IconChartBar,
    color: 'blue',
    metrics: ['$1.4M Total Margin', '26.3% Avg Margin', '8 Projects YTD'],
  },
  {
    href: '/reports/revenue-forecast',
    title: 'Revenue Forecast',
    description: 'Model and forecast 2-20 year residual revenue streams',
    icon: IconCalendarDollar,
    color: 'green',
    metrics: ['$47.8K MRR', '$4.2M Lifetime Value', '12 Active Projects'],
  },
  {
    href: '/reports/cash-flow',
    title: 'Cash Flow Forecasting',
    description: 'Predict cash needs and investor payment timing',
    icon: IconCash,
    color: 'teal',
    metrics: ['$289K Current Cash', '$387K Deployed', '$542K Expected'],
  },
  {
    href: '/reports/pipeline',
    title: 'Sales Pipeline Quality',
    description: 'Weighted pipeline value and conversion analysis',
    icon: IconChartPie,
    color: 'violet',
    metrics: ['$2.4M Gross Pipeline', '$876K Weighted', '23 Opportunities'],
  },
  {
    href: '/reports/projects',
    title: 'Project Status',
    description: 'Real-time project execution tracking and issue management',
    icon: IconChecklist,
    color: 'orange',
    metrics: ['11 Active Projects', '7 On Track', '3 Delayed'],
  },
];

export default function HomePage() {
  return (
    <Container fluid>
      <Stack gap="xl" py="xl">
        <div>
          <Title order={1}>OUS Reports Dashboard</Title>
          <Text size="lg" style={{ color: '#212529' }} mt="xs">
            Business Intelligence for Energy-as-a-Service Operations
          </Text>
        </div>

        <SimpleGrid cols={2} spacing="lg">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <Paper
                key={report.href}
                p="xl"
                withBorder
                component={Link}
                href={report.href}
                style={{
                  cursor: 'pointer',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.2s',
                }}
              >
                <Stack gap="md">
                  <Group justify="space-between">
                    <Icon size={40} style={{ color: `var(--mantine-color-${report.color}-6)` }} />
                    <IconArrowRight size={24} style={{ color: 'var(--mantine-color-gray-9)' }} />
                  </Group>
                  
                  <div>
                    <Title order={3} mb="xs">{report.title}</Title>
                    <Text size="sm" style={{ color: '#212529' }}>{report.description}</Text>
                  </div>
                  
                  <Group gap="lg">
                    {report.metrics.map((metric, idx) => (
                      <div key={idx}>
                        <Text size="xs" style={{ color: '#212529' }}>{metric.split(' ')[0]}</Text>
                        <Text size="sm" fw={600} style={{ color: '#212529' }}>{metric.split(' ').slice(1).join(' ')}</Text>
                      </div>
                    ))}
                  </Group>
                </Stack>
              </Paper>
            );
          })}
        </SimpleGrid>

        <Paper p="xl" withBorder style={{ backgroundColor: 'var(--mantine-color-blue-0)' }}>
          <Title order={3} mb="md">About This Dashboard</Title>
          <Text size="sm" style={{ color: '#212529' }}>
            This dashboard addresses critical reporting gaps identified in OUS operations. Each report provides
            actionable insights into different aspects of the Energy-as-a-Service business model, from project
            profitability to cash flow forecasting. Click any report above to explore detailed metrics and
            interactive visualizations.
          </Text>
        </Paper>
      </Stack>
    </Container>
  );
}
