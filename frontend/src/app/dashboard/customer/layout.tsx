import { RoleGuard } from "@/components/layout/role-guard";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";

export default function CustomerDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard allow={["CUSTOMER"]}>
      <div className="flex min-h-[calc(100vh-4rem)]">
        <DashboardSidebar role="CUSTOMER" />
        <div className="flex-1 p-6 md:p-10">{children}</div>
      </div>
    </RoleGuard>
  );
}
