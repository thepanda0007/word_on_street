import { Link } from "react-router-dom";
import { logout, signInWithGoogle } from "../Firebase";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const { user } = useAuth();

  const avatarSrc = user?.photoURL || "/pp.jpg";
  const greetingName = user?.displayName || "";

  return (
    <div
      className={`fixed z-50 w-64 h-screen bg-[#b3a9f5] 
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-64"}
        lg:translate-x-0 lg:static
    `}
    >
      <div className="h-20 mb-5 p-4 flex justify-between items-center border-b border-[#ffffff]">
        <div className="p-4 font-bold text-xl text-[#2e2a5d]">
          Word on Street
        </div>
        <button
          className="lg:hidden p-2 rounded-full hover:bg-[#e7e3f7] cursor-pointer transition"
          onClick={() => setSidebarOpen(false)}
        >
          <span className="text-xl">✕</span>
        </button>
      </div>

      <div className="px-4 py-4">
        <div className="flex flex-col items-center text-center">
          <img
            src={avatarSrc}
            alt="profile"
            className="w-14 h-14 rounded-full mb-2"
          />
          <p className="text-sm">
            Hello {greetingName && <span>, {greetingName}</span>}
          </p>
        </div>

        {user && (
          <div>
            <div className="mt-4 flex justify-center">
              <Link
                to="/"
                onClick={() => setSidebarOpen(false)}
                className="block w-full px-4 py-2 rounded-md  flex items-center justify-center
                        text-sm font-medium  shadow 
                        bg-[#2e2a5d] text-[#ffffff] transition"
              >
                Articles
              </Link>{" "}
            </div>
            <div className="mt-4 flex justify-center">
              <Link
                to="/bookmarks"
                onClick={() => setSidebarOpen(false)}
                className="block w-full px-4 py-2 rounded-md  flex items-center justify-center
                        text-sm font-medium  shadow 
                        bg-[#2e2a5d] text-[#ffffff] transition"
              >
                ★ Bookmarks
              </Link>{" "}
            </div>
          </div>
        )}

        {!user ? (
          <button
            className="mt-4 w-full bg-white py-2 rounded-md shadow cursor-pointer"
            onClick={signInWithGoogle}
          >
            Sign in with Google
          </button>
        ) : (
          <button
            className="mt-4 w-full bg-[#eb5a78] py-2 rounded-md shadow text-white cursor-pointer"
            onClick={logout}
          >
            Sign out
          </button>
        )}
      </div>
    </div>
  );
}
