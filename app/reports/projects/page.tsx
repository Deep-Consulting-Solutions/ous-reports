'use client';

import { Container, SimpleGrid, Paper, Title, Text, Table, Stack, Badge, Group, Button, Tooltip as MantineTooltip, ActionIcon } from '@mantine/core';
import { PageHeader } from '../../../components/layout/PageHeader';
import { KPICard } from '../../../components/reports/KPICard';
import { FilterBar } from '../../../components/reports/FilterBar';
import { useProjectStatusStore } from '../../../stores/project-status-store';
import { useState } from 'react';
import { Select, MultiSelect } from '@mantine/core';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { ProjectDetailPanelOperational } from '../../../components/reports/projects/ProjectDetailPanel';
import { IconChecklist, IconClock, IconAlertTriangle, IconBan, IconFilter, IconFileExport, IconInfoCircle } from '@tabler/icons-react';

const HEALTH_COLORS = {
  'On Track': '#51cf66',
  'At Risk': '#fab005',
  'Delayed': '#ff6b6b',
  'Blocked': '#868e96',
};

const HEALTH_ICONS = {
  'On Track': '🟢',
  'At Risk': '🟡',
  'Delayed': '🔴',
  'Blocked': '⛔',
};

export default function ProjectsPage() {
  const { activeProjects } = useProjectStatusStore();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [drillDownOpen, setDrillDownOpen] = useState(false);
  const [showDelayedOnly, setShowDelayedOnly] = useState(false);

  // Calculate KPIs
  const totalProjects = activeProjects.length;
  const onTrackCount = activeProjects.filter(p => p.health === 'On Track').length;
  const delayedCount = activeProjects.filter(p => p.health === 'Delayed').length;
  const blockedCount = activeProjects.filter(p => p.health === 'Blocked').length;
  const atRiskCount = activeProjects.filter(p => p.health === 'At Risk').length;

  // Filter projects
  const displayedProjects = showDelayedOnly
    ? activeProjects.filter(p => p.health === 'Delayed' || p.health === 'Blocked')
    : activeProjects;

  // Prepare chart data
  const healthDistribution = [
    { name: 'On Track', value: onTrackCount, color: HEALTH_COLORS['On Track'] },
    { name: 'At Risk', value: atRiskCount, color: HEALTH_COLORS['At Risk'] },
    { name: 'Delayed', value: delayedCount, color: HEALTH_COLORS['Delayed'] },
    { name: 'Blocked', value: blockedCount, color: HEALTH_COLORS['Blocked'] },
  ];

  // Projects by PM
  const projectsByPM: Record<string, number> = {};
  activeProjects.forEach(p => {
    projectsByPM[p.projectManager] = (projectsByPM[p.projectManager] || 0) + 1;
  });
  
  const pmData = Object.entries(projectsByPM).map(([pm, count]) => ({
    name: pm.split(' ')[0], // First name only
    projects: count,
  }));

  const selectedProject = activeProjects.find(p => p.id === selectedProjectId);

  return (
    <Container fluid>
      <PageHeader 
        title="Project Status & Execution Dashboard"
        description="Real-time operational tracking and issue management"
        rightSection={
          <Group>
            <Button 
              variant="light" 
              size="sm"
              leftSection={<IconFileExport size={16} />}
            >
              Export Report
            </Button>
          </Group>
        }
      />

      <FilterBar
        filters={
          <>
            <Select
              label="Status"
              placeholder="All statuses"
              data={[
                { value: 'all', label: 'All Projects' },
                { value: 'ontrack', label: 'On Track' },
                { value: 'atrisk', label: 'At Risk' },
                { value: 'delayed', label: 'Delayed' },
                { value: 'blocked', label: 'Blocked' },
              ]}
              style={{ minWidth: 150 }}
            />
            <MultiSelect
              label="Project Manager"
              placeholder="All PMs"
              data={[
                { value: 'david', label: 'David Thurnau' },
                { value: 'sarah', label: 'Sarah Chen' },
                { value: 'marcus', label: 'Marcus Williams' },
                { value: 'robert', label: 'Robert Kim' },
                { value: 'jennifer', label: 'Jennifer Lopez' },
                { value: 'mike-e', label: 'Mike Erickson' },
              ]}
              style={{ minWidth: 200 }}
            />
            <MultiSelect
              label="Stage"
              placeholder="All stages"
              data={[
                { value: 'signed', label: 'Contract Signed' },
                { value: 'funding', label: 'Awaiting Funding' },
                { value: 'ordering', label: 'Equipment Ordering' },
                { value: 'installation', label: 'Installation' },
                { value: 'completion', label: 'Awaiting Completion' },
                { value: 'payment', label: 'Awaiting Final Payment' },
              ]}
              style={{ minWidth: 200 }}
            />
          </>
        }
      />

      {/* KPI Cards */}
      <SimpleGrid cols={4} spacing="md" mb="xl">
        <KPICard
          title="Active Projects"
          value={totalProjects}
          subtitle="Total in execution"
          icon={<IconChecklist size={24} />}
          calculation="Count of all projects not yet completed (status != 'Completed')"
        />
        <KPICard
          title="On Schedule"
          value={`${onTrackCount} (${Math.round((onTrackCount / totalProjects) * 100)}%)`}
          subtitle="Healthy projects"
          icon={<IconClock size={24} />}
          calculation="Projects with health status = 'On Track'\nMeeting all milestones with no issues"
        />
        <KPICard
          title="Delayed"
          value={`${delayedCount} (${Math.round((delayedCount / totalProjects) * 100)}%)`}
          subtitle="Needs attention"
          icon={<IconAlertTriangle size={24} />}
          calculation="Projects with health status = 'Delayed'\nBehind schedule by >5 days, action plan in place"
        />
        <KPICard
          title="Blocked"
          value={`${blockedCount} (${Math.round((blockedCount / totalProjects) * 100)}%)`}
          subtitle="Critical issues"
          icon={<IconBan size={24} />}
          calculation="Projects with health status = 'Blocked'\nUnable to proceed due to external dependency"
        />
      </SimpleGrid>

      {/* Quick Actions */}
      <Group mb="md">
        <Button
          variant={showDelayedOnly ? 'filled' : 'light'}
          color="red"
          leftSection={<IconFilter size={16} />}
          onClick={() => setShowDelayedOnly(!showDelayedOnly)}
        >
          {showDelayedOnly ? 'Show All Projects' : 'Show Delayed/Blocked Only'}
        </Button>
      </Group>

      {/* Main Project Table */}
      <Paper p="md" withBorder mb="xl">
        <Group justify="space-between" align="center" mb="md">
          <Title order={4}>Project Status Table</Title>
          <MantineTooltip
            label={
              <div style={{ maxWidth: 300 }}>
                <Text size="xs" fw={600} mb={4}>Table Guide</Text>
                <Text size="xs">Color-coded rows: Green = On Track, Yellow = At Risk, Red = Delayed, Gray = Blocked. Click any row for detailed drill-down.</Text>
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
        <Table highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th style={{ color: '#212529' }}>Status</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Project</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Customer</Table.Th>
              <Table.Th style={{ color: '#212529' }}>PM</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Stage</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Days in Stage</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Next Milestone</Table.Th>
              <Table.Th style={{ color: '#212529' }}>Date</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {displayedProjects.map((project) => {
              const isOverdue = new Date(project.nextMilestoneDate) < new Date();
              
              return (
                <Table.Tr
                  key={project.id}
                  style={{ 
                    cursor: 'pointer',
                    backgroundColor: project.health === 'Delayed' ? '#fff5f5' : 
                                   project.health === 'Blocked' ? '#f8f9fa' : 
                                   project.health === 'At Risk' ? '#fff9db' : 
                                   'transparent'
                  }}
                  onClick={() => {
                    setSelectedProjectId(project.id);
                    setDrillDownOpen(true);
                  }}
                >
                  <Table.Td>
                    <Badge 
                      color={
                        project.health === 'On Track' ? 'green' :
                        project.health === 'At Risk' ? 'yellow' :
                        project.health === 'Delayed' ? 'red' : 'gray'
                      }
                      leftSection={HEALTH_ICONS[project.health]}
                    >
                      {project.health}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm" fw={project.health !== 'On Track' ? 600 : 400} style={{ color: '#212529' }}>
                      {project.name}
                    </Text>
                  </Table.Td>
                  <Table.Td><Text size="sm" style={{ color: '#212529' }}>{project.customer}</Text></Table.Td>
                  <Table.Td><Text size="sm" style={{ color: '#212529' }}>{project.projectManager.split(' ')[0]}</Text></Table.Td>
                  <Table.Td><Text size="sm" style={{ color: '#212529' }}>{project.stage}</Text></Table.Td>
                  <Table.Td>
                    <Text size="sm" style={{ color: project.daysInStage > 30 ? 'red' : '#212529' }}>
                      {project.daysInStage} days
                    </Text>
                  </Table.Td>
                  <Table.Td><Text size="sm" style={{ color: '#212529' }}>{project.nextMilestone}</Text></Table.Td>
                  <Table.Td>
                    <Text 
                      size="sm" 
                      style={{ color: isOverdue ? 'red' : '#212529' }}
                      fw={isOverdue ? 600 : 400}
                    >
                      {isOverdue ? 'OVERDUE ' : ''}
                      {new Date(project.nextMilestoneDate).toLocaleDateString()}
                    </Text>
                  </Table.Td>
                </Table.Tr>
              );
            })}
          </Table.Tbody>
        </Table>
        <Text size="xs" style={{ color: '#212529' }} mt="sm">Click any row to see detailed project information</Text>
      </Paper>

      {/* Secondary Visualizations */}
      <SimpleGrid cols={2} spacing="md" mb="xl">
        {/* Health Distribution */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Projects by Health Status</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Health Categories</Text>
                  <Text size="xs" style={{ whiteSpace: 'pre-line' }}>
                    On Track = Meeting milestones, no issues{'\n'}
                    At Risk = Minor concerns, monitoring{'\n'}
                    Delayed = Behind by &gt;5 days{'\n'}
                    Blocked = Cannot proceed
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
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={healthDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {healthDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Paper>

        {/* Projects by PM */}
        <Paper p="md" withBorder>
          <Group justify="space-between" align="center" mb="md">
            <Title order={4}>Projects by Project Manager</Title>
            <MantineTooltip
              label={
                <div style={{ maxWidth: 300 }}>
                  <Text size="xs" fw={600} mb={4}>Calculation</Text>
                  <Text size="xs">Count of active projects per project manager. Useful for capacity planning and workload balancing.</Text>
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
            <BarChart data={pmData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="projects" fill="#228be6" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </SimpleGrid>

      {/* Drill-Down Panel */}
      {selectedProject && (
        <ProjectDetailPanelOperational
          opened={drillDownOpen}
          onClose={() => setDrillDownOpen(false)}
          project={selectedProject}
        />
      )}
    </Container>
  );
}
