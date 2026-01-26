import { Paper, Text, Group, Stack, Tooltip, ActionIcon } from '@mantine/core';
import { IconTrendingUp, IconTrendingDown, IconInfoCircle } from '@tabler/icons-react';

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
  calculation?: string;
}

export function KPICard({ title, value, subtitle, trend, icon, onClick, calculation }: KPICardProps) {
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
        <Group justify="space-between" align="flex-start">
          <Group gap={4}>
            <Text size="sm" fw={500} style={{ color: '#212529' }}>{title}</Text>
            {calculation && (
              <Tooltip
                label={
                  <div style={{ maxWidth: 300 }}>
                    <Text size="xs" fw={600} mb={4}>Calculation</Text>
                    <Text size="xs" style={{ whiteSpace: 'pre-line' }}>{calculation}</Text>
                  </div>
                }
                multiline
                withArrow
                position="top"
              >
                <ActionIcon variant="subtle" color="gray" size="xs" style={{ minWidth: 16, minHeight: 16 }}>
                  <IconInfoCircle size={12} />
                </ActionIcon>
              </Tooltip>
            )}
          </Group>
          {icon && <div style={{ color: 'var(--mantine-color-blue-6)' }}>{icon}</div>}
        </Group>
        
        <Text size="xl" fw={700} style={{ color: '#212529' }}>{value}</Text>
        
        {subtitle && (
          <Text size="xs" style={{ color: '#212529' }}>{subtitle}</Text>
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
