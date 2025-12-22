import { useState, useEffect } from "react";
import {
  X,
  User,
  Package,
  Heart,
  Settings,
  LogOut,
  CreditCard,
  History,
  Shield,
  ChevronRight,
  ShoppingBag,
  Store,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// Role configuration
const ROLE_CONFIG = {
  1: {
    name: "Buyer",
    color: "bg-green-100 text-green-800",
    icon: ShoppingBag,
    description: "Can purchase products",
  },
  2: {
    name: "Seller",
    color: "bg-blue-100 text-blue-800",
    icon: Store,
    description: "Can list and sell products",
  },
  3: {
    name: "Super Admin",
    color: "bg-purple-100 text-purple-800",
    icon: ShieldCheck,
    description: "Full system access",
  },
};

export default function ProfileSidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Get role configuration
  const userRole = ROLE_CONFIG[user?.role] || ROLE_CONFIG[1];
  const RoleIcon = userRole.icon;

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    onClose();
  };

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  // Role-based navigation items
  const navigationItems = [
    {
      id: "profile",
      label: "My Profile",
      icon: User,
      path: "/profile",
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "orders",
      label: "My Orders",
      icon: Package,
      path: "/orders",
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: "wishlist",
      label: "Wishlist",
      icon: Heart,
      path: "/wishlist",
      color: "bg-pink-100 text-pink-600",
    },
    {
      id: "payment",
      label: "Payment Methods",
      icon: CreditCard,
      path: "/payment",
      color: "bg-green-100 text-green-600",
    },
    {
      id: "history",
      label: "Order History",
      icon: History,
      path: "/history",
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  // Add seller-specific items if user is seller or admin
  if (user?.role === 2 || user?.role === 3) {
    navigationItems.push(
      {
        id: "products",
        label: "My Products",
        icon: Store,
        path: "/seller/products",
        color: "bg-blue-100 text-blue-600",
      },
      {
        id: "analytics",
        label: "Analytics",
        icon: Shield,
        path: "/seller/analytics",
        color: "bg-indigo-100 text-indigo-600",
      }
    );
  }

  // Add admin-specific items if user is admin
  if (user?.role === 3) {
    navigationItems.push(
      {
        id: "admin",
        label: "Admin Dashboard",
        icon: ShieldCheck,
        path: "/admin",
        color: "bg-red-100 text-red-600",
      },
      {
        id: "users",
        label: "User Management",
        icon: Users,
        path: "/admin/users",
        color: "bg-gray-100 text-gray-600",
      }
    );
  }

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed inset-y-0 right-0 w-96 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 hover:bg-gray-100 rounded-lg"
        >
          <X size={24} />
        </button>

        {/* Profile Header */}
        <div className="pt-16 px-6 pb-6 border-b">
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </span>

                {/* Role Badge on avatar */}
                <div
                  className={`absolute -bottom-1 -right-1 w-6 h-6 ${userRole.color} rounded-full flex items-center justify-center border-2 border-white`}
                >
                  <RoleIcon size={12} />
                </div>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-semibold">{user?.name}</h2>
                {/* Role Badge */}
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${userRole.color}`}
                >
                  {userRole.name}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-2">{user?.email}</p>

              {/* Role Description */}
              <p className="text-xs text-gray-500">{userRole.description}</p>

              <button
                onClick={() => handleNavigation("/profile")}
                className="mt-2 text-sm text-purple-600 hover:text-purple-800 flex items-center gap-1"
              >
                View Full Profile
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="py-4 max-h-[calc(100vh-280px)] overflow-y-auto">
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.path)}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 ${item.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="text-left">
                      <span className="block font-medium">{item.label}</span>
                      {item.description && (
                        <span className="text-xs text-gray-500">
                          {item.description}
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight
                    size={20}
                    className="text-gray-400 group-hover:translate-x-1 transition-transform"
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings & Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t bg-white">
          {/* Settings Button */}
          <button
            onClick={() => handleNavigation("/settings")}
            className="w-full flex items-center justify-between p-3 mb-3 rounded-lg hover:bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Settings size={20} className="text-gray-600" />
              </div>
              <span className="font-medium">Settings</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-3 bg-red-50 hover:bg-red-100 rounded-lg text-red-600 font-medium transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}

// Helper Users icon component (if not imported)
function Users(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
