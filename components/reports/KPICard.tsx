import { Paper, Text, Group, Stack } from '@mantine/core';
import { IconTrendingUp, IconTrendingDown } from '@tabler/icons-react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  onClick?: () => void;
}

export function KPICard({ title, value, subtitle, trend, icon, onClick }: KPICardProps) {
  const isClickable = !!onClick;
  
  return (
    <Paper 
      p="md" 
      withBorder 
      style={{ 
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onClick={onClick}
      className={isClickable ? 'kpi-card-hover' : ''}
    >
      <Stack gap="xs">
        <Group justify="space-between">
          <Text size="sm" c="dimmed" fw={500}>{title}</Text>
          {icon && <div style={{ color: 'var(--mantine-color-blue-6)' }}>{icon}</div>}
        </Group>
        
        <Text size="xl" fw={700}>{value}</Text>
        
        {subtitle && (
          <Text size="xs" c="dimmed">{subtitle}</Text>
        )}
        
        {trend && (
          <Group gap="xs">
            {trend.isPositive ? (
              <IconTrendingUp size={16} color="green" />
            ) : (
              <IconTrendingDown size={16} color="red" />
            )}
            <Text 
              size="xs" 
              c={trend.isPositive ? 'green' : 'red'}
              fw={600}
            >
              {trend.value > 0 ? '+' : ''}{trend.value}%
            </Text>
          </Group>
        )}
      </Stack>
    </Paper>
  );
}
