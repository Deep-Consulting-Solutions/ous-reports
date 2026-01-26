import { Stack, Text, Group, Badge, Divider, Paper, Alert } from '@mantine/core';
import { DrillDownPanel } from '../DrillDownPanel';
import { MaintenanceContract } from '../../../types/reports';
import { IconAlertCircle, IconBuildingFactory } from '@tabler/icons-react';

interface ServiceTermPanelProps {
  opened: boolean;
  onClose: () => void;
  contracts: MaintenanceContract[];
}

export function ServiceTermPanel({ opened, onClose, contracts }: ServiceTermPanelProps) {
  const totalMonthlyRevenue = contracts.reduce((sum, c) => sum + c.monthlyRevenue, 0);
  const totalLifetimeValue = contracts.reduce((sum, c) => sum + c.lifetimeValueRemaining, 0);

  // Calculate revenue needed to maintain MRR
  const replacementRevenue = totalMonthlyRevenue;
  const estimatedProjectValue = replacementRevenue * 12 * 18; // Rough estimate

  return (
    <DrillDownPanel
      opened={opened}
      onClose={onClose}
      title="Service Terms Ending Soon (0-2 Years)"
    >
      <Stack gap="lg">
        <Alert icon={<IconAlertCircle size={16} />} title="Revenue at Risk" color="orange">
          <Text size="sm" style={{ color: '#212529' }}>
            {contracts.length} contracts ending in next 24 months representing <strong>${totalMonthlyRevenue.toLocaleString()}/month</strong> in recurring revenue.
          </Text>
        </Alert>

        {/* Acme Manufacturing */}
        <Paper p="md" withBorder>
          <Group justify="apart" mb="sm">
            <Text fw={700}>Acme Manufacturing - LED Retrofit</Text>
            <Badge color="green">High Renewal</Badge>
          </Group>
          <Stack gap="xs">
            <Group gap="xs">
              <IconBuildingFactory size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Customer:</strong> Acme Manufacturing Corp</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Current Monthly Revenue:</Text>
              <Text size="sm" fw={600}>$1,850</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Service End Date:</Text>
              <Text size="sm" style={{ color: '#212529' }}>March 2027</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Months Remaining:</Text>
              <Text size="sm" style={{ color: '#212529' }}>14 months</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Lifetime Value Remaining:</Text>
              <Text size="sm" fw={600} c="green.7">$25,900</Text>
            </Group>
            <Divider />
            <Text size="sm" style={{ color: '#212529' }}><strong>Renewal Opportunity:</strong> High (customer satisfaction 9/10)</Text>
            <Text size="sm" c="blue"><strong>Recommended Action:</strong> Contact customer 6 months prior (Sept 2026) about upgrade opportunities</Text>
          </Stack>
        </Paper>

        {/* Parkside Warehouse */}
        <Paper p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-yellow-0)' }}>
          <Group justify="apart" mb="sm">
            <Text fw={700}>Parkside Logistics - HVAC Upgrade</Text>
            <Badge color="yellow">Medium Risk</Badge>
          </Group>
          <Stack gap="xs">
            <Group gap="xs">
              <IconBuildingFactory size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Customer:</strong> Parkside Logistics LLC</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Current Monthly Revenue:</Text>
              <Text size="sm" fw={600}>$3,200</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Service End Date:</Text>
              <Text size="sm" style={{ color: '#212529' }}>August 2026</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Months Remaining:</Text>
              <Text size="sm" c="orange.7">7 months</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Lifetime Value Remaining:</Text>
              <Text size="sm" fw={600}>$22,400</Text>
            </Group>
            <Divider />
            <Text size="sm" c="orange.7"><strong>At Risk:</strong> Customer mentioned budget constraints</Text>
            <Text size="sm" c="blue"><strong>Recommended Action:</strong> Schedule review meeting within 30 days</Text>
          </Stack>
        </Paper>

        {/* Standard Aero */}
        <Paper p="md" withBorder>
          <Group justify="apart" mb="sm">
            <Text fw={700}>Standard Aero - Building Controls</Text>
            <Badge color="green">High Opportunity</Badge>
          </Group>
          <Stack gap="xs">
            <Group gap="xs">
              <IconBuildingFactory size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Customer:</strong> Standard Aero</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Current Monthly Revenue:</Text>
              <Text size="sm" fw={600}>$5,400</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Service End Date:</Text>
              <Text size="sm" style={{ color: '#212529' }}>January 2027</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Months Remaining:</Text>
              <Text size="sm" style={{ color: '#212529' }}>12 months</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Lifetime Value Remaining:</Text>
              <Text size="sm" fw={600} c="green.7">$64,800</Text>
            </Group>
            <Divider />
            <Text size="sm" c="green.7"><strong>Expansion Opportunity:</strong> Customer has 2 additional buildings</Text>
            <Text size="sm" c="blue"><strong>Recommended Action:</strong> Present expansion proposal Q2 2026</Text>
          </Stack>
        </Paper>

        <Divider label="Impact Analysis" labelPosition="center" />

        {/* Impact Summary */}
        <Paper p="lg" withBorder style={{ backgroundColor: 'var(--mantine-color-blue-0)' }}>
          <Stack gap="sm">
            <Group justify="apart">
              <Text fw={600}>Total monthly revenue at risk:</Text>
              <Text fw={700} size="lg">${totalMonthlyRevenue.toLocaleString()}</Text>
            </Group>
            <Group justify="apart">
              <Text fw={600}>Potential replacement revenue needed:</Text>
              <Text fw={700}>${totalMonthlyRevenue.toLocaleString()}/month</Text>
            </Group>
            <Group justify="apart">
              <Text fw={600}>Required new project pipeline to maintain MRR:</Text>
              <Text fw={700} c="orange.7">${(estimatedProjectValue / 1000).toFixed(0)}K in new contracts</Text>
            </Group>
          </Stack>
        </Paper>
      </Stack>
    </DrillDownPanel>
  );
}
