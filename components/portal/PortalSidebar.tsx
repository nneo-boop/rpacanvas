"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookIcon,
  CalendarIcon,
  HomeIcon,
  MessageIcon,
  ProgressIcon,
  SettingsIcon,
} from "./icons";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: HomeIcon },
  { href: "/dashboard/classes", label: "My Classes", icon: BookIcon },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarIcon },
  { href: "/dashboard/messages", label: "Messages", icon: MessageIcon },
  { href: "/dashboard/progress", label: "Progress", icon: ProgressIcon },
] as const;

export function PortalSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[212px] flex-col bg-[#0b1c3a] px-4 py-6 lg:flex">
      <div className="mb-8 px-2">
        <Image
          alt="Rise Preparatory Academy"
          className="h-auto w-full max-w-[160px] brightness-0 invert"
          height={62}
          priority
          src="/slazzer-preview-u8tbq.png"
          width={204}
        />
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                active ? "bg-[#2563eb] text-white" : "text-blue-100/80 hover:bg-white/5 hover:text-white"
              }`}
              href={item.href}
            >
              <Icon className="size-5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
          pathname.startsWith("/dashboard/settings")
            ? "bg-[#2563eb] text-white"
            : "text-blue-100/80 hover:bg-white/5 hover:text-white"
        }`}
        href="/dashboard/settings"
      >
        <SettingsIcon className="size-5 shrink-0" />
        Settings
      </Link>
    </aside>
  );
}
