import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/auth/app-sidebar";
import { AppHeader } from "@/components/auth/app-header";

export default function AuthLayout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {/* Include shared UI here e.g. a header or sidebar */}
      <nav></nav>
      <SidebarProvider>
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <AppHeader />
          <main className="w-full h-hull">{children}</main>
        </div>
      </SidebarProvider>
    </section>
  );
}
