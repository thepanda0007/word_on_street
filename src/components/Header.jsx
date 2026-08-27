import { NavLink } from "react-router-dom";
export default function Header({ setSidebarOpen }) {
  return (
    <header
      className="h-20 mb-5 bg-white backdrop-blur border-b border-[#d6d1ee]
        sticky top-0 z-40 flex items-center justify-between p-6
    "
    >
      <button
        className="lg:hidden p-2 rounded-md cursor-pointer transition hover:bg-[#dedaf1]"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open Sidebar"
      >
        <div className="space-y-1">
          <span className="block w-6 h-0.5 bg-[#2f3b52]"></span>
          <span className="block w-6 h-0.5 bg-[#2f3b52]"></span>
          <span className="block w-6 h-0.5 bg-[#2f3b52]"></span>
        </div>
      </button>
      <div className="flex items-center gap-6">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `font-medium transition ${
              isActive
                ? "text-xl text-[#2e2a4f]"
                : "text-gray-500 hover:text-[#2e2a4f]"
            }`
          }
        >
          Articles
        </NavLink>

        <NavLink
          to="/summary"
          className={({ isActive }) =>
            `font-medium transition ${
              isActive
                ? "text-xl text-[#2e2a4f]"
                : "text-gray-500 hover:text-[#2e2a4f]"
            }`
          }
        >
          Market Summary
        </NavLink>
      </div>
      <div className="w-6" />
    </header>
  );
}
