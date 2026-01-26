import { Stack, Text, Group, Badge, Paper, Table, Divider } from '@mantine/core';
import { DrillDownPanel } from '../DrillDownPanel';

interface CapitalDeployedPanelProps {
  opened: boolean;
  onClose: () => void;
}

export function CapitalDeployedPanel({ opened, onClose }: CapitalDeployedPanelProps) {
  const projects = [
    {
      project: 'Intel Phase 2 Lighting',
      stage: 'Awaiting 50% Advance',
      deployed: 187500,
      recovery: 187500,
      days: 12,
      status: 'Invoice submitted 1/10, expected payment 1/22',
      risk: 'Low',
    },
    {
      project: 'Standard Aero HVAC',
      stage: 'In Progress',
      deployed: 98000,
      recovery: 0,
      days: 45,
      status: '50% advance deployed, equipment ordered, installation scheduled 2/15',
      risk: 'Medium',
    },
    {
      project: 'Gordon Food Refrigeration',
      stage: 'Awaiting Final Payment',
      deployed: 101500,
      recovery: 421500,
      days: 8,
      status: 'Completion cert submitted 1/12, includes $320K profit',
      risk: 'No Risk',
    },
  ];

  const total = {
    deployed: 387000,
    recovery: 609000,
  };

  return (
    <DrillDownPanel
      opened={opened}
      onClose={onClose}
      title="Capital Deployed - Projects Awaiting Payment"
    >
      <Stack gap="lg">
        <Paper p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-blue-0)' }}>
          <Text size="sm" style={{ color: '#212529' }}>
            Capital deployed in active projects awaiting investor payments or project completion.
          </Text>
        </Paper>

        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Project</Table.Th>
              <Table.Th>Stage</Table.Th>
              <Table.Th>Deployed</Table.Th>
              <Table.Th>Recovery</Table.Th>
              <Table.Th>Days</Table.Th>
              <Table.Th>Status</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {projects.map((p, idx) => (
              <Table.Tr key={idx}>
                <Table.Td><Text size="sm" fw={600}>{p.project}</Text></Table.Td>
                <Table.Td><Text size="sm" style={{ color: '#212529' }}>{p.stage}</Text></Table.Td>
                <Table.Td><Text size="sm" style={{ color: '#212529' }}>${(p.deployed / 1000).toFixed(0)}K</Text></Table.Td>
                <Table.Td><Text size="sm" style={{ color: '#212529' }}>${(p.recovery / 1000).toFixed(0)}K</Text></Table.Td>
                <Table.Td><Text size="sm" style={{ color: '#212529' }}>{p.days} days</Text></Table.Td>
                <Table.Td><Text size="xs" style={{ color: '#212529' }}>{p.status}</Text></Table.Td>
              </Table.Tr>
            ))}
            <Table.Tr style={{ backgroundColor: 'var(--mantine-color-gray-1)' }}>
              <Table.Td><Text fw={700}>Total</Text></Table.Td>
              <Table.Td></Table.Td>
              <Table.Td><Text fw={700}>${(total.deployed / 1000).toFixed(0)}K</Text></Table.Td>
              <Table.Td><Text fw={700}>${(total.recovery / 1000).toFixed(0)}K</Text></Table.Td>
              <Table.Td></Table.Td>
              <Table.Td></Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>

        <Divider label="Risk Assessment" labelPosition="center" />

        <Stack gap="sm">
          <Group justify="apart">
            <Text size="sm" style={{ color: '#212529' }}>🟢 Low Risk:</Text>
            <Text size="sm" fw={600}>$289K (Intel - invoice submitted, investor approved)</Text>
          </Group>
          <Group justify="apart">
            <Text size="sm" style={{ color: '#212529' }}>🟡 Medium Risk:</Text>
            <Text size="sm" fw={600}>$98K (Standard Aero - installation dependent)</Text>
          </Group>
          <Group justify="apart">
            <Text size="sm" style={{ color: '#212529' }}>🔴 No Risk:</Text>
            <Text size="sm" fw={600}>$101K (Gordon - completion cert submitted)</Text>
          </Group>
        </Stack>

        <Divider label="Investor Payment History" labelPosition="center" />

        <Paper p="md" withBorder>
          <Stack gap="xs">
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Avg days to 50% advance payment:</Text>
              <Text size="sm" fw={600}>8 days</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Avg days to final payment:</Text>
              <Text size="sm" fw={600}>12 days</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Most reliable investor:</Text>
              <Text size="sm" fw={600}>ABC Capital (avg 6 days)</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Slowest investor:</Text>
              <Text size="sm" fw={600}>XYZ Funding (avg 18 days)</Text>
            </Group>
          </Stack>
        </Paper>

        <Divider label="Capital Efficiency Metrics" labelPosition="center" />

        <Paper p="lg" withBorder style={{ backgroundColor: 'var(--mantine-color-green-0)' }}>
          <Stack gap="sm">
            <Group justify="apart">
              <Text fw={600}>Average capital turnover:</Text>
              <Text fw={700}>47 days</Text>
            </Group>
            <Group justify="apart">
              <Text fw={600}>Return on deployed capital:</Text>
              <Text fw={700} c="green.7">186% (avg)</Text>
            </Group>
            <Group justify="apart">
              <Text fw={600}>Total capital recovered YTD:</Text>
              <Text fw={700} c="green.7">$3.2M</Text>
            </Group>
          </Stack>
        </Paper>
      </Stack>
    </DrillDownPanel>
  );
}
