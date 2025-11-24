'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import type { User } from '@/lib/types';

const employeeMenuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leave', label: 'My Leave', icon: CalendarCheck },
];

const adminMenuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leave', label: 'My Leave', icon: CalendarCheck },
  { href: '/admin', label: 'Admin', icon: Users },
];

export default function NavMenu({ user }: { user: User | null }) {
  const pathname = usePathname();
  const IS_ADMIN = user?.employeeDetails?.role === 'admin';

  const menuItems = IS_ADMIN ? adminMenuItems : employeeMenuItems;

  const getIsActive = (href: string) => {
    if (href === '/dashboard') {
        return pathname === href;
    }
    // Make admin link active for subpaths too
    if (href === '/admin' && pathname.startsWith('/admin')) {
        return true;
    }
    return pathname.startsWith(href) && href !== '/';
  }

  return (
    <div className="p-2">
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={getIsActive(item.href)}
              tooltip={item.label}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </div>
  );
}
