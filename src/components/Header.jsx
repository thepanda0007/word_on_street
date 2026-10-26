import { NavLink } from "react-router-dom";
export default function Header({ setSidebarOpen }) {
  return (
    <header
      className="h-20 mb-5 bg-white backdrop-blur border-b border-black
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
      <div className="flex items-center gap-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `font-medium transition rounded-none border-2 border-black px-4 py-2 ${
              isActive
                ? "bg-[#BF95F1] text-[#2e2a4f] shadow-[4px_4px_0px_0px_#000]"
                : "text-gray-500 bg-white hover:shadow-[4px_4px_0px_0px_#000] hover:text-[#2e2a4f]"
            }`
          }
        >
          Articles
        </NavLink>

        <NavLink
          to="/summary"
          className={({ isActive }) =>
            `font-medium transition rounded-none border-2 border-black px-4 py-2 ${
              isActive
                ? "bg-[#BF95F1] text-[#2e2a4f] shadow-[4px_4px_0px_0px_#000]"
                : "text-gray-500 bg-white hover:shadow-[4px_4px_0px_0px_#000] hover:text-[#2e2a4f]"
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
