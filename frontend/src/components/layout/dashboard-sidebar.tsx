"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  CalendarDays,
  MessageSquare,
  UserCircle,
  Radio,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/enums";

const navByRole: Record<Role, { href: string; label: string; icon: typeof LayoutDashboard }[]> = {
  ADMIN: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/team-members", label: "Team Members", icon: Users },
    { href: "/dashboard/admin/bookings", label: "Bookings", icon: CalendarCheck },
    { href: "/dashboard/admin/events", label: "Events", icon: CalendarDays },
    { href: "/dashboard/admin/messages", label: "Messages", icon: MessageSquare },
  ],
  TEAM_MEMBER: [
    { href: "/dashboard/team", label: "My Profile", icon: UserCircle },
    { href: "/dashboard/team/availability", label: "Availability", icon: CalendarCheck },
  ],
  CUSTOMER: [
    { href: "/dashboard/customer", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/customer/bookings", label: "My Bookings", icon: CalendarCheck },
  ],
};

export function DashboardSidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const links = navByRole[role];

  return (
    <aside className="w-64 shrink-0 border-r bg-secondary/30 hidden md:flex md:flex-col">
      <div className="h-16 flex items-center gap-2 px-6 font-bold border-b">
        <Radio className="h-5 w-5 text-accent" /> SportsKerabari
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
