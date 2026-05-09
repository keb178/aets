"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  CalendarDays,
  Newspaper,
  Link2,
  Tags,
  Users,
  Settings,
  ChevronLeft,
  Home,
} from "lucide-react";

const adminNavItems = [
  { href: "/admin", label: "概览", icon: LayoutDashboard },
  { href: "/admin/events", label: "事件管理", icon: CalendarDays },
  { href: "/admin/news", label: "资讯管理", icon: Newspaper },
  { href: "/admin/sources", label: "来源管理", icon: Link2 },
  { href: "/admin/tags", label: "标签管理", icon: Tags },
  { href: "/admin/entities", label: "实体管理", icon: Users },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card hidden md:block">
        <div className="p-4 border-b border-border">
          <Link href="/admin" className="flex items-center gap-2 font-bold">
            <Settings className="h-5 w-5 text-primary" />
            <span>后台管理</span>
          </Link>
        </div>
        <nav className="p-2 space-y-1">
          {adminNavItems.map((item) => {
            const isActive = item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          <div className="pt-4 mt-4 border-t border-border">
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-accent"
            >
              <Home className="h-4 w-4" />
              返回前台
            </Link>
          </div>
        </nav>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background">
        <div className="flex overflow-x-auto">
          {adminNavItems.map((item) => {
            const isActive = item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium flex-1 min-w-0",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 p-4 md:p-8 pb-20 md:pb-8">
        {children}
      </main>
    </div>
  );
}
