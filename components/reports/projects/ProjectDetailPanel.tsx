import { Stack, Text, Group, Badge, Divider, Paper, Table, Alert, Timeline, List } from '@mantine/core';
import { DrillDownPanel } from '../DrillDownPanel';
import { ActiveProject } from '../../../types/reports';
import { IconAlertTriangle, IconUser, IconCalendar, IconCheck, IconClock, IconBuildingFactory, IconPhone } from '@tabler/icons-react';

interface ProjectDetailPanelOperationalProps {
  opened: boolean;
  onClose: () => void;
  project: ActiveProject;
}

export function ProjectDetailPanelOperational({ opened, onClose, project }: ProjectDetailPanelOperationalProps) {
  // Intel Phase 2 specific data (as per plan)
  const isIntelProject = project.name.includes('Intel');
  
  return (
    <DrillDownPanel
      opened={opened}
      onClose={onClose}
      title={`Project Detail: ${project.name}`}
    >
      <Stack gap="lg">
        {/* Project Overview */}
        <Paper p="md" withBorder>
          <Group justify="apart" mb="sm">
            <Text fw={700} size="lg">{project.name}</Text>
            <Badge 
              color={
                project.health === 'On Track' ? 'green' :
                project.health === 'At Risk' ? 'yellow' :
                project.health === 'Delayed' ? 'red' : 'gray'
              }
              size="lg"
            >
              {project.health}
            </Badge>
          </Group>
          
          <Stack gap="xs">
            <Group gap="xs">
              <IconBuildingFactory size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Customer:</strong> {project.customer}</Text>
            </Group>
            {isIntelProject && (
              <>
                <Text size="sm" style={{ color: '#212529' }}><strong>Technology:</strong> LED Lighting Retrofit (Manufacturing floor)</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Project Value:</strong> $785,000</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Upfront Margin:</strong> $195,000 (24.8%)</Text>
              </>
            )}
            <Group gap="xs">
              <IconUser size={16} />
              <Text size="sm" style={{ color: '#212529' }}><strong>Project Manager:</strong> {project.projectManager}</Text>
            </Group>
          </Stack>
        </Paper>

        {project.health !== 'On Track' && (
          <Alert icon={<IconAlertTriangle size={16} />} title="Status Alert" color="red">
            <Text size="sm" style={{ color: '#212529' }}>
              This project is <strong>{project.health.toUpperCase()}</strong> and requires immediate attention.
            </Text>
          </Alert>
        )}

        <Divider label="Current Situation" labelPosition="center" />

        {/* Current Status */}
        <Paper p="md" withBorder style={{ backgroundColor: project.health === 'Delayed' ? 'var(--mantine-color-red-0)' : 'white' }}>
          <Stack gap="sm">
            <Group justify="apart">
              <Text fw={600}>Stage:</Text>
              <Badge size="lg">{project.stage}</Badge>
            </Group>
            <Group justify="apart">
              <Text fw={600}>Days in Stage:</Text>
              <Text c={project.daysInStage > 30 ? 'red' : 'gray.9'}>{project.daysInStage} days</Text>
            </Group>
            <Group justify="apart">
              <Text fw={600}>Next Milestone:</Text>
              <Text>{project.nextMilestone}</Text>
            </Group>
            <Group justify="apart">
              <Text fw={600}>Milestone Date:</Text>
              <Text c={new Date(project.nextMilestoneDate) < new Date() ? 'red' : 'gray.9'}>
                {new Date(project.nextMilestoneDate).toLocaleDateString()}
                {new Date(project.nextMilestoneDate) < new Date() && ' (OVERDUE)'}
              </Text>
            </Group>
          </Stack>
        </Paper>

        {/* Intel-specific detailed information */}
        {isIntelProject && project.blockerDetails && (
          <>
            <Divider label="Impact Analysis" labelPosition="center" />
            
            <Paper p="md" withBorder>
              <Stack gap="xs">
                <Text size="sm" style={{ color: '#212529' }}>• Installation start date pushed from <strong>Jan 20 → Feb 3</strong></Text>
                <Text size="sm" style={{ color: '#212529' }}>• Project completion pushed from <strong>Feb 10 → Feb 24</strong></Text>
                <Text size="sm" style={{ color: '#212529' }}>• Final payment delayed by <strong>~14 days</strong></Text>
                <Text size="sm" fw={600} c="red">• Cash flow impact: <strong>$392,500 delayed by 2 weeks</strong></Text>
              </Stack>
            </Paper>

            <Divider label="Root Cause" labelPosition="center" />

            <Paper p="md" withBorder>
              <Stack gap="xs">
                <Group gap="xs">
                  <Text size="sm" style={{ color: '#212529' }}><strong>Vendor:</strong> Cree Lighting Solutions</Text>
                </Group>
                <Text size="sm" style={{ color: '#212529' }}><strong>Issue:</strong> Manufacturing facility experienced supply chain delay on driver components</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Communication:</strong> Vendor notified us 1/8, providing weekly updates</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Customer Impact:</strong> Customer notified 1/9, accepted revised timeline</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>New Expected Delivery:</strong> January 29, 2026 (per vendor)</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Days Overdue:</strong> 7 days from original date</Text>
              </Stack>
            </Paper>

            <Divider label="Action Items" labelPosition="center" />

            <Paper p="md" withBorder>
              <Timeline active={2} bulletSize={20} lineWidth={2}>
                <Timeline.Item bullet={<IconCheck size={12} />} title="Notify customer of delay" color="green">
                  <Text style={{ color: '#212529' }} size="sm">Completed 1/9 by David</Text>
                </Timeline.Item>
                <Timeline.Item bullet={<IconCheck size={12} />} title="Negotiate extended installation window" color="green">
                  <Text style={{ color: '#212529' }} size="sm">Completed 1/10 with contractor</Text>
                </Timeline.Item>
                <Timeline.Item bullet={<IconClock size={12} />} title="Confirm new delivery date with vendor" color="yellow">
                  <Text style={{ color: '#212529' }} size="sm">Pending, due 1/23</Text>
                </Timeline.Item>
                <Timeline.Item bullet={<IconClock size={12} />} title="Update investor on revised timeline" color="yellow">
                  <Text style={{ color: '#212529' }} size="sm">Due 1/24</Text>
                </Timeline.Item>
                <Timeline.Item bullet={<IconClock size={12} />} title="Reschedule contractor crew" color="yellow">
                  <Text style={{ color: '#212529' }} size="sm">Due by 1/25</Text>
                </Timeline.Item>
              </Timeline>
            </Paper>

            <Divider label="Contractor Information" labelPosition="center" />

            <Paper p="md" withBorder>
              <Stack gap="xs">
                <Text size="sm" style={{ color: '#212529' }}><strong>Contractor:</strong> Midwest Electrical Services</Text>
                <Group gap="xs">
                  <IconPhone size={16} />
                  <Text size="sm" style={{ color: '#212529' }}><strong>Contact:</strong> John Smith (555-0123)</Text>
                </Group>
                <Text size="sm" style={{ color: '#212529' }}><strong>Availability:</strong> Confirmed for Feb 3-7 installation window</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Backup Plan:</strong> Secondary crew available if further delays</Text>
              </Stack>
            </Paper>

            <Divider label="Equipment Status" labelPosition="center" />

            <Paper p="md" withBorder>
              <Table>
                <Table.Tbody>
                  <Table.Tr>
                    <Table.Td><strong>PO Number:</strong></Table.Td>
                    <Table.Td>PO-2026-0047</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td><strong>Vendor:</strong></Table.Td>
                    <Table.Td>Cree Lighting Solutions</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td><strong>Order Date:</strong></Table.Td>
                    <Table.Td>December 12, 2025</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td><strong>Original Delivery:</strong></Table.Td>
                    <Table.Td>January 15, 2026</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td><strong>Revised Delivery:</strong></Table.Td>
                    <Table.Td style={{ color: 'var(--mantine-color-orange-7)', fontWeight: 600 }}>January 29, 2026</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td><strong>Tracking Status:</strong></Table.Td>
                    <Table.Td>In production, driver components arrived 1/18</Table.Td>
                  </Table.Tr>
                  <Table.Tr>
                    <Table.Td><strong>Contact:</strong></Table.Td>
                    <Table.Td>Sarah Johnson, Account Manager (555-0198)</Table.Td>
                  </Table.Tr>
                </Table.Tbody>
              </Table>
            </Paper>

            <Divider label="Project Timeline" labelPosition="center" />

            <Paper p="md" withBorder>
              <Stack gap="xs">
                <Group gap="xs">
                  <IconCheck size={16} color="green" />
                  <Text size="sm" style={{ color: '#212529' }}><strong>Contract Signed:</strong> Nov 28, 2025</Text>
                </Group>
                <Group gap="xs">
                  <IconCheck size={16} color="green" />
                  <Text size="sm" style={{ color: '#212529' }}><strong>50% Advance Received:</strong> Dec 5, 2025 ($392,500)</Text>
                </Group>
                <Group gap="xs">
                  <IconCheck size={16} color="green" />
                  <Text size="sm" style={{ color: '#212529' }}><strong>Equipment Ordered:</strong> Dec 12, 2025</Text>
                </Group>
                <Group gap="xs">
                  <IconAlertTriangle size={16} color="red" />
                  <Text size="sm" c="red"><strong>Equipment Delivery:</strong> DELAYED (was Jan 15, now Jan 29)</Text>
                </Group>
                <Group gap="xs">
                  <IconClock size={16} color="gray" />
                  <Text size="sm" style={{ color: '#212529' }}><strong>Installation Start:</strong> Feb 3, 2026 (revised from Jan 20)</Text>
                </Group>
                <Group gap="xs">
                  <IconClock size={16} color="gray" />
                  <Text size="sm" style={{ color: '#212529' }}><strong>Installation Complete:</strong> Feb 7, 2026 (revised from Feb 10)</Text>
                </Group>
                <Group gap="xs">
                  <IconClock size={16} color="gray" />
                  <Text size="sm" style={{ color: '#212529' }}><strong>Final Payment Expected:</strong> Feb 14, 2026 (revised from Jan 30)</Text>
                </Group>
              </Stack>
            </Paper>

            <Divider label="Customer Satisfaction" labelPosition="center" />

            <Paper p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-green-0)' }}>
              <Stack gap="xs">
                <Text size="sm" style={{ color: '#212529' }}><strong>Customer Contact:</strong> Jennifer Lee, Facilities Director</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Last Communication:</strong> 1/16/26 (weekly update provided)</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Customer Response:</strong> Understanding, no concerns raised</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Relationship Health:</strong> 🟢 Good</Text>
              </Stack>
            </Paper>

            <Divider label="Escalation" labelPosition="center" />

            <Paper p="md" withBorder>
              <Stack gap="xs">
                <Group justify="apart">
                  <Text size="sm" style={{ color: '#212529' }}><strong>Priority Level:</strong></Text>
                  <Badge color="yellow">Medium</Badge>
                </Group>
                <Text size="sm" style={{ color: '#212529' }}><strong>Reason:</strong> Customer satisfied, vendor proactive</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Executive Attention Needed:</strong> No</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Special Actions Required:</strong> Continue weekly updates to customer</Text>
              </Stack>
            </Paper>

            <Divider label="Related Issues" labelPosition="center" />

            <Paper p="md" withBorder>
              <List size="sm">
                <List.Item>No other active projects with Cree Lighting experiencing delays</List.Item>
                <List.Item><strong>Note:</strong> Consider diversifying LED suppliers for future large orders</List.Item>
              </List>
            </Paper>
          </>
        )}

        {/* Generic project issues */}
        {!isIntelProject && project.issues && project.issues.length > 0 && (
          <>
            <Divider label="Issues & Blockers" labelPosition="center" />
            <Paper p="md" withBorder>
              <List>
                {project.issues.map((issue, idx) => (
                  <List.Item key={idx}>{issue}</List.Item>
                ))}
              </List>
            </Paper>
          </>
        )}

        {project.blockerDetails && !isIntelProject && (
          <>
            <Divider label="Blocker Details" labelPosition="center" />
            <Paper p="md" withBorder style={{ backgroundColor: 'var(--mantine-color-red-0)' }}>
              <Stack gap="xs">
                <Text size="sm" style={{ color: '#212529' }}><strong>Type:</strong> {project.blockerDetails.type}</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Description:</strong> {project.blockerDetails.description}</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Owner:</strong> {project.blockerDetails.owner}</Text>
                <Text size="sm" style={{ color: '#212529' }}><strong>Expected Resolution:</strong> {new Date(project.blockerDetails.expectedResolution).toLocaleDateString()}</Text>
              </Stack>
            </Paper>
          </>
        )}
      </Stack>
    </DrillDownPanel>
  );
}
