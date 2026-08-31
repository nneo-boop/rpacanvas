"use client";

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
  { href: "/dashboard/classes", label: "Classes", icon: BookIcon },
  { href: "/dashboard/calendar", label: "Calendar", icon: CalendarIcon },
  { href: "/dashboard/messages", label: "Messages", icon: MessageIcon },
  { href: "/dashboard/progress", label: "Progress", icon: ProgressIcon },
  { href: "/dashboard/settings", label: "Settings", icon: SettingsIcon },
] as const;

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-20 flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-[#0b1c3a] px-3 py-2 lg:hidden">
      {NAV_ITEMS.map((item) => {
        const active = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
              active ? "bg-[#2563eb] text-white" : "text-blue-100/80 hover:bg-white/5 hover:text-white"
            }`}
            href={item.href}
          >
            <Icon className="size-4 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
