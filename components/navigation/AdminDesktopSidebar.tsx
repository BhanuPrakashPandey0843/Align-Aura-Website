import { Logo } from "@/components/common/Logo";
import { AdminSidebarNav } from "@/components/navigation/AdminSidebarNav";

// Persistent sidebar shown on md+ screens.
export function AdminDesktopSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card px-4 py-6 md:flex">
      <div className="px-2 pb-6">
        <Logo />
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Admin
        </p>
      </div>
      <AdminSidebarNav />
    </aside>
  );
}
