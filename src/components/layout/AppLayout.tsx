
import { useState } from "react";
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  GraduationCap,
} from "lucide-react";
import { Outlet } from "react-router-dom";
import SidebarComponent from "../SideBar/Sidebar";

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F7F6]">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <SidebarComponent
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Area */}
      <div className="min-h-screen md:ml-60">

        {/* Header */}
        <header className="sticky top-0 z-30 h-[68px] border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex h-full items-center justify-between gap-4 px-4 md:px-7">

            {/* Left */}
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
                aria-label="Open menu"
              >
                <Menu size={20} />
              </button>

              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-slate-900">
                  School Administration
                </h2>
                <p className="hidden text-[11px] text-slate-400 sm:block">
                  BADUKSA / Management Portal
                </p>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3 md:gap-5">

              {/* Search */}
              <div className="hidden h-9 w-52 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 lg:flex">
                <Search size={15} className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Search anything..."
                  className="w-full bg-transparent text-xs outline-none placeholder:text-slate-400"
                />
              </div>

              {/* Notifications */}
              <button
                type="button"
                className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-amber-600" />
              </button>

              {/* Divider */}
              <div className="hidden h-8 w-px bg-slate-200 sm:block" />

              {/* Profile */}
              <button
                type="button"
                className="flex items-center gap-2"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] text-xs font-bold text-amber-500">
                  SA
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold text-slate-800">
                    Administrator
                  </p>
                  <p className="text-[10px] text-slate-400">
                    School Admin
                  </p>
                </div>

                <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-[1600px] p-4 md:p-7">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white px-5 py-4 md:px-7">
          <div className="flex flex-col justify-between gap-2 text-[11px] text-slate-400 sm:flex-row">
            <p>© 2026 BADUKSA School Management System.</p>
            <p>Built for better school administration.</p>
          </div>
        </footer>

      </div>
    </div>
  );
}

export default AppLayout;
