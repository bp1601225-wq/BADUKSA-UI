
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  GraduationCap,
  ChevronDown,
  ChevronRight,
  X,
  ShieldCheck,
} from "lucide-react";
import { navigation } from "./SideLinks";

type SidebarProps = {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

function SidebarComponent({
  sidebarOpen,
  setSidebarOpen,
}: SidebarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const handleMenuToggle = (label: string) => {
    setOpenMenu((current) => current === label ? null : label);
  };

  const closeMobileSidebar = () => setSidebarOpen(false);

  return (
    <aside
      className={`
        fixed left-0 top-0 z-50 flex h-screen w-60 flex-col
        border-r border-white/10 bg-[#111111] text-white
        transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}
    >
      {/* Brand */}
      <div className="flex h-[68px] items-center justify-between border-b border-white/10 px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-600 text-black">
            <GraduationCap size={21} />
          </div>

          <div>
            <h1 className="text-base font-extrabold tracking-tight text-white">
              BADUKSA
            </h1>
            <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-amber-500">
              School Management
            </p>
          </div>
        </div>

        <button
          onClick={closeMobileSidebar}
          className="rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      {/* School Name */}
      {/* Navigation */}
      <nav className="mt-5 flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {navigation.map((item) => {
          const Icon = item.icon;
          const hasChildren = !!item.children?.length;
          const isOpen = openMenu === item.label;

          return (
            <div key={item.label}>
              {/* Module Heading */}
              <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[1.5px] text-amber-500/80">
                {item.label}
              </p>

              {hasChildren ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleMenuToggle(item.label)}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-2.5 text-xs font-medium transition mt-6 ${
                      isOpen
                        ? "border-t-3 text-amber-500"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={16} />
                      {item.label}
                    </span>

                    {isOpen
                      ? <ChevronDown size={14} />
                      : <ChevronRight size={14} />
                    }
                  </button>

                  {isOpen && (
                    <div className="ml-5 mt-1 space-y-1 border-l border-white/10 pl-3">
                      {item.children?.map((child) => (
                        <NavLink
                          key={child.to}
                          to={child.to}
                          onClick={closeMobileSidebar}
                          className={({ isActive }) =>
                            `block rounded-md px-3 py-2 text-[11px] transition ${
                              isActive
                                ? "border-l-2 border-amber-500  font-semibold text-amber-400"
                                : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={item.to!}
                  end
                  onClick={closeMobileSidebar}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-md px-2.5 py-2.5 text-xs font-medium transition ${
                      isActive
                        ? "text-amber-400"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-[10px] font-bold text-black">
            SA
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              School Administrator
            </p>
            <p className="text-[10px] text-slate-400">
              Administrator
            </p>
          </div>

          <ShieldCheck size={15} className="text-amber-500" />
        </div>
      </div>
    </aside>
  );
}

export default SidebarComponent;
