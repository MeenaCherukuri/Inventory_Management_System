import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLogout } from "../../state/authSlice";
import { type RootState } from "../../state/store";

const Layout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(setLogout());
    navigate("/login");
  };

  if (!user) {
    // Redirect to login if not authenticated (handled in App.tsx usually, but good check)
    // navigate("/login");
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-4 text-xl font-bold text-blue-600">Inventory App</div>
        <nav className="mt-4">
          {user?.role === "ADMIN" && (
            <Link to="/dashboard" className="block px-4 py-2 hover:bg-gray-200">
              Dashboard
            </Link>
          )}
          <Link to="/inventory" className="block px-4 py-2 hover:bg-gray-200">
            Inventory
          </Link>
          <Link to="/invoices" className="block px-4 py-2 hover:bg-gray-200">
            Invoices
          </Link>
        </nav>
        <div className="absolute bottom-0 w-64 p-4 border-t">
          <div className="mb-2">User: {user?.name}</div>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
