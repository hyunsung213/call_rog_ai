import React from "react";
import Link from "next/link";
import { Calendar, Home, User } from "lucide-react";

export type BottomNavTab = "calendar" | "home" | "settings";

interface BottomNavProps {
  activeTab: BottomNavTab;
}

const NAV_ITEMS: {
  tab: BottomNavTab;
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
}[] = [
  { tab: "calendar", href: "/calendar", label: "달력", icon: Calendar },
  { tab: "home", href: "/home", label: "홈", icon: Home },
  { tab: "settings", href: "/settings", label: "설정", icon: User },
];

export default function BottomNav({ activeTab }: BottomNavProps) {
  return (
    <nav className="absolute bottom-0 w-full bg-white border-t border-gray-100 flex justify-around items-center py-2 pb-3 px-4 z-10">
      {NAV_ITEMS.map(({ tab, href, label, icon: Icon }) => {
        const isActive = activeTab === tab;
        return (
          <Link
            key={tab}
            href={href}
            aria-label={label}
            className={`flex items-center justify-center p-2 transition-colors ${
              isActive
                ? "text-[#FF5A5F]"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <Icon size={24} />
          </Link>
        );
      })}
    </nav>
  );
}
