// src/components/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import logo from "../images/logo.png";
import {
  LogIn,
  Sparkles,
  User,
  ShoppingBag,
  ChevronDown,
  LogOut,
  PlusCircle,
  Layers,
  Package,
  ShoppingBasket,
  TrendingUp,
  BarChart3,
  Users,
  Settings,
  Shield,
  Home,
  FolderPlus,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ProfileSidebar from "./ProfileSidebar";

/* -------------------- Click Outside Hook -------------------- */
function useClickOutside(callback) {
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        callback();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [callback]);

  return ref;
}

/* -------------------- Role Navigation Map -------------------- */
const ROLE_NAVIGATION = {
  1: {
    // Buyer
    mainLinks: [
      { to: "/", label: "Home", icon: Home },
      { to: "/ai-recommendation", label: "AI Picks", icon: Sparkles },
      { to: "/trends", label: "Trending", icon: TrendingUp },
      { to: "/product", label: "Products", icon: ShoppingBasket },
    ],
    actionLink: { to: "/cart", label: "Cart", icon: ShoppingBag },
  },
  2: {
    // Seller
    mainLinks: [
      { to: "/seller", label: "Dashboard", icon: Home },
      { to: "/seller/products", label: "Products", icon: Package },
      { to: "/seller/categories", label: "Categories", icon: Layers },
      { to: "/seller/orders", label: "Orders", icon: ShoppingBag },
    ],
    actionLink: {
      to: "/seller/add-product",
      label: "Add Product",
      icon: PlusCircle,
    },
  },
  3: {
    // Super Admin
    mainLinks: [
      { to: "/admin", label: "Dashboard", icon: Home },
      { to: "/admin/users", label: "Users", icon: Users },
      { to: "/admin/admins", label: "Admins", icon: Shield },
      { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/admin/settings", label: "Settings", icon: Settings },
    ],
    actionLink: {
      to: "/admin/add-admin",
      label: "Add Admin",
      icon: FolderPlus,
    },
  },
};

/* -------------------- Navbar -------------------- */
function Navbar() {
  const { user, logout, isSeller, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useClickOutside(() => setIsDropdownOpen(false));

  // Role resolution (default → buyer)
  const role = user?.role ?? 1;
  const { mainLinks, actionLink } = ROLE_NAVIGATION[role] || ROLE_NAVIGATION[1];

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsDropdownOpen(false);
  };

  return (
    <>
      <nav className="h-16 bg-background border-b border-gray-200 flex mt-4 mx-4 px-2 items-center">
        <div className="max-w-7xl mx-auto w-full px-4 flex justify-between items-center">
          {/* Logo */}
          <NavLink to="/">
            <img className="w-30" src={logo} alt="logo" />
          </NavLink>

          {/* Main Links */}
          <div className="flex gap-6">
            {mainLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 p-1.5 rounded-md transition-colors ${
                    isActive
                      ? "bg-gray-200 text-gray-900"
                      : "hover:bg-gray-100 text-gray-700"
                  }`
                }
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center">
            {/* Role Action Button */}
            {user && (
              <NavLink
                to={actionLink.to}
                className={({ isActive }) =>
                  `mx-4 flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                    isActive
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  }`
                }
              >
                <actionLink.icon size={18} />
                <span>{actionLink.label}</span>
              </NavLink>
            )}

            {/* Profile / Login */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen((v) => !v)}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user.name?.[0]?.toUpperCase() || "U"}
                    </span>
                  </div>
                  <ChevronDown size={16} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-30">
                    <div className="p-3 border-b">
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>

                    <div className="p-2">
                      <button
                        onClick={() => setIsProfileOpen(true)}
                        className="w-full flex items-center gap-2 p-2 hover:bg-gray-100"
                      >
                        <User size={18} /> My Profile
                      </button>

                      {isSeller() && (
                        <button
                          onClick={() => navigate("/seller/products")}
                          className="w-full flex items-center gap-2 p-2 hover:bg-gray-100"
                        >
                          <Package size={18} /> My Products
                        </button>
                      )}

                      {isAdmin() && (
                        <button
                          onClick={() => navigate("/admin")}
                          className="w-full flex items-center gap-2 p-2 hover:bg-gray-100"
                        >
                          <Shield size={18} /> Admin Panel
                        </button>
                      )}
                    </div>

                    <div className="p-2 border-t">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 p-2 hover:bg-red-50 text-red-600"
                      >
                        <LogOut size={18} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                to="/login"
                className="mx-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200"
              >
                <LogIn size={20} />
                Login
              </NavLink>
            )}
          </div>
        </div>
      </nav>

      <ProfileSidebar
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </>
  );
}

export default Navbar;
