"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  Menu,
} from "lucide-react";
import { useState } from "react";

const SideBar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const menu = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Colleges",
      href: "/admin/college",
      icon: GraduationCap,
    },
    {
      name: "Exams",
      href: "/admin/exam",
      icon: BookOpen,
    },
  ];

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-[#0F172A] text-white">
        <h1 className="font-bold text-lg">
          Get<span className="text-yellow-400">College</span>
        </h1>
        <button onClick={() => setOpen(true)}>
          <Menu />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 
        min-h-screen w-64 bg-[#0F172A] text-white 
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0`}
      >
        {/* Header */}
        <div className="px-6  py-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold text-center">
            Get <span className="text-yellow-400">College</span>
          </h1>
          <p className="text-xs text-center text-slate-400 mt-1">
            Admin Control Panel
          </p>
        </div>

        {/* Menu */}
        <nav className="mt-6 px-3 space-y-1">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition
                ${
                  active
                    ? "bg-yellow-400 text-black font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-4 left-0 w-full text-center text-xs text-slate-400">
          © {new Date().getFullYear()} GetCollege
        </div>
      </aside>

      {/* Overlay (Mobile) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}
    </>
  );
};

export default SideBar;
