import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Settings,
  LogOut,
  Edit,
  CreditCard,
  Heart,
  History,
  Shield,
  Lock,
  CheckCircle,
  ShoppingBag,
  Store,
  ShieldCheck,
  Calendar,
} from "lucide-react";

// Role configuration
const ROLE_CONFIG = {
  1: {
    name: "Buyer",
    color: "bg-green-100 text-green-800",
    icon: ShoppingBag,
    badgeColor: "from-green-400 to-emerald-500",
  },
  2: {
    name: "Seller",
    color: "bg-blue-100 text-blue-800",
    icon: Store,
    badgeColor: "from-blue-400 to-cyan-500",
  },
  3: {
    name: "Super Admin",
    color: "bg-purple-100 text-purple-800",
    icon: ShieldCheck,
    badgeColor: "from-purple-400 to-pink-500",
  },
};

export default function ProfilePage() {
  const { user, updateProfile, changePassword, fetchUserProfile } = useAuth();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  // Get role configuration
  const userRole = ROLE_CONFIG[user?.role] || ROLE_CONFIG[1];
  const RoleIcon = userRole.icon;

  const handleProfileSave = async () => {
    if (!profileData.name.trim() && !profileData.email.trim()) {
      setMessage({ type: "error", text: "At least one field must be filled" });
      return;
    }

    setLoading(true);
    try {
      const result = await updateProfile({
        name: profileData.name.trim() || undefined,
        email: profileData.email.trim() || undefined,
      });

      if (result.success) {
        setMessage({ type: "success", text: result.message });
        setIsEditingProfile(false);
        // Refresh user data
        await fetchUserProfile();
        setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      } else {
        setMessage({ type: "error", text: result.message });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Failed to update profile",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: "error", text: "New passwords do not match" });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({
        type: "error",
        text: "New password must be at least 6 characters",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await changePassword(
        passwordData.oldPassword,
        passwordData.newPassword
      );

      if (result.success) {
        setMessage({ type: "success", text: result.message });
        setIsChangingPassword(false);
        setPasswordData({
          oldPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        setTimeout(() => setMessage({ type: "", text: "" }), 3000);
      } else {
        setMessage({ type: "error", text: result.message });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Failed to change password",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditingProfile(false);
    setIsChangingPassword(false);
    setProfileData({
      name: user?.name || "",
      email: user?.email || "",
    });
    setPasswordData({ oldPassword: "", newPassword: "", confirmPassword: "" });
    setMessage({ type: "", text: "" });
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
 console.log((user));
  return (
    <div className="min-h-screen pt-25 bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">My Account</h1>
              <p className="text-gray-600 mt-2">
                Manage your profile, orders, and settings
              </p>
            </div>

            {/* Role Badge - Large */}
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${userRole.color}`}
            >
              <RoleIcon size={20} />
              <span className="font-semibold">{userRole.name}</span>
            </div>
          </div>
        </div>

        {/* Message Display */}
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            <div className="flex items-center gap-2">
              {message.type === "success" ? <CheckCircle size={20} /> : null}
              {message.text}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              {/* Profile Summary */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="relative mb-4">
                  <div
                    className={`w-24 h-24 bg-gradient-to-br ${userRole.badgeColor} rounded-full flex items-center justify-center`}
                  >
                    <span className="text-3xl font-bold text-white">
                      {user?.name?.charAt(0).toUpperCase() || "U"}
                    </span>

                    {/* Role Badge on avatar */}
                    <div
                      className={`absolute -bottom-1 -right-1 w-8 h-8 ${userRole.color} rounded-full flex items-center justify-center border-2 border-white`}
                    >
                      <RoleIcon size={14} />
                    </div>
                  </div>
                </div>

                <h2 className="text-xl font-semibold text-gray-800">
                  {user?.name}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${userRole.color}`}
                  >
                    {userRole.name}
                  </span>
                </div>
                <p className="text-gray-600 mt-2">{user?.email}</p>

                <button
                  onClick={() => setIsEditingProfile(true)}
                  disabled={loading}
                  className="mt-4 flex items-center gap-2 text-purple-600 hover:text-purple-800 disabled:opacity-50"
                >
                  <Edit size={16} />
                  Edit Profile
                </button>
              </div>

              {/* Account Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar size={16} />
                  <span>Member since: {formatDate(user.createdAt)}</span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 text-gray-700 hover:text-purple-700">
                  <Package size={20} />
                  <span>My Orders</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 text-gray-700 hover:text-purple-700">
                  <Heart size={20} />
                  <span>Wishlist</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 text-gray-700 hover:text-purple-700">
                  <CreditCard size={20} />
                  <span>Payment Methods</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 text-gray-700 hover:text-purple-700">
                  <History size={20} />
                  <span>Order History</span>
                </button>

                {/* Seller-specific items */}
                {(user?.role === 2 || user?.role === 3) && (
                  <>
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-700">
                      <Store size={20} />
                      <span>My Products</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-700">
                      <Shield size={20} />
                      <span>Seller Analytics</span>
                    </button>
                  </>
                )}

                {/* Admin-specific items */}
                {user?.role === 3 && (
                  <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-700">
                    <ShieldCheck size={20} />
                    <span>Admin Dashboard</span>
                  </button>
                )}

                <button
                  onClick={() => setIsChangingPassword(true)}
                  disabled={loading}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 text-gray-700 hover:text-purple-700 disabled:opacity-50"
                >
                  <Lock size={20} />
                  <span>Change Password</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-purple-50 text-gray-700 hover:text-purple-700">
                  <Settings size={20} />
                  <span>Settings</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Profile Edit Form */}
            {isEditingProfile && (
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h3 className="text-xl font-semibold mb-6 text-gray-800">
                  Edit Profile
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) =>
                        setProfileData({ ...profileData, name: e.target.value })
                      }
                      className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          email: e.target.value,
                        })
                      }
                      className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                      disabled={loading}
                    />
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handleProfileSave}
                      disabled={loading}
                      className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={loading}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Change Password Form */}
            {isChangingPassword && (
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <h3 className="text-xl font-semibold mb-6 text-gray-800">
                  Change Password
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={passwordData.oldPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          oldPassword: e.target.value,
                        })
                      }
                      className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          newPassword: e.target.value,
                        })
                      }
                      className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100"
                      disabled={loading}
                    />
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={handlePasswordChange}
                      disabled={loading}
                      className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Changing Password..." : "Change Password"}
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={loading}
                      className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Profile Info Display (when not editing) */}
            {!isEditingProfile && !isChangingPassword && (
              <>
                {/* Account Information */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-800">
                      Account Information
                    </h3>
                    <div
                      className={`px-3 py-1 rounded-lg ${userRole.color} font-medium`}
                    >
                      {userRole.name} Account
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <User className="text-purple-600" size={20} />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Full Name</p>
                          <p className="font-medium">{user?.name}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Mail className="text-purple-600" size={20} />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Email Address</p>
                          <p className="font-medium">{user?.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Calendar className="text-purple-600" size={20} />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Member Since</p>
                          <p className="font-medium">
                            {formatDate(user?.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <Phone className="text-purple-600" size={20} />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Phone Number</p>
                          <p className="font-medium">
                            {user?.address?.phoneNumber || "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <MapPin className="text-purple-600" size={20} />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Address</p>
                          <p className="font-medium">
                            {user?.address?.street
                              ? `${user.address.street}, ${user.address.city}`
                              : "No address provided"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          <RoleIcon className="text-purple-600" size={20} />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Account Type</p>
                          <p className="font-medium">{userRole.name}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Role Permissions */}
                <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                  <h3 className="text-xl font-semibold mb-6 text-gray-800">
                    Account Permissions
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Buyer Permissions */}
                    <div
                      className={`p-4 rounded-lg border ${
                        user?.role === 1
                          ? "border-green-200 bg-green-50"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <ShoppingBag
                          size={18}
                          className={
                            user?.role === 1
                              ? "text-green-600"
                              : "text-gray-400"
                          }
                        />
                        <span
                          className={`font-medium ${
                            user?.role === 1
                              ? "text-green-700"
                              : "text-gray-600"
                          }`}
                        >
                          Buyer
                        </span>
                      </div>
                      <ul className="space-y-1 text-sm">
                        <li
                          className={
                            user?.role === 1
                              ? "text-green-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ Purchase products
                        </li>
                        <li
                          className={
                            user?.role === 1
                              ? "text-green-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ Add to wishlist
                        </li>
                        <li
                          className={
                            user?.role === 1
                              ? "text-green-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ Track orders
                        </li>
                        <li
                          className={
                            user?.role === 1
                              ? "text-green-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ Leave reviews
                        </li>
                      </ul>
                    </div>

                    {/* Seller Permissions */}
                    <div
                      className={`p-4 rounded-lg border ${
                        user?.role === 2
                          ? "border-blue-200 bg-blue-50"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Store
                          size={18}
                          className={
                            user?.role === 2 ? "text-blue-600" : "text-gray-400"
                          }
                        />
                        <span
                          className={`font-medium ${
                            user?.role === 2 ? "text-blue-700" : "text-gray-600"
                          }`}
                        >
                          Seller
                        </span>
                      </div>
                      <ul className="space-y-1 text-sm">
                        <li
                          className={
                            user?.role === 2 ? "text-blue-600" : "text-gray-500"
                          }
                        >
                          ✓ List products
                        </li>
                        <li
                          className={
                            user?.role === 2 ? "text-blue-600" : "text-gray-500"
                          }
                        >
                          ✓ Manage inventory
                        </li>
                        <li
                          className={
                            user?.role === 2 ? "text-blue-600" : "text-gray-500"
                          }
                        >
                          ✓ View analytics
                        </li>
                        <li
                          className={
                            user?.role === 2 ? "text-blue-600" : "text-gray-500"
                          }
                        >
                          ✓ Process orders
                        </li>
                      </ul>
                    </div>

                    {/* Admin Permissions */}
                    <div
                      className={`p-4 rounded-lg border ${
                        user?.role === 3
                          ? "border-purple-200 bg-purple-50"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck
                          size={18}
                          className={
                            user?.role === 3
                              ? "text-purple-600"
                              : "text-gray-400"
                          }
                        />
                        <span
                          className={`font-medium ${
                            user?.role === 3
                              ? "text-purple-700"
                              : "text-gray-600"
                          }`}
                        >
                          Super Admin
                        </span>
                      </div>
                      <ul className="space-y-1 text-sm">
                        <li
                          className={
                            user?.role === 3
                              ? "text-purple-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ Full system access
                        </li>
                        <li
                          className={
                            user?.role === 3
                              ? "text-purple-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ Manage users
                        </li>
                        <li
                          className={
                            user?.role === 3
                              ? "text-purple-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ View all data
                        </li>
                        <li
                          className={
                            user?.role === 3
                              ? "text-purple-600"
                              : "text-gray-500"
                          }
                        >
                          ✓ System settings
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800">
                  Recent Orders
                </h3>
                <button className="text-purple-600 hover:text-purple-800">
                  View All
                </button>
              </div>

              {/* Placeholder for orders */}
              <div className="text-center py-12 text-gray-500">
                <Package size={48} className="mx-auto mb-4 text-gray-300" />
                <p>No recent orders</p>
                <p className="text-sm mt-2">
                  Start shopping to see your orders here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
