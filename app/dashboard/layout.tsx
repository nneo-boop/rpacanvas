import { MobileNav } from "@/components/portal/MobileNav";
import { PortalSidebar } from "@/components/portal/PortalSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      <PortalSidebar />
      <MobileNav />
      <div className="lg:pl-[212px]">
        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-8 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
