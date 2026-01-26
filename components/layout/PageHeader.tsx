import { Title, Text, Group, Paper, Tooltip, ActionIcon } from '@mantine/core';
import { IconInfoCircle } from '@tabler/icons-react';

interface PageHeaderProps {
  title: string;
  description?: string;
  rightSection?: React.ReactNode;
  calculationLogic?: string;
}

export function PageHeader({ title, description, rightSection, calculationLogic }: PageHeaderProps) {
  return (
    <Paper p="lg" mb="md" withBorder>
      <Group justify="space-between" align="flex-start">
        <div>
          <Group gap="xs" align="center">
            <Title order={1} size="h2" c="blue.8">{title}</Title>
            {calculationLogic && (
              <Tooltip
                label={
                  <div style={{ maxWidth: 400 }}>
                    <Text size="sm" fw={600} mb={4}>Calculation Logic</Text>
                    <Text size="xs" style={{ whiteSpace: 'pre-line' }}>{calculationLogic}</Text>
                  </div>
                }
                multiline
                withArrow
                position="right"
              >
                <ActionIcon variant="subtle" color="gray" size="sm">
                  <IconInfoCircle size={18} />
                </ActionIcon>
              </Tooltip>
            )}
          </Group>
          {description && (
            <Text size="sm" c="gray.7" mt="xs">{description}</Text>
          )}
        </div>
        {rightSection && <div>{rightSection}</div>}
      </Group>
    </Paper>
  );
}
