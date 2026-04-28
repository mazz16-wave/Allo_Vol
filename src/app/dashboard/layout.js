"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Users, 
  Settings, 
  LogOut,
  Bell
} from "lucide-react";
import { motion } from "framer-motion";

const sidebarLinks = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Live Map", href: "/dashboard/map", icon: MapIcon },
  { name: "Volunteers", href: "/dashboard/volunteers", icon: Users },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-full md:w-64 glass border-r border-summer-200/50 flex flex-col justify-between z-20 shrink-0 h-auto md:h-screen sticky top-0"
      >
        <div>
          <div className="h-16 flex items-center px-6 border-b border-summer-200/50">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-summer-500 to-summer-600 flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="font-bold text-lg text-summer-950 tracking-tight">AlloVol</span>
            </Link>
          </div>
          
          <nav className="p-4 space-y-1">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                    isActive 
                      ? "bg-summer-500 text-white shadow-md shadow-summer-500/20" 
                      : "text-summer-700 hover:bg-summer-100 hover:text-summer-900"
                  )}
                >
                  <link.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-summer-500 group-hover:text-summer-600")} />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-summer-200/50">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-summer-700 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5 text-summer-400 group-hover:text-red-500" />
            Exit Dashboard
          </Link>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 glass border-b border-summer-200/50 flex items-center justify-between px-6 z-10 shrink-0">
          <h2 className="text-xl font-semibold text-summer-950 capitalize">
            {pathname.split('/').pop() || 'Overview'}
          </h2>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-full hover:bg-summer-100 text-summer-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-summer-300 border-2 border-white shadow-sm overflow-hidden">
              {/* Avatar placeholder */}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-6 bg-gradient-to-br from-summer-50/50 to-summer-100/30">
          {children}
        </div>
      </main>
    </div>
  );
}
