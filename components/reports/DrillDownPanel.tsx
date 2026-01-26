'use client';

import { Drawer, Title, CloseButton, ScrollArea } from '@mantine/core';

interface DrillDownPanelProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function DrillDownPanel({ opened, onClose, title, children }: DrillDownPanelProps) {
  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="50%"
      title={<Title order={3}>{title}</Title>}
      overlayProps={{ opacity: 0.5, blur: 4 }}
    >
      <ScrollArea style={{ height: 'calc(100vh - 80px)' }}>
        {children}
      </ScrollArea>
    </Drawer>
  );
}
