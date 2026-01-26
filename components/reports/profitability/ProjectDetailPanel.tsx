import { Stack, Text, Group, Badge, Divider, Paper, Table, Timeline } from '@mantine/core';
import { DrillDownPanel } from '../DrillDownPanel';
import { Project } from '../../../types/reports';
import { IconCalendar, IconCurrencyDollar, IconBuildingFactory, IconUser, IconCheck } from '@tabler/icons-react';

interface ProjectDetailPanelProps {
  opened: boolean;
  onClose: () => void;
  project: Project;
}

export function ProjectDetailPanel({ opened, onClose, project }: ProjectDetailPanelProps) {
  // Calculate additional metrics
  const subtotal = project.equipmentCost + project.installationCost;
  const projectMgmtFee = subtotal * 0.05;
  const projectMargin = subtotal * 0.15;
  const fundingMargin = (subtotal + projectMgmtFee + projectMargin) * 0.08;
  const rebates = subtotal * 0.07; // Estimated
  const amountFinanced = subtotal + projectMgmtFee + projectMargin + fundingMargin - rebates;
  
  const maintenanceRevenue = project.maintenanceMonthly * project.serviceTerm;
  const thirdPartyCosts = maintenanceRevenue * 0.50; // Estimated
  const netMaintenanceMargin = maintenanceRevenue - thirdPartyCosts;

  return (
    <DrillDownPanel
      opened={opened}
      onClose={onClose}
      title="Project Detail"
    >
      <Stack gap="lg">
        {/* Project Overview */}
        <Paper p="md" withBorder>
          <Group justify="apart" mb="sm">
            <Text fw={700} size="lg">{project.name}</Text>
            <Badge color={project.status === 'Completed' ? 'green' : 'blue'}>
              {project.status}
            </Badge>
          </Group>
          
          <Stack gap="xs">
            <Group gap="xs">
              <IconBuildingFactory size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Customer:</strong> {project.customer}</Text>
            </Group>
            <Group gap="xs">
              <IconCurrencyDollar size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Project Value:</strong> ${project.projectValue.toLocaleString()}</Text>
            </Group>
            <Group gap="xs">
              <IconUser size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Project Manager:</strong> {project.projectManager}</Text>
            </Group>
            <Text size="sm" style={{ color: '#212529' }}><strong>Technology:</strong> {project.technology}</Text>
            <Text size="sm" style={{ color: '#212529' }}><strong>Channel:</strong> {project.channel}</Text>
            {project.completedDate && (
              <Group gap="xs">
                <IconCalendar size={16} />
                <Text size="sm" style={{ color: '#212529' }}><strong>Completed:</strong> {new Date(project.completedDate).toLocaleDateString()}</Text>
              </Group>
            )}
          </Stack>
        </Paper>

        <Divider label="Financial Breakdown" labelPosition="center" />

        {/* Financial Breakdown */}
        <Paper p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-blue-0)' }}>
          <Text fw={600} mb="md">Cost Build-Up & Margins</Text>
          <Table>
            <Table.Tbody>
              <Table.Tr>
                <Table.Td>Equipment Costs:</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${project.equipmentCost.toLocaleString()}</Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td>Installation Costs:</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${project.installationCost.toLocaleString()}</Table.Td>
              </Table.Tr>
              <Table.Tr style={{ borderTop: '1px solid #dee2e6' }}>
                <Table.Td><strong>Subtotal:</strong></Table.Td>
                <Table.Td style={{ textAlign: 'right' }}><strong>${subtotal.toLocaleString()}</strong></Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td style={{ paddingLeft: '2rem' }}>Project Mgmt Fee (5%):</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${projectMgmtFee.toLocaleString(undefined, { maximumFractionDigits: 0 })}</Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td style={{ paddingLeft: '2rem' }}>Project Margin (15%):</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${projectMargin.toLocaleString(undefined, { maximumFractionDigits: 0 })}</Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td style={{ paddingLeft: '2rem' }}>Funding Margin (8%):</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>${fundingMargin.toLocaleString(undefined, { maximumFractionDigits: 0 })}</Table.Td>
              </Table.Tr>
              <Table.Tr style={{ backgroundColor: 'var(--mantine-color-green-0)' }}>
                <Table.Td><strong>Total Upfront Margin:</strong></Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>
                  <strong style={{ color: 'var(--mantine-color-green-8)' }}>
                    ${project.upfrontMargin.toLocaleString()} ({project.marginPercent}%)
                  </strong>
                </Table.Td>
              </Table.Tr>
              <Table.Tr>
                <Table.Td>Utility Rebates:</Table.Td>
                <Table.Td style={{ textAlign: 'right' }}>-${rebates.toLocaleString(undefined, { maximumFractionDigits: 0 })}</Table.Td>
              </Table.Tr>
              <Table.Tr style={{ borderTop: '2px solid #dee2e6' }}>
                <Table.Td><strong>Amount Financed:</strong></Table.Td>
                <Table.Td style={{ textAlign: 'right' }}><strong>${amountFinanced.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></Table.Td>
              </Table.Tr>
            </Table.Tbody>
          </Table>
        </Paper>

        <Divider label="Maintenance Revenue" labelPosition="center" />

        {/* Maintenance Revenue */}
        <Paper p="md" withBorder>
          <Text fw={600} mb="md">Recurring Revenue Stream</Text>
          <Stack gap="xs">
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Monthly Maintenance Fee:</Text>
              <Text size="sm" fw={600}>${project.maintenanceMonthly.toLocaleString()}</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Service Term:</Text>
              <Text size="sm" fw={600}>{project.serviceTerm} months ({Math.round(project.serviceTerm / 12)} years)</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Total Maintenance Revenue:</Text>
              <Text size="sm" fw={600}>${maintenanceRevenue.toLocaleString()}</Text>
            </Group>
            <Group justify="apart">
              <Text size="sm" style={{ color: '#212529' }}>Est. 3rd Party Costs:</Text>
              <Text size="sm" style={{ color: '#212529' }}>-${thirdPartyCosts.toLocaleString()}</Text>
            </Group>
            <Divider />
            <Group justify="apart">
              <Text fw={600}>Net Maintenance Margin:</Text>
              <Text fw={700} c="green.7">${netMaintenanceMargin.toLocaleString()}</Text>
            </Group>
          </Stack>
        </Paper>

        {/* Total Lifetime Value */}
        <Paper p="lg" withBorder style={{ backgroundColor: 'var(--mantine-color-blue-0)' }}>
          <Group justify="apart">
            <Text size="lg" fw={600}>Total Project Lifetime Value:</Text>
            <Text size="xl" fw={900} c="blue.7">${project.lifetimeValue.toLocaleString()}</Text>
          </Group>
        </Paper>

        {/* Project Timeline */}
        {project.status === 'Completed' && project.completedDate && (
          <>
            <Divider label="Project Timeline" labelPosition="center" />
            <Timeline active={5} bulletSize={24} lineWidth={2}>
              <Timeline.Item bullet={<IconCheck size={12} />} title="Contract Signed">
                <Text style={{ color: '#212529' }} size="sm">
                  {new Date(project.completedDate.getTime() - 90 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                </Text>
              </Timeline.Item>
              <Timeline.Item bullet={<IconCheck size={12} />} title="50% Advance Received">
                <Text style={{ color: '#212529' }} size="sm">
                  {new Date(project.completedDate.getTime() - 83 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                  <br />
                  ${(amountFinanced / 2).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </Text>
              </Timeline.Item>
              <Timeline.Item bullet={<IconCheck size={12} />} title="Equipment Delivered">
                <Text style={{ color: '#212529' }} size="sm">
                  {new Date(project.completedDate.getTime() - 57 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                </Text>
              </Timeline.Item>
              <Timeline.Item bullet={<IconCheck size={12} />} title="Installation Complete">
                <Text style={{ color: '#212529' }} size="sm">
                  {new Date(project.completedDate.getTime() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                </Text>
              </Timeline.Item>
              <Timeline.Item bullet={<IconCheck size={12} />} title="Final Payment">
                <Text style={{ color: '#212529' }} size="sm">
                  {new Date(project.completedDate).toLocaleDateString()}
                  <br />
                  ${(amountFinanced / 2).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </Text>
              </Timeline.Item>
              <Timeline.Item title="Total Days to Payment">
                <Text style={{ color: '#212529' }} size="sm" fw={600}>
                  ~58 days from contract to full payment
                </Text>
              </Timeline.Item>
            </Timeline>
          </>
        )}
      </Stack>
    </DrillDownPanel>
  );
}
