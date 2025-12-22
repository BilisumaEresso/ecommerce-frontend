import { NavLink, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import logo from "../images/logo.png";
import { FiSearch } from "react-icons/fi";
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
  Store,
  FolderPlus,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ProfileSidebar from "./ProfileSidebar";

// Hook for detecting clicks outside an element
function useClickOutside(callback) {
  const ref = useRef();

  useEffect(() => {
    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [callback]);

  return ref;
}

// Role configuration for navigation
const ROLE_NAVIGATION = {
  1: {
    // Buyer
    mainLinks: [
      { to: "/", label: "Home", icon: Home },
      { to: "/ai-recommendation", label: "AI Picks", icon: Sparkles },
      { to: "/trends", label: "Trending", icon: TrendingUp },
      { to: "/latest", label: "New Arrivals", icon: ShoppingBasket },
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

function Navbar() {
  const { user, logout, isSeller, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useClickOutside(() => setIsDropdownOpen(false));

  // Get navigation based on role
  const getNavigation = () => {
    if (!user) return ROLE_NAVIGATION[1]; // Default to buyer for non-auth users
    return ROLE_NAVIGATION[user.role] || ROLE_NAVIGATION[1];
  };

  const navConfig = getNavigation();
  const { mainLinks, actionLink } = navConfig;

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsDropdownOpen(false);
  };

  const openProfileSidebar = () => {
    setIsProfileOpen(true);
    setIsDropdownOpen(false);
  };

  // For search functionality
  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search logic
  };

  return (
    <>
      <nav className="h-16 bg-background border-b pb-3 border-b-gray-200 flex mt-4 mx-4 px-2 items-center">
        <div className="max-w-7xl mx-auto w-full px-4 flex justify-between items-center">
          {/* Logo */}
          <div>
            <NavLink to="/">
              <img className="w-30" src={logo} alt="logo picture" />
            </NavLink>
          </div>

          {/* Main Links - Role Based */}
          <div className="flex gap-6">
            {mainLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={index}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 p-1.5 rounded-md transition-colors ${
                      isActive
                        ? "bg-gray-200 text-gray-900"
                        : "hover:bg-gray-100 text-gray-700"
                    }`
                  }
                >
                  {Icon && <Icon size={18} />}
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="bg-neutral-200 py-2 rounded-4xl justify-between flex"
          >
            <button type="submit">
              <FiSearch className="text-gray-400 align-middle m-2" size={20} />
            </button>
            <input
              className="font-medium border-0 ml-1 focus:border-0 focus:outline-0 bg-transparent w-48"
              type="text"
              placeholder={
                user?.role === 2
                  ? "🔍 Search products..."
                  : user?.role === 3
                  ? "🔍 Search system..."
                  : "✨ Search with AI"
              }
            />
          </form>

          {/* Action Buttons / Cart & Profile */}
          <div className="flex items-center justify-between">
            {/* Role-specific Action Link */}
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
                {actionLink.icon && <actionLink.icon size={18} />}
                <span>{actionLink.label}</span>
              </NavLink>
            )}

            {user ? (
              // Authenticated view - Profile Dropdown
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      user.role === 1
                        ? "bg-gradient-to-br from-green-500 to-emerald-500"
                        : user.role === 2
                        ? "bg-gradient-to-br from-blue-500 to-cyan-500"
                        : "bg-gradient-to-br from-purple-500 to-pink-500"
                    }`}
                  >
                    <span className="text-white font-semibold text-sm">
                      {user?.name?.charAt(0).toUpperCase() || "U"}
                    </span>
                  </div>
                  <ChevronDown size={16} className="text-gray-600" />
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border z-30">
                    <div className="p-3 border-b">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            user.role === 1
                              ? "bg-green-100 text-green-800"
                              : user.role === 2
                              ? "bg-blue-100 text-blue-800"
                              : "bg-purple-100 text-purple-800"
                          }`}
                        >
                          {user.role === 1
                            ? "Buyer"
                            : user.role === 2
                            ? "Seller"
                            : "Super Admin"}
                        </span>
                      </div>
                    </div>

                    <div className="p-2">
                      <button
                        onClick={openProfileSidebar}
                        className="w-full flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-left"
                      >
                        <User size={18} />
                        <span>My Profile</span>
                      </button>

                      {isSeller() && (
                        <>
                          <button
                            onClick={() => {
                              navigate("/seller/products");
                              setIsDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-left"
                          >
                            <Package size={18} />
                            <span>My Products</span>
                          </button>
                          <button
                            onClick={() => {
                              navigate("/seller/orders");
                              setIsDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-left"
                          >
                            <ShoppingBag size={18} />
                            <span>Orders</span>
                          </button>
                        </>
                      )}

                      {isAdmin() && (
                        <button
                          onClick={() => {
                            navigate("/admin/dashboard");
                            setIsDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-2 p-2 rounded hover:bg-gray-100 text-left"
                        >
                          <Shield size={18} />
                          <span>Admin Panel</span>
                        </button>
                      )}
                    </div>

                    <div className="p-2 border-t">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 p-2 rounded hover:bg-red-50 text-red-600 text-left"
                      >
                        <LogOut size={18} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Unauthenticated view - Login Button
              <NavLink
                className={({ isActive }) =>
                  `mx-4 flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                    isActive
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  }`
                }
                to="/login"
              >
                <LogIn size={20} />
                <span>Login</span>
              </NavLink>
            )}
          </div>
        </div>
      </nav>

      {/* Profile Sidebar Modal */}
      <ProfileSidebar
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </>
  );
}

export default Navbar;
