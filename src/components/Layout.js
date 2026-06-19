import { NavLink } from "react-router-dom";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* 🔥 NAVBAR */}
      <div className="bg-white shadow-md sticky top-0 z-50 px-6 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-500">PlayMate</h1>

        <div className="flex gap-6 text-sm font-medium">
          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive
                ? "text-blue-500 font-semibold"
                : "text-gray-600 hover:text-blue-500"
            }
          >
            🔍 Search
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive
                ? "text-blue-500 font-semibold"
                : "text-gray-600 hover:text-blue-500"
            }
          >
            👤 Profile
          </NavLink>

          <NavLink
            to="/requests"
            className={({ isActive }) =>
              isActive
                ? "text-blue-500 font-semibold"
                : "text-gray-600 hover:text-blue-500"
            }
          >
            📩 Requests
          </NavLink>
        </div>
      </div>

      {/* 🔥 PAGE CONTENT */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        {children}
      </div>

      {/* 🔥 FOOTER */}
      <Footer />
    </div>
  );
};

export default Layout;