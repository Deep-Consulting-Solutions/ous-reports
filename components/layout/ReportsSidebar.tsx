'use client';

import { AppShell, Stack, Text, NavLink } from '@mantine/core';
import { 
  IconChartBar, 
  IconCalendarDollar, 
  IconCash, 
  IconChartPie, 
  IconChecklist,
  IconHome 
} from '@tabler/icons-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Overview', icon: IconHome },
  { href: '/reports/profitability', label: 'Project Profitability', icon: IconChartBar },
  { href: '/reports/revenue-forecast', label: 'Revenue Forecast', icon: IconCalendarDollar },
  { href: '/reports/cash-flow', label: 'Cash Flow', icon: IconCash },
  { href: '/reports/pipeline', label: 'Sales Pipeline', icon: IconChartPie },
  { href: '/reports/projects', label: 'Project Status', icon: IconChecklist },
];

export function ReportsSidebar() {
  const pathname = usePathname();

  return (
    <AppShell.Navbar p="md">
      <Stack gap="xs">
        <div style={{ padding: '1rem 0', borderBottom: '1px solid #e9ecef' }}>
          <Text size="xl" fw={700} c="blue.7">OUS Reports</Text>
          <Text size="xs" style={{ color: '#212529' }}>Business Intelligence Dashboard</Text>
        </div>
        
        <Stack gap="xs" mt="md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <NavLink
                key={item.href}
                component={Link}
                href={item.href}
                label={item.label}
                leftSection={<Icon size={20} />}
                active={isActive}
                variant="filled"
              />
            );
          })}
        </Stack>
        
        <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid #e9ecef' }}>
          <Text size="xs" style={{ color: '#212529' }}>© 2026 OUS Energy Services</Text>
        </div>
      </Stack>
    </AppShell.Navbar>
  );
}
