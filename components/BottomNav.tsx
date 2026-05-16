"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageCircle, BookOpen, User } from "lucide-react";

const navItems = [
  { href: "/", icon: Home, label: "首页" },
  { href: "/chat", icon: MessageCircle, label: "问AI" },
  { href: "/notebook", icon: BookOpen, label: "错题本" },
  { href: "/profile", icon: User, label: "我的" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#E8E8E8] bg-white safe-area-pb">
      <div className="mx-auto flex max-w-2xl justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors"
            >
              <item.icon
                className="h-6 w-6"
                style={{
                  color: isActive ? "#4A90D9" : "#8C8C8C",
                }}
              />
              <span
                className="text-xs font-medium"
                style={{
                  color: isActive ? "#4A90D9" : "#8C8C8C",
                }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
