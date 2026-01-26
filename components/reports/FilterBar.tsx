import { Group, Select, MultiSelect, Button, SegmentedControl, Paper } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { IconFilter, IconFilterOff } from '@tabler/icons-react';

interface FilterBarProps {
  filters?: React.ReactNode;
  onApply?: () => void;
  onClear?: () => void;
}

export function FilterBar({ filters, onApply, onClear }: FilterBarProps) {
  return (
    <Paper p="md" mb="md" withBorder>
      <Group justify="space-between" align="flex-end">
        <Group gap="md" style={{ flex: 1 }}>
          {filters}
        </Group>
        
        <Group gap="xs">
          <Button 
            variant="light" 
            leftSection={<IconFilter size={16} />}
            onClick={onApply}
          >
            Apply Filters
          </Button>
          <Button 
            variant="subtle" 
            leftSection={<IconFilterOff size={16} />}
            onClick={onClear}
          >
            Clear
          </Button>
        </Group>
      </Group>
    </Paper>
  );
}

// Pre-built filter components for easy use
export function DateRangeFilter() {
  return (
    <Select
      label="Date Range"
      placeholder="Select period"
      data={[
        { value: 'ytd', label: 'Year to Date' },
        { value: 'q4', label: 'Last Quarter' },
        { value: 'custom', label: 'Custom Range' },
      ]}
      style={{ minWidth: 150 }}
    />
  );
}

export function TechnologyFilter() {
  return (
    <MultiSelect
      label="Technology Type"
      placeholder="Select types"
      data={[
        { value: 'hvac', label: 'HVAC' },
        { value: 'lighting', label: 'Lighting' },
        { value: 'refrigeration', label: 'Refrigeration' },
        { value: 'power', label: 'Power Optimization' },
        { value: 'controls', label: 'Controls' },
      ]}
      style={{ minWidth: 200 }}
    />
  );
}

export function ChannelFilter() {
  return (
    <Select
      label="Channel"
      placeholder="Select channel"
      data={[
        { value: 'all', label: 'All Channels' },
        { value: 'direct', label: 'Direct Sales' },
        { value: 'partner', label: 'Channel Partners' },
      ]}
      style={{ minWidth: 150 }}
    />
  );
}

export function StatusFilter() {
  return (
    <Select
      label="Project Status"
      placeholder="Select status"
      data={[
        { value: 'all', label: 'All Projects' },
        { value: 'pipeline', label: 'Pipeline' },
        { value: 'active', label: 'Active' },
        { value: 'completed', label: 'Completed' },
      ]}
      style={{ minWidth: 150 }}
    />
  );
}
