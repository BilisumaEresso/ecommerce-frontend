import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./assets/context/AuthContext";
import Navbar from "./assets/components/Navbar";
import Footer from "./assets/components/Footer";
import ProtectedRoute from "./assets/components/ProtectedRouter";
import RoleProtectedRoute from "./assets/components/RoleProtectedRoute";
import LoginPage from "./assets/pages/Login";
import SignupPage from "./assets/pages/Signup";
import ProfilePage from "./assets/pages/ProfilePage";

import HomePage from "./assets/pages/buyer/HomePage";
import CartPage from "./assets/pages/buyer/CartPage";
import { Toaster } from "react-hot-toast";
import AIPicksPage from "./assets/pages/buyer/AIPicksPage";
import ProductDetail from "./assets/components/ProductDetail";
import TrendingPage from "./assets/pages/Trending";
import ProductListPage from "./assets/pages/buyer/ProductListPage";

import SellerDashboard from "./assets/pages/seller/SellerDashboard";
import SellerCategories from "./assets/pages/seller/SellerCategories";
import AddProduct from "./assets/pages/seller/AddProductPage";
import MyOrdersPage from "./assets/pages/buyer/MyOrdersPage";

import AdminDashboard from "./assets/pages/admin/AdminDashboard";

function NavigateToRoleDashboard() {
  const { user } = useAuth();

  if (user?.role === 2) {
    return <Navigate to="/seller" replace />;
  }
  if (user?.role === 3) {
    return <Navigate to="/admin" replace />;
  }
  return <Navigate to="/" replace />;
}

function AppShell() {
  const location = useLocation();
  const hideFooter = ["/login", "/signup"].includes(location.pathname);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <Navbar />
      <main className="min-h-[calc(100vh-12rem)] pt-16">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/trends" element={<TrendingPage />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/"
            element={
              <RoleProtectedRoute allowedRoles={[1]}>
                <HomePage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <RoleProtectedRoute allowedRoles={[1]}>
                <CartPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/ai-recommendation"
            element={
              <RoleProtectedRoute allowedRoles={[1]}>
                <AIPicksPage />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/my-orders"
            element={
              <RoleProtectedRoute allowedRoles={[1]}>
                <MyOrdersPage />
              </RoleProtectedRoute>
            }
          />
          <Route path="/product" element={<ProductListPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />

          <Route
            path="/seller"
            element={
              <RoleProtectedRoute allowedRoles={[2]}>
                <SellerDashboard />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/categories"
            element={
              <RoleProtectedRoute allowedRoles={[2]}>
                <SellerCategories />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/add-product"
            element={
              <RoleProtectedRoute allowedRoles={[2]}>
                <AddProduct />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <RoleProtectedRoute allowedRoles={[3]}>
                <AdminDashboard />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              <ProtectedRoute>
                <NavigateToRoleDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <div>
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "text-sm font-medium shadow-lg",
          style: {
            background: "#0f172a",
            color: "#f8fafc",
            borderRadius: "12px",
            padding: "12px 16px",
          },
          success: { iconTheme: { primary: "#34d399", secondary: "#0f172a" } },
          error: { iconTheme: { primary: "#f87171", secondary: "#0f172a" } },
        }}
      />
      <Router>
        <AuthProvider>
          <AppShell />
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;
