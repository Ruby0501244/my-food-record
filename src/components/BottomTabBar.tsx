import { BarChart3Icon, HouseIcon, UtensilsIcon } from "lucide-react";
import { NavLink } from "react-router-dom";

const tabs = [
  { label: "首页", path: "/", icon: HouseIcon, end: true },
  { label: "美食记录", path: "/records", icon: UtensilsIcon, end: false },
  { label: "汇总", path: "/stats", icon: BarChart3Icon, end: false },
];

function BottomTabBar() {
  return (
    <nav
      aria-label="主导航"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-3 px-3">
        {tabs.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`
            }
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default BottomTabBar;
