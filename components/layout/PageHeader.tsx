import { Title, Text, Group, Paper } from '@mantine/core';

interface PageHeaderProps {
  title: string;
  description?: string;
  rightSection?: React.ReactNode;
}

export function PageHeader({ title, description, rightSection }: PageHeaderProps) {
  return (
    <Paper p="lg" mb="md" withBorder>
      <Group justify="space-between" align="flex-start">
        <div>
          <Title order={1} size="h2" c="blue.8">{title}</Title>
          {description && (
            <Text size="sm" c="gray.9" mt="xs">{description}</Text>
          )}
        </div>
        {rightSection && <div>{rightSection}</div>}
      </Group>
    </Paper>
  );
}
