import { Logo } from "@/components/common/Logo";
import { AdminSidebarNav } from "@/components/navigation/AdminSidebarNav";

// Persistent sidebar shown on md+ screens.
export function AdminDesktopSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-background-alt px-4 py-6 md:flex">
      <div className="px-2 pb-8">
        <Logo size="sm" />
        <p className="mt-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
          Admin Console
        </p>
      </div>
      <AdminSidebarNav />
    </aside>
  );
}
