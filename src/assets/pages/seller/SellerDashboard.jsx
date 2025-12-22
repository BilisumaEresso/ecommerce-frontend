import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  Package,
  DollarSign,
  TrendingUp,
  Users,
  Clock,
  ShoppingBag,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  Filter,
  Download,
  Search,
} from "lucide-react";

export default function SellerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalSales: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: 0,
    averageRating: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    // Fetch seller dashboard data
    fetchSellerData();
  }, []);

  const fetchSellerData = async () => {
    // Mock data - replace with API calls
    setStats({
      totalProducts: 24,
      totalSales: 156,
      pendingOrders: 8,
      completedOrders: 148,
      totalRevenue: 12480,
      averageRating: 4.5,
    });

    setRecentOrders([
      {
        id: 1,
        customer: "John Doe",
        product: "Wireless Headphones",
        amount: 120,
        status: "pending",
        date: "2024-01-15",
      },
      {
        id: 2,
        customer: "Jane Smith",
        product: "Smart Watch",
        amount: 250,
        status: "completed",
        date: "2024-01-14",
      },
      {
        id: 3,
        customer: "Bob Johnson",
        product: "Laptop Stand",
        amount: 45,
        status: "shipped",
        date: "2024-01-13",
      },
      {
        id: 4,
        customer: "Alice Brown",
        product: "USB-C Cable",
        amount: 25,
        status: "pending",
        date: "2024-01-12",
      },
    ]);

    setTopProducts([
      { id: 1, name: "Wireless Earbuds", sales: 45, revenue: 2250, stock: 12 },
      { id: 2, name: "Phone Case", sales: 38, revenue: 760, stock: 24 },
      { id: 3, name: "Screen Protector", sales: 32, revenue: 480, stock: 56 },
      { id: 4, name: "Charging Cable", sales: 28, revenue: 420, stock: 32 },
    ]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Seller Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {user?.name}. Manage your products and orders.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Products</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.totalProducts}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Package className="text-blue-600" size={24} />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-green-600">
                <TrendingUp size={16} />
                <span className="ml-1">+12% from last month</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Sales</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.totalSales}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <ShoppingBag className="text-green-600" size={24} />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-green-600">
                <TrendingUp size={16} />
                <span className="ml-1">+18% from last month</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-800">
                  ${stats.totalRevenue.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <DollarSign className="text-purple-600" size={24} />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-green-600">
                <TrendingUp size={16} />
                <span className="ml-1">+22% from last month</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Orders</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.pendingOrders}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-yellow-600">
                <AlertCircle size={16} />
                <span className="ml-1">Requires attention</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Recent Orders
              </h2>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 text-sm font-medium text-gray-500">
                      Order ID
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">
                      Customer
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">
                      Amount
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">
                      Status
                    </th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-3">#{order.id}</td>
                      <td className="py-3">{order.customer}</td>
                      <td className="py-3 font-medium">${order.amount}</td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 text-sm text-gray-500">
                        {order.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Top Selling Products
              </h2>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {topProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Package size={20} className="text-gray-600" />
                    </div>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-gray-500">
                        {product.sales} sales
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${product.revenue}</p>
                    <p className="text-sm text-gray-500">
                      Stock: {product.stock}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors">
              <Plus size={32} className="text-gray-400 mb-2" />
              <span className="font-medium">Add New Product</span>
              <span className="text-sm text-gray-500 mt-1">
                Upload product details
              </span>
            </button>

            <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-green-500 hover:bg-green-50 transition-colors">
              <DollarSign size={32} className="text-gray-400 mb-2" />
              <span className="font-medium">View Earnings</span>
              <span className="text-sm text-gray-500 mt-1">
                Check your revenue
              </span>
            </button>

            <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition-colors">
              <Users size={32} className="text-gray-400 mb-2" />
              <span className="font-medium">Customer Reviews</span>
              <span className="text-sm text-gray-500 mt-1">
                See what customers say
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
