import { Stack, Text, Group, Badge, Divider, Paper, Alert, List } from '@mantine/core';
import { DrillDownPanel } from '../DrillDownPanel';
import { Opportunity } from '../../../types/reports';
import { IconAlertTriangle } from '@tabler/icons-react';

interface StuckDealsPanelProps {
  opened: boolean;
  onClose: () => void;
  deals: Opportunity[];
}

export function StuckDealsPanel({ opened, onClose, deals }: StuckDealsPanelProps) {
  // Hardcoded stuck deals as per plan
  const stuckDeals = [
    {
      name: 'Metro Data Center - Power Optimization',
      value: 425000,
      stage: 'Proposal Sent',
      daysInStage: 67,
      avgDays: 21,
      lastActivity: 'Email sent 12/15/25, no response',
      issue: 'CFO concerned about effective interest rate calculations',
      action: 'Schedule call to address financial concerns, offer alternative payment structure',
      owner: 'Sarah Chen',
      priority: 'High',
    },
    {
      name: 'Pinnacle Manufacturing - Comprehensive Retrofit',
      value: 1200000,
      stage: 'MOU/Contract Negotiation',
      daysInStage: 89,
      avgDays: 30,
      lastActivity: 'Contract redlines from legal team 1/5/26',
      issue: 'Customer wants performance guarantees OUS typically doesn\'t offer',
      action: 'Escalate to Fritz for strategic decision',
      owner: 'David Thurnau',
      priority: 'High',
      note: 'Mega deal',
    },
    {
      name: 'Springfield School District - HVAC Upgrade',
      value: 185000,
      stage: 'Proposal Development',
      daysInStage: 42,
      avgDays: 14,
      lastActivity: 'Waiting on utility bill data from customer',
      issue: 'Customer slow to provide required information',
      action: 'Send follow-up with deadline, flag as low priority if no response',
      owner: 'Jenna Rodriguez',
      priority: 'Medium',
    },
    {
      name: 'Gordon Food Service - Additional Facilities',
      value: 650000,
      stage: 'Information Gathering',
      daysInStage: 35,
      avgDays: 10,
      lastActivity: 'Site visits completed, awaiting customer approval for engineering audit',
      issue: 'Waiting on MOU signature for engineering assessment',
      action: 'Leverage success of Phase 1, send MOU reminder',
      owner: 'Robert Kim',
      priority: 'Low',
      note: 'Warm relationship',
    },
  ];

  return (
    <DrillDownPanel
      opened={opened}
      onClose={onClose}
      title="Stuck Deals Analysis"
    >
      <Stack gap="lg">
        <Alert icon={<IconAlertTriangle size={16} />} title="Deals Requiring Attention" color="orange">
          <Text size="sm" style={{ color: '#212529' }}>
            {stuckDeals.length} opportunities are in their current stage longer than 2x the average time. 
            Immediate action needed to prevent deal loss.
          </Text>
        </Alert>

        {stuckDeals.map((deal, idx) => (
          <Paper 
            key={idx} 
            p="md" 
            withBorder 
            style={{ 
              backgroundColor: deal.priority === 'High' ? 'var(--mantine-color-red-0)' : 
                             deal.priority === 'Medium' ? 'var(--mantine-color-yellow-0)' : 'white' 
            }}
          >
            <Group justify="apart" mb="sm">
              <Text fw={700}>{idx + 1}. {deal.name}</Text>
              <Badge color={deal.priority === 'High' ? 'red' : deal.priority === 'Medium' ? 'yellow' : 'green'}>
                {deal.priority} Priority {deal.note && `(${deal.note})`}
              </Badge>
            </Group>
            
            <Stack gap="xs">
              <Group justify="apart">
                <Text size="sm" style={{ color: '#212529' }}><strong>Value:</strong></Text>
                <Text size="sm" fw={600}>${deal.value.toLocaleString()}</Text>
              </Group>
              <Group justify="apart">
                <Text size="sm" style={{ color: '#212529' }}><strong>Stage:</strong></Text>
                <Text size="sm" style={{ color: '#212529' }}>{deal.stage}</Text>
              </Group>
              <Group justify="apart">
                <Text size="sm" style={{ color: '#212529' }}><strong>Days in Stage:</strong></Text>
                <Text size="sm" c="red">{deal.daysInStage} days (avg is {deal.avgDays} days)</Text>
              </Group>
              <Divider />
              <Text size="sm" style={{ color: '#212529' }}><strong>Last Activity:</strong> {deal.lastActivity}</Text>
              <Text size="sm" c="orange.7"><strong>Issue:</strong> {deal.issue}</Text>
              <Text size="sm" c="blue.7"><strong>Recommended Action:</strong> {deal.action}</Text>
              <Text size="sm" style={{ color: '#212529' }}><strong>Owner:</strong> {deal.owner}</Text>
            </Stack>
          </Paper>
        ))}

        <Divider label="Pipeline Health Score" labelPosition="center" />

        <Paper p="lg" withBorder style={{ backgroundColor: 'var(--mantine-color-blue-0)' }}>
          <Group justify="center" mb="md">
            <Text size="2rem" fw={900} c="blue.7">72/100</Text>
            <Text size="lg" style={{ color: '#212529' }}>(Good)</Text>
          </Group>
          
          <Stack gap="xs">
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Velocity:</Text>
              <Text size="sm" c="green.7" fw={600}>Good (average days per stage within targets)</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Conversion:</Text>
              <Text size="sm" c="orange.7" fw={600}>Needs Improvement (21% proposal→MOU vs. 30% target)</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Quality:</Text>
              <Text size="sm" c="green.7" fw={600}>Strong (71% high/medium margin deals)</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Coverage:</Text>
              <Text size="sm" c="green.7" fw={600}>Excellent (3.2x quarterly revenue target)</Text>
            </Group>
          </Stack>
        </Paper>
      </Stack>
    </DrillDownPanel>
  );
}
