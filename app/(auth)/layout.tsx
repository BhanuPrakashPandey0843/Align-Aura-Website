import { Logo } from "@/components/common/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-muted/60 px-4 py-16">
      <div className="w-full max-w-md rounded-[var(--radius-card)] border border-border bg-card p-8 shadow-[var(--shadow-elevated)] sm:p-10">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        {children}
      </div>
    </main>
  );
}
